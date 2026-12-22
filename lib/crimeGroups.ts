import type { Catalog, Dataset } from "@lib/types"

import { stripAccents } from "@lib/format"

export interface Crime {
    id: string
    name: string
    titles: string[]
    nationalName?: string
    states?: number
}

export interface CrimeGroup {
    name: string
    crimes: Crime[]
}

export interface CrimeMenu {
    everywhere: Crime[]
    groups: CrimeGroup[]
}

export const EMPTY_MENU: CrimeMenu = { everywhere: [], groups: [] }

const CRIMES_IN_EVERY_STATE = [
    "Homicídio doloso",
    "Feminicídio",
    "Roubo seguido de morte",
    "Morte por intervenção policial",
    "Estupro",
    "Estupro de vulnerável",
    "Roubo de veículo",
    "Furto de veículo",
    "Tráfico de drogas",
    "Tentativa de homicídio",
    "Tentativa de feminicídio",
    "Mortes por agressão (saúde)"
]

const NATIONAL_CRIMES = [
    "Roubo de veículo",
    "Roubo de carga",
    "Furto de veículo",
    "Morte por intervenção policial",
    "Estupro",
    "Estupro de vulnerável",
    "Tráfico de drogas"
]

const TITLE_ALIASES = new Map([
    ["Roubo seguido de morte", ["Roubo seguido de morte (latrocínio)"]],
    [
        "Mortes por agressão (saúde)",
        ["Mortes por agressão (saúde)", "Mortes por agressão (saúde), DF inteiro"]
    ],
    ["Violência doméstica", ["Violência doméstica", "Violência doméstica contra a mulher"]],
    ["Roubo (exceto veículo)", ["Roubo (exceto veículo)", "Roubo (exceto veículo), 2001 a 2021"]]
])

const GROUPS = [
    {
        name: "Roubo",
        crimes: [
            "Roubo",
            "Roubo de carga",
            "Roubo de celular",
            "Roubo a transeunte",
            "Roubo a comércio",
            "Roubo em residência",
            "Roubo em transporte coletivo",
            "Roubo (exceto veículo)"
        ]
    },
    {
        name: "Furto",
        crimes: [
            "Furto",
            "Furto em veículo",
            "Furto de celular",
            "Furto de carga",
            "Furto de bicicleta",
            "Furto a pessoa",
            "Furto a transeunte",
            "Furto em comércio",
            "Furto em residência",
            "Furto em transporte coletivo",
            "Furto (exceto veículo)",
            "Furto e roubo de veículo"
        ]
    },
    {
        name: "Mortes",
        crimes: ["Lesão corporal seguida de morte", "Mortes violentas (CVLI)"]
    },
    {
        name: "Violência sexual",
        crimes: ["Estupro (vítima mulher)", "Importunação sexual", "Crimes sexuais"]
    },
    {
        name: "Violência contra a mulher",
        crimes: [
            "Violência doméstica",
            "Violência doméstica (lesão corporal)",
            "Violência psicológica contra a mulher",
            "Lesão corporal contra a mulher",
            "Ameaça contra a mulher",
            "Perseguição contra a mulher",
            "Descumprimento de medida protetiva"
        ]
    },
    {
        name: "Agressão e ameaça",
        crimes: [
            "Lesão corporal",
            "Lesão corporal dolosa",
            "Ameaça",
            "Perseguição",
            "Sequestro e cárcere privado",
            "Crimes contra a pessoa"
        ]
    },
    {
        name: "Golpe e extorsão",
        crimes: [
            "Estelionato",
            "Extorsão",
            "Extorsão mediante sequestro",
            "Crimes pela internet",
            "Crimes informáticos"
        ]
    },
    {
        name: "Drogas e contrabando",
        crimes: ["Uso ou porte de drogas", "Contrabando", "Descaminho"]
    }
]

const HISTORICAL_ROBBERY = /^Roubo, \d{4} a \d{4}$/
export const isHistoricalRobbery = ({ title }: Dataset) => HISTORICAL_ROBBERY.test(title)

const slugify = (name: string) =>
    stripAccents(name)
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")

const createCrime = (name: string): Crime => ({
    id: slugify(name),
    name,
    titles: TITLE_ALIASES.get(name) ?? [name],
    nationalName: NATIONAL_CRIMES.includes(name) ? name : undefined
})

export const DEFAULT_CRIME = createCrime("Roubo")

export function listCrimes(catalog: Catalog): CrimeMenu {
    const everywhere = CRIMES_IN_EVERY_STATE.map(createCrime)
    const groups = GROUPS.map(({ name, crimes }) => ({ name, crimes: crimes.map(createCrime) }))
    const listed = [...everywhere, ...groups.flatMap(({ crimes }) => crimes)]
    const known = new Set(listed.flatMap(({ titles }) => titles))
    const published = Object.values(catalog)
        .flatMap(({ datasets }) => datasets)
        .filter((dataset) => dataset.isExtra && !isHistoricalRobbery(dataset))
        .map(({ title }) => title)
    const others = [...new Set(published)]
        .filter((title) => !known.has(title))
        .sort((a, b) => a.localeCompare(b))
    return {
        everywhere,
        groups: [...groups, { name: "Outros", crimes: others.map(createCrime) }]
    }
}

export const crimesOf = ({ everywhere, groups }: CrimeMenu) => [
    ...everywhere,
    ...groups.flatMap(({ crimes }) => crimes)
]
