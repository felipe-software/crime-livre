import type { Atlas } from "@lib/atlas"
import type { Coverage, Dataset } from "@lib/types"

import { DEFAULT_CRIME, type Crime } from "@lib/crimeGroups"
import { districtDatasetsOf, partialCoverageOf, pointDatasetOf } from "@lib/crimes"
import { createScale } from "@lib/scale"
import {
    chooseYears,
    loadCrimeYears,
    loadNationalSeries,
    stateSeriesOf,
    type Series
} from "@lib/series"

export interface StatePoints {
    state: string
    dataset: Dataset
    years: string[]
}

interface Options {
    atlas: Atlas
    crime: Crime
    year: string
    national: Map<string, Series>
    breaks?: number[]
}

export class Selection {
    readonly atlas: Atlas
    readonly crime: Crime
    readonly year: string
    readonly national: Map<string, Series>
    readonly series: Map<string, Series>
    readonly breaks: number[]

    constructor({ atlas, crime, year, national, breaks }: Options) {
        this.atlas = atlas
        this.crime = crime
        this.year = year
        this.national = national
        this.series = new Map(
            atlas.states.flatMap((state) => {
                const series = stateSeriesOf(atlas.catalog, crime, state, year)
                return series ? [[state, series] as const] : []
            })
        )
        this.breaks = breaks ?? createScale(this.typicalRates())
    }

    private typicalRates() {
        const rates = this.atlas.states.map((state) => this.stateRate(state))
        const complete = rates.flatMap(({ value }) => value ?? [])
        return complete.length ? complete : rates.flatMap(({ roughValue }) => roughValue ?? [])
    }

    stateRate(state: string) {
        const national = this.national.get(state)
        const series = national ?? this.series.get(state)
        const partial = national ? undefined : partialCoverageOf(this.crime, state)
        const [population] = this.atlas.places.states[state]
        const roughValue = series && (series.total / series.duration / population) * 1e5
        return { series, partial, roughValue, value: partial ? undefined : roughValue }
    }

    coverage(): Coverage {
        const { states } = this.atlas
        const covered = states.filter((state) => this.stateRate(state).value !== undefined)
        return {
            states: covered.length,
            total: states.length
        }
    }

    pointsOf(state: string): StatePoints | undefined {
        const dataset = pointDatasetOf(this.atlas.catalog, this.crime, state)
        if (!dataset) return
        const years = Object.keys(dataset.years).filter((year) => !this.year || year === this.year)
        return years.length ? { state, dataset, years } : undefined
    }

    hasDetail(state: string) {
        return this.series.has(state) || this.pointsOf(state) !== undefined
    }

    citiesWithPoints() {
        const { states, places } = this.atlas
        return new Set(
            states.flatMap((state) => {
                const cities = places.citiesWithPoints[state] ?? {}
                const years = this.pointsOf(state)?.years ?? []
                return years.flatMap((year) => cities[year] ?? [])
            })
        )
    }

    pointYearsOf(state: string) {
        return new Set(this.pointsOf(state)?.years.map(Number))
    }

    districtsOf(state: string) {
        const all = districtDatasetsOf(this.atlas.catalog, this.crime, state)
        const available = all.flatMap((dataset) => Object.keys(dataset.years))
        const years = chooseYears(available, this.year)
        if (!years.length) return
        return {
            datasets: all.filter((dataset) => years.some((year) => year in dataset.years)),
            years
        }
    }
}

export async function select(atlas: Atlas, crimeId: string, requestedYear: string) {
    const crime = atlas.crimes.get(crimeId) ?? DEFAULT_CRIME
    const years = await loadCrimeYears(atlas.catalog, crime)
    const everything = await loadNationalSeries(atlas.catalog, crime, "")
    const recent = new Selection({ atlas, crime, year: "", national: everything })
    if (!years.includes(requestedYear)) return { years, selection: recent }
    const national = await loadNationalSeries(atlas.catalog, crime, requestedYear)
    const { breaks } = recent
    return {
        years,
        selection: new Selection({ atlas, crime, year: requestedYear, national, breaks })
    }
}
