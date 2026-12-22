import type {
    RawAreaFile,
    RawBlock,
    RawCatalog,
    RawCityFile,
    RawDataset,
    RawNeighborhoodFile,
    RawOutline,
    RawPlaceFile,
    RawPointFile,
    RawUnit,
    RawYear
} from "@lib/raw"
import type {
    AreaFile,
    AreaUnit,
    Block,
    Catalog,
    CityFile,
    Dataset,
    NeighborhoodFile,
    Outline,
    PlaceFile,
    PointFile,
    YearSummary
} from "@lib/types"

import { fromIntegers } from "@lib/geo"

const UNITS = { municipios: "city", cisp: "precinct", ra: "region" } satisfies Record<
    RawUnit,
    AreaUnit
>

const mapValues = <From, To>(entries: Record<string, From>, convert: (value: From) => To) =>
    Object.fromEntries(Object.entries(entries).map(([key, value]) => [key, convert(value)]))

export const decodeOutline = ({ properties, ...feature }: RawOutline): Outline => ({
    ...feature,
    properties: { id: properties.id, name: properties.nome, state: properties.uf ?? properties.id }
})

const decodeYear = ({ total, meses, rua, bairro, cidade }: RawYear): YearSummary => ({
    total,
    lastMonth: meses?.[1],
    isApproximate: Boolean(rua || bairro),
    hasCityOnly: Boolean(cidade)
})

const decodeDataset = (raw: RawDataset): Dataset => ({
    title: raw.titulo,
    kind: raw.tipo === "pontos" ? "points" : "areas",
    unit: raw.contornos && UNITS[raw.contornos],
    source: raw.fonte,
    url: raw.url,
    notice: raw.aviso,
    position: raw.posicao,
    file: raw.arquivo,
    isExtra: Boolean(raw.outro),
    isMain: Boolean(raw.principal),
    countsVictims: Boolean(raw.vitimas),
    onlyCity: raw.so_cidade || undefined,
    bounds: raw.caixa && fromIntegers(raw.caixa),
    years: mapValues(raw.anos, decodeYear)
})

export const decodeCatalog = (raw: RawCatalog): Catalog =>
    mapValues(raw, ({ nome, camadas }) => ({ name: nome, datasets: camadas.map(decodeDataset) }))

export const decodeCityFile = (raw: RawCityFile): CityFile => ({
    cities: Object.entries(raw.cidades).map(([id, [name, state, ...bounds]]) => ({
        id,
        name,
        state,
        bounds: fromIntegers(bounds)
    })),
    robberies: raw.roubos,
    deaths: raw.mortes,
    coverage: mapValues(raw.cobertura, (cities) => (cities === "tudo" ? "all" : cities)),
    merged: raw.juntas
})

export const decodeAreaFile = ({ contornos = {}, camadas }: RawAreaFile): AreaFile => ({
    outlines: {
        city: contornos.municipios?.map(decodeOutline),
        precinct: contornos.cisp?.map(decodeOutline),
        region: contornos.ra?.map(decodeOutline)
    },
    datasets: camadas.map(({ juntas, anos }) => ({ merged: juntas, years: anos }))
})

export const decodePlaceFile = ({ cidades, estados, areas, perto }: RawPlaceFile): PlaceFile => ({
    cities: cidades,
    states: estados,
    areas,
    citiesWithPoints: perto
})

export const decodePointFile = ({ blocos, cidades, grade, centros }: RawPointFile): PointFile => ({
    blocks: blocos.map(fromIntegers),
    cityBounds: new Map(
        Object.entries(cidades).flatMap(([id, { caixa }]) =>
            caixa ? [[id, fromIntegers(caixa)] as const] : []
        )
    ),
    grid: { lat: grade.lat, lon: grade.lon, year: grade.ano, count: grade.n },
    centers: centros
})

export const decodeNeighborhoodFile = ({
    bairros,
    centros,
    anos,
    exato
}: RawNeighborhoodFile): NeighborhoodFile => ({
    areas: bairros.map(({ id, nome, cidade, rotulo, aproximado, caixa, desde, moradores }) => ({
        id,
        name: nome,
        city: cidade,
        label: rotulo,
        isApproximate: Boolean(aproximado),
        bounds: fromIntegers(caixa),
        from: desde,
        population: moradores
    })),
    areaOfCenter: centros,
    years: anos,
    hasExactPlaces: exato
})

export const decodeBlock = ({ listas, ...raw }: RawBlock): Block => ({
    lat: raw.lat,
    lon: raw.lon,
    precision: raw.precisao,
    date: raw.data,
    year: raw.ano,
    city: raw.municipio,
    neighborhood: raw.bairro,
    street: raw.rua,
    time: raw.hora,
    type: raw.tipo,
    venue: raw.local,
    lists: {
        city: listas.municipio,
        neighborhood: listas.bairro,
        street: listas.rua,
        time: listas.hora,
        type: listas.tipo,
        venue: listas.local
    }
})
