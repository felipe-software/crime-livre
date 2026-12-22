import type { Crime } from "@lib/crimeGroups"
import type { Catalog, Dataset, Tally } from "@lib/types"

import { FIRST_RECENT_YEAR } from "@lib/config"
import { datasetsOf } from "@lib/crimes"
import { loadNational } from "@lib/files"

export const JUSTICE_MINISTRY = "Ministério da Justiça"
export const JUSTICE_MINISTRY_URL =
    "https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/dados-nacionais-1"

const MIN_CASES_TO_TRUST_MONTH = 100

export interface Series {
    datasets: Dataset[]
    years: string[]
    duration: number
    lastMonth: number
    total: number
}

export const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

export const sumYears = (tally: Tally | undefined, years: string[]) =>
    sum(years.map((year) => tally?.[year] ?? 0))

export function chooseYears(available: string[], year: string) {
    const all = [...new Set(available)].sort()
    if (year) return all.filter((other) => other === year)
    const recent = all.filter((other) => Number(other) >= FIRST_RECENT_YEAR)
    return recent.length ? recent : all
}

const isFromMinistry = ({ source }: Dataset) => source.startsWith(JUSTICE_MINISTRY)

function latestYear(catalog: Catalog) {
    const [latest] = Object.keys(catalog.SP.datasets[0].years).sort().reverse()
    return latest
}

function datasetsFromSameSources(catalog: Catalog, state: string, datasets: Dataset[]) {
    if (datasets.some(isFromMinistry)) return catalog.SP.datasets.filter(isFromMinistry)
    const sources = new Set(datasets.map(({ source }) => source))
    const siblings = catalog[state].datasets.filter(({ source }) => sources.has(source))
    return siblings
}

function lastMonthOf(catalog: Catalog, state: string, datasets: Dataset[], year: string) {
    if (year !== latestYear(catalog)) return 12
    const published = datasets.filter(({ years }) => year in years)
    const large = published.filter(({ years }) => years[year].total >= MIN_CASES_TO_TRUST_MONTH)
    const canTrustOwn = large.length > 0 && !published.some(isFromMinistry)
    const reference = canTrustOwn ? large : datasetsFromSameSources(catalog, state, published)
    return Math.max(1, ...reference.map(({ years }) => years[year]?.lastMonth ?? 1))
}

function measure(years: string[], monthOf: (year: string) => number) {
    const latest = years.at(-1)
    return {
        lastMonth: latest ? monthOf(latest) : 12,
        duration: sum(years.map((year) => monthOf(year) / 12))
    }
}

export function stateSeriesOf(
    catalog: Catalog,
    crime: Crime,
    state: string,
    year: string
): Series | undefined {
    const all = datasetsOf(catalog, crime, state)
    const available = all.flatMap((dataset) => Object.keys(dataset.years))
    const years = chooseYears(available, year)
    if (!years.length) return
    const datasets = all.filter((dataset) => years.some((other) => other in dataset.years))
    const total = sum(
        datasets.flatMap((dataset) => years.map((other) => dataset.years[other]?.total ?? 0))
    )
    return {
        datasets,
        years,
        total,
        ...measure(years, (other) => lastMonthOf(catalog, state, datasets, other))
    }
}

export async function loadNationalSeries(
    catalog: Catalog,
    crime: Crime,
    year: string
): Promise<Map<string, Series>> {
    if (!crime.nationalName) return new Map()
    const byYear = (await loadNational())[crime.nationalName]
    const chosen = chooseYears(Object.keys(byYear), year)
    const reference = catalog.SP.datasets.filter(isFromMinistry)
    const createSeries = (state: string): Series => {
        const years = chosen.filter((other) => state in byYear[other])
        const total = sum(years.map((other) => byYear[other][state]))
        return {
            datasets: [],
            years,
            total,
            ...measure(years, (other) => lastMonthOf(catalog, state, reference, other))
        }
    }
    const series = Object.keys(catalog).map((state) => [state, createSeries(state)] as const)
    return new Map(series.filter(([, { years }]) => years.length))
}

export async function loadCrimeYears(catalog: Catalog, crime: Crime) {
    const datasets = Object.keys(catalog).flatMap((state) => datasetsOf(catalog, crime, state))
    const local = datasets.flatMap(({ years }) => Object.keys(years))
    const national = crime.nationalName
        ? Object.keys((await loadNational())[crime.nationalName])
        : []
    return [...new Set([...local, ...national])].sort().reverse()
}
