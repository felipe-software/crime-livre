import type { MapView } from "@lib/mapView"
import type { Selection, StatePoints } from "@lib/selection"
import type { Bounds, Neighborhood, PointFile } from "@lib/types"

import { statesIn } from "@lib/atlas"
import { ZOOM } from "@lib/config"
import { partialCoverageOf } from "@lib/crimes"
import { loadNeighborhoods, loadPoints } from "@lib/files"
import { contains, overlaps, snap } from "@lib/geo"
import { cityOf } from "@lib/neighborhoods"
import { createNeighborhoodLabels, createPlaceFeatures } from "@lib/places"
import { rateOf } from "@lib/rates"
import { bandOf, riseOf } from "@lib/scale"
import { sum } from "@lib/series"

const PLACE_GRID = 0.04
const PLACE_MARGIN = 0.002
const LOAD_MARGIN = 0.4
const AFTER_FIRST_SENTENCE = /\. .*/

export interface LoadedState {
    state: string
    years: Set<number>
    duration: number
    hasExactPlaces: boolean
    areas: Neighborhood[]
    areaOfCenter: number[]
    perYear: (number | undefined)[]
    rates: (number | undefined)[]
}

export class Closeup {
    readonly loaded = new Map<string, LoadedState>()
    private readonly files = new Map<string, PointFile>()
    private readonly loading = new Map<string, Promise<void>>()
    private isRetired = false
    private placesKey = ""
    private labelsKey = ""
    private readonly painted = new Set<string>()

    constructor(
        private readonly view: MapView,
        private readonly selection: Selection,
        private readonly onChange: () => void
    ) {}

    pointsInView(): StatePoints[] {
        const bounds = this.view.bounds()
        return statesIn(this.selection.atlas, bounds).flatMap((state) => {
            const points = this.selection.pointsOf(state)
            const area = points?.dataset.bounds
            return points && area && overlaps(bounds, area) ? [points] : []
        })
    }

    hasNeighborhoodsInView() {
        const { zoom } = this.view
        const bounds = this.view.bounds()
        return this.loadedInView().some(({ areas }) =>
            areas.some(({ label, from }) => from <= zoom && contains(bounds, label))
        )
    }

    hasExactPlacesInView() {
        return this.loadedInView().some(({ hasExactPlaces }) => hasExactPlaces)
    }

    partialNotice() {
        const partial = this.pointsInView().find(
            ({ state, dataset }) =>
                dataset.onlyCity || partialCoverageOf(this.selection.crime, state)
        )
        return partial?.dataset.notice?.replace(AFTER_FIRST_SENTENCE, ".")
    }

    yearsInView() {
        return this.pointsInView().flatMap(({ years }) => years)
    }

    async load() {
        const isNear = this.view.zoom >= ZOOM.neighborhood - LOAD_MARGIN
        await Promise.all(
            this.pointsInView().map(async ({ state }) => {
                await this.loadState(state)
                if (isNear && !this.isRetired) this.paintNewStates()
            })
        )
        if (!isNear || this.isRetired) return
        this.drawLabels()
        this.onChange()
        if (this.view.zoom < ZOOM.number - LOAD_MARGIN) return
        await Promise.all(this.loadedInView().map(({ state }) => this.loadFile(state)))
        if (!this.isRetired) this.drawPlaces()
    }

    loadState(state: string) {
        const known = this.loading.get(state)
        if (known) return known
        const points = this.selection.pointsOf(state)
        if (!points) return Promise.resolve()
        const pending = this.prepareState(points)
        this.loading.set(state, pending)
        pending.catch(() => this.loading.delete(state))
        return pending
    }

    reveal(state: string, city: string, isRevealed: boolean) {
        const loaded = this.loaded.get(state)
        if (loaded && !this.isRetired)
            this.paint(loaded, { isRevealed }, (area) => cityOf(area) === city)
    }

    redraw() {
        this.placesKey = ""
        this.labelsKey = ""
        this.painted.clear()
        if (this.view.zoom < ZOOM.neighborhood - LOAD_MARGIN) return
        this.paintNewStates()
        this.drawLabels()
        this.drawPlaces()
    }

    retire() {
        this.isRetired = true
    }

    private loadedInView() {
        return this.pointsInView().flatMap(({ state }) => this.loaded.get(state) ?? [])
    }

    private async loadFile(state: string) {
        this.files.set(state, await loadPoints(state))
    }

    private async prepareState({ state, dataset, years }: StatePoints) {
        const { areas, areaOfCenter, hasExactPlaces, ...file } = await loadNeighborhoods(state)
        if (this.isRetired) return
        const duration = sum(years.map((year) => (dataset.years[year].lastMonth ?? 12) / 12))
        const isCovered = (i: number) =>
            !dataset.onlyCity || Object.values(file.years).some((counts) => counts[i] > 0)
        const perYear = areas.map((_, i) =>
            isCovered(i)
                ? sum(years.map((year) => file.years[year]?.[i] ?? 0)) / duration
                : undefined
        )
        this.loaded.set(state, {
            state,
            duration,
            areas,
            areaOfCenter,
            hasExactPlaces,
            perYear,
            years: new Set(years.map(Number)),
            rates: areas.map(({ population }, i) => rateOf(perYear[i], population))
        })
    }

    private paint(
        { areas, rates }: LoadedState,
        flags: Record<string, boolean>,
        isIncluded: (area: Neighborhood) => boolean = () => true
    ) {
        const { breaks } = this.selection
        for (const [i, area] of areas.entries()) {
            if (!isIncluded(area)) continue
            const band = bandOf(rates[i], breaks)
            const rise = riseOf(rates[i], breaks)
            this.view.setState("neighborhoods", area.id, { ...flags, band, rise })
        }
    }

    private paintNewStates() {
        const fresh = this.loadedInView().filter(({ state }) => !this.painted.has(state))
        if (!fresh.length) return
        for (const loaded of fresh) {
            this.paint(loaded, { isPainted: true })
            this.painted.add(loaded.state)
        }
        this.view.setPainted([...this.painted])
        const exact = [...this.loaded.values()].filter(
            ({ state, hasExactPlaces }) => hasExactPlaces && this.painted.has(state)
        )
        this.view.setTracts(exact, this.selection.breaks)
    }

    private drawLabels() {
        const loaded = this.loadedInView()
        const key = loaded.map(({ state }) => state).join()
        if (key === this.labelsKey) return
        this.labelsKey = key
        this.view.setFeatures("neighborhood-names", loaded.flatMap(createNeighborhoodLabels))
    }

    private drawPlaces() {
        if (this.view.zoom < ZOOM.number - LOAD_MARGIN) return
        const area: Bounds = snap(this.view.bounds(), PLACE_GRID, PLACE_MARGIN)
        const key = [...this.files.keys(), ...area].join()
        if (key === this.placesKey) return
        this.placesKey = key
        const features = [...this.files].flatMap(([state, file]) => {
            const loaded = this.loaded.get(state)
            if (!loaded) return []
            return createPlaceFeatures({ loaded, file }, (position) => contains(area, position))
        })
        this.view.setFeatures("places", features)
    }
}
