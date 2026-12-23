import type { MapView } from "@lib/mapView"
import type { Selection, StatePoints } from "@lib/selection"
import type { Bounds, Neighborhood, PointFile } from "@lib/types"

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
    loaded?: LoadedState
    private readonly points?: StatePoints
    private file?: PointFile
    private loading?: Promise<void>
    private isRetired = false
    private isPainted = false
    private revealed = ""
    private placesKey = ""

    constructor(
        private readonly view: MapView,
        private readonly selection: Selection,
        private readonly onChange: () => void
    ) {
        this.points = view.opened ? selection.pointsOf(view.opened) : undefined
    }

    pointsInView() {
        const area = this.points?.dataset.bounds
        return area && overlaps(this.view.bounds(), area) ? this.points : undefined
    }

    neighborhoodsInView() {
        const { zoom } = this.view
        const bounds = this.view.bounds()
        const { areas = [], rates = [] } = this.loaded ?? {}
        return areas.flatMap((area, i) =>
            area.from <= zoom && contains(bounds, area.label) ? [{ ...area, rate: rates[i] }] : []
        )
    }

    hasNeighborhoodsInView() {
        return this.neighborhoodsInView().length > 0
    }

    hasExactPlacesInView() {
        return Boolean(this.loaded?.hasExactPlaces && this.pointsInView())
    }

    partialNotice() {
        const points = this.pointsInView()
        if (!points) return
        const { state, dataset } = points
        const isPartial = dataset.onlyCity || partialCoverageOf(this.selection.crime, state)
        return isPartial ? dataset.notice?.replace(AFTER_FIRST_SENTENCE, ".") : undefined
    }

    yearsInView() {
        return this.pointsInView()?.years ?? []
    }

    async load() {
        const points = this.pointsInView()
        if (!points) return
        await this.loadState()
        if (this.isRetired || this.view.zoom < ZOOM.neighborhood - LOAD_MARGIN) return
        this.paintState()
        this.onChange()
        if (this.view.zoom < ZOOM.number - LOAD_MARGIN) return
        this.file = await loadPoints(points.state)
        this.drawPlaces()
    }

    async reveal(city: string) {
        if (city === this.revealed) return
        this.paintCity(false)
        this.revealed = city
        if (!city) return
        await this.loadState()
        if (city === this.revealed) this.paintCity(true)
    }

    redraw() {
        this.placesKey = ""
        this.isPainted = false
        this.paintCity(true)
        if (this.view.zoom < ZOOM.neighborhood - LOAD_MARGIN) return
        this.paintState()
        this.drawPlaces()
    }

    retire() {
        this.isRetired = true
    }

    private async loadState() {
        if (!this.points) return
        this.loading ??= this.prepareState(this.points)
        this.loading.catch(() => (this.loading = undefined))
        await this.loading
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
        this.loaded = {
            state,
            duration,
            areas,
            areaOfCenter,
            hasExactPlaces,
            perYear,
            years: new Set(years.map(Number)),
            rates: areas.map(({ population }, i) => rateOf(perYear[i], population))
        }
    }

    private paint(
        flags: Record<string, boolean>,
        isIncluded: (area: Neighborhood) => boolean = () => true
    ) {
        if (!this.loaded || this.isRetired) return
        const { areas, rates } = this.loaded
        const { breaks } = this.selection
        for (const [i, area] of areas.entries()) {
            if (!isIncluded(area)) continue
            const band = bandOf(rates[i], breaks)
            const rise = riseOf(rates[i], breaks)
            this.view.setState("neighborhoods", area.id, { ...flags, band, rise })
        }
    }

    private paintCity(isRevealed: boolean) {
        const city = this.revealed
        if (city) this.paint({ isRevealed }, (area) => cityOf(area) === city)
    }

    private paintState() {
        if (this.isPainted || !this.loaded) return
        this.isPainted = true
        this.paint({ isPainted: true })
        this.view.showNeighborhoods()
        const tracts = this.loaded.hasExactPlaces ? [this.loaded] : []
        this.view.setTracts(tracts, this.selection.breaks)
        this.view.setFeatures("neighborhood-names", createNeighborhoodLabels(this.loaded))
    }

    private drawPlaces() {
        const { loaded, file } = this
        if (this.isRetired || !loaded || !file) return
        if (this.view.zoom < ZOOM.number - LOAD_MARGIN) return
        const area: Bounds = snap(this.view.bounds(), PLACE_GRID, PLACE_MARGIN)
        const key = area.join()
        if (key === this.placesKey) return
        this.placesKey = key
        const isVisible = (position: [number, number]) => contains(area, position)
        this.view.setFeatures("places", createPlaceFeatures({ loaded, file }, isVisible))
    }
}
