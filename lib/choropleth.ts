import type { MapView } from "@lib/mapView"
import type { Selection } from "@lib/selection"
import type { CityTallies } from "@lib/tallies"
import type { City } from "@lib/types"

import { formatRate } from "@lib/format"
import { createPoint } from "@lib/geo"
import { bandOf } from "@lib/scale"
import { sumYears } from "@lib/series"

export class Choropleth {
    cities: City[] = []
    tallies?: CityTallies
    readonly cityRates = new Map<string, number>()
    private withNeighborhoods = new Set<string>()

    constructor(
        private readonly view: MapView,
        private readonly selection: Selection
    ) {}

    hasAnyNeighborhood() {
        return this.withNeighborhoods.size > 0
    }

    hasNeighborhoods(city: string) {
        return this.withNeighborhoods.has(city)
    }

    paint() {
        this.withNeighborhoods = this.selection.citiesWithPoints()
        if (this.tallies) this.computeRates(this.tallies)
        this.paintStates()
        this.paintCities()
    }

    hasCities(state: string) {
        const isLoaded = this.cities.length > 0 && this.tallies !== undefined
        return isLoaded && this.selection.series.has(state)
    }

    private stateBands() {
        const { atlas, breaks } = this.selection
        return new Map(
            atlas.states.map((state) => {
                const { value } = this.selection.stateRate(state)
                return [state, bandOf(value, breaks)] as const
            })
        )
    }

    private paintStates() {
        const { states, catalog, places } = this.selection.atlas
        const rates = states.map((state) => ({ state, ...this.selection.stateRate(state) }))
        for (const [state, band] of this.stateBands())
            this.view.setState("states", state, { band, hasCities: this.hasCities(state) })
        const labels = rates.map(({ state, value, partial = "" }) => {
            const [rank, lon, lat] = places.states[state]
            const text = value === undefined ? partial : formatRate(value)
            return createPoint([lon, lat], {
                id: state,
                state,
                name: catalog[state].name,
                value: text,
                rank,
                hasMore: this.selection.hasDetail(state)
            })
        })
        this.view.setFeatures("state-names", labels)
    }

    paintCities() {
        const { opened } = this.view
        const isDivided = opened !== "" && this.selection.districtsOf(opened) !== undefined
        this.view.paintDetail({ bands: this.stateBands(), isDivided })
        if (!this.tallies) return
        const { places } = this.selection.atlas
        const cities = this.cities.filter(({ state }) => state === opened)
        this.markCities(cities)
        const labels = cities.map(({ id, name, state }) => {
            const [rank, lon, lat, seatLon, seatLat] = places.cities[id]
            const rate = this.cityRates.get(id)
            const label = {
                id,
                state,
                name,
                value: rate === undefined ? "" : formatRate(rate),
                rank,
                hasMore: this.withNeighborhoods.has(id) || isDivided
            }
            return {
                middle: createPoint([lon, lat], label),
                seat: createPoint([seatLon, seatLat], label)
            }
        })
        const middles = labels.map(({ middle }) => middle)
        const seats = labels.map(({ seat }) => seat)
        this.view.setFeatures("city-names", middles)
        this.view.setFeatures("city-seats", seats)
    }

    private computeRates(tallies: CityTallies) {
        this.cityRates.clear()
        for (const { id, state } of this.cities) {
            const rate = this.cityRate(id, state, tallies)
            if (rate !== undefined) this.cityRates.set(id, rate)
        }
    }

    private cityRate(id: string, state: string, { counts, coverage, incomplete }: CityTallies) {
        const series = this.selection.series.get(state)
        if (!series) return
        const covered = coverage[state]
        if (Array.isArray(covered) && !covered.includes(id)) return
        const count = sumYears(counts[id], series.years)
        if (!count && incomplete.has(id)) return
        const [population] = this.selection.atlas.places.cities[id]
        return (count / series.duration / population) * 1e5
    }

    private markCities(cities: City[]) {
        const { series, breaks } = this.selection
        for (const { id, state } of cities) {
            this.view.setState("cities", id, {
                band: bandOf(this.cityRates.get(id), breaks),
                isInside: series.has(state)
            })
        }
    }
}
