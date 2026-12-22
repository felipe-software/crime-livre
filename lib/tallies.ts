import type { Crime } from "@lib/crimeGroups"
import type { Catalog, CoveredCities, Dataset, Tally, TallyByYear } from "@lib/types"

import { datasetsOf, DEADLY_ROBBERY } from "@lib/crimes"
import { loadAreas, loadCities } from "@lib/files"

const DF_CITY_CODE = "5300108"

export interface CityTallies {
    counts: TallyByYear
    incomplete: Set<string>
    coverage: CoveredCities
}

function add(counts: TallyByYear, city: string, year: string, count: number) {
    const tally = (counts[city] ??= {})
    tally[year] = (tally[year] ?? 0) + count
}

async function loadBaseTallies(crime: Crime): Promise<CityTallies> {
    const { robberies, deaths, coverage, merged } = await loadCities()
    const isDeadly = crime.id === DEADLY_ROBBERY
    const copies = Object.entries(isDeadly ? deaths : robberies).map(([city, tally]) => [
        city,
        { ...tally }
    ])
    return {
        counts: Object.fromEntries(copies),
        incomplete: new Set(isDeadly ? [] : merged),
        coverage: isDeadly ? {} : coverage
    }
}

async function addDataset({ counts, incomplete }: CityTallies, state: string, dataset: Dataset) {
    const { datasets } = await loadAreas(state, dataset.file)
    const { merged, years } = datasets[dataset.position]
    for (const city of merged) incomplete.add(city)
    for (const [year, tally] of Object.entries(years))
        for (const [area, count] of Object.entries(tally))
            add(counts, dataset.unit === "region" ? DF_CITY_CODE : area, year, count)
}

export async function loadCityTallies(catalog: Catalog, crime: Crime): Promise<CityTallies> {
    const pairs = Object.keys(catalog).flatMap((state) =>
        datasetsOf(catalog, crime, state).map((dataset) => ({ state, dataset }))
    )
    const isInBase = ({ dataset }: { dataset: Dataset }) => !dataset.file || dataset.isMain
    const tallies = pairs.some(isInBase)
        ? await loadBaseTallies(crime)
        : { counts: {}, incomplete: new Set<string>(), coverage: {} }
    const extras = pairs.filter((pair) => !isInBase(pair))
    await Promise.all(extras.map(({ state, dataset }) => addDataset(tallies, state, dataset)))
    return tallies
}

export async function loadAreaTotals(
    state: string,
    datasets: Dataset[],
    years: string[]
): Promise<Tally> {
    const files = await Promise.all(datasets.map(({ file }) => loadAreas(state, file)))
    const totals: Tally = {}
    const tallies = datasets.flatMap(({ position }, i) =>
        years.map((year) => files[i].datasets[position].years[year] ?? {})
    )
    for (const [area, count] of tallies.flatMap((tally) => Object.entries(tally)))
        totals[area] = (totals[area] ?? 0) + count
    return totals
}
