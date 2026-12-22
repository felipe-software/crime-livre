import type { Crime } from "@lib/crimeGroups"
import type { Catalog, Dataset, Level, SourceNote } from "@lib/types"

import { formatYears, lowerFirst } from "@lib/format"

export interface SourceUse {
    name: string
    title: string
    url: string
    years: string[]
}

const IBGE = "IBGE"
const CENSUS = "IBGE, Censo 2022"
const DER = "DER-DF"
const PLAIN_TITLE = /^Roubos?( por (município|Região Administrativa|delegacia))?(, \d{4} a \d{4})?$/

const shortName = (source: string) =>
    source.replace(/^Ministério da Justiça.*/, "Ministério da Justiça, SINESP")

export function useOf(dataset: Dataset, crime: Crime, years: string[]): SourceUse {
    const isPlain = PLAIN_TITLE.test(dataset.title) || crime.titles.includes(dataset.title)
    return {
        name: shortName(dataset.source),
        title: isPlain ? "" : dataset.title,
        url: dataset.url,
        years: years.filter((year) => year in dataset.years)
    }
}

const CENSUS_TITLES: Record<Level, string> = {
    state: "",
    city: "",
    district: "moradores",
    neighborhood: "moradores e contorno dos bairros",
    street: "moradores e contorno dos quarteirões"
}

interface Support {
    level: Level
    hasDfRegions: boolean
}

export function supportUses({ level, hasDfRegions }: Support): SourceUse[] {
    const outlines = {
        name: IBGE,
        title: "população e contornos",
        url: "https://sidra.ibge.gov.br/tabela/6579",
        years: ["2026"]
    }
    const census = {
        name: CENSUS,
        title: CENSUS_TITLES[level],
        url: "https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais/26565-malhas-de-setores-censitarios-divisoes-intramunicipais.html",
        years: []
    }
    const regions = {
        name: DER,
        title: "contorno das regiões",
        url: "https://www.der.df.gov.br/",
        years: []
    }
    const optional = [
        { isUsed: level !== "state" && level !== "city", use: census },
        { isUsed: hasDfRegions, use: regions }
    ]
    return [outlines, ...optional.filter(({ isUsed }) => isUsed).map(({ use }) => use)]
}

export function numberSources(catalog: Catalog) {
    const names = Object.values(catalog)
        .flatMap((state) => state.datasets)
        .map(({ source }) => shortName(source))
    const sorted = [...new Set(names)].sort((a, b) => a.localeCompare(b))
    return new Map([IBGE, ...sorted, CENSUS, DER].map((name, i) => [name, i + 1]))
}

function describe({ name, title, years }: SourceUse) {
    const label = title ? `${name}, ${lowerFirst(title)}` : name
    return years.length ? `${label} (${formatYears(years)})` : label
}

export function listSources(uses: SourceUse[], numbers: Map<string, number>): SourceNote[] {
    const groups = Map.groupBy(uses, ({ name, title }) => `${name}|${title}`)
    return [...groups.values()]
        .map((group) => ({
            number: numbers.get(group[0].name) ?? 0,
            text: describe({ ...group[0], years: group.flatMap(({ years }) => years) }),
            url: group[0].url
        }))
        .sort((a, b) => a.number - b.number)
}
