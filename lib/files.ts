import type {
    RawAreaFile,
    RawBlock,
    RawCatalog,
    RawCityFile,
    RawNationalFile,
    RawNeighborhoodFile,
    RawPlaceFile,
    RawPointFile,
    RawStateFile
} from "@lib/raw"

import {
    decodeAreaFile,
    decodeBlock,
    decodeCatalog,
    decodeCityFile,
    decodeNeighborhoodFile,
    decodeOutline,
    decodePlaceFile,
    decodePointFile
} from "@lib/decode"
import { memoize } from "@lib/memoize"

const MAX_BLOCKS = 80
const MAX_STATES = 3

async function download<Raw>(name: string): Promise<Raw> {
    const response = await fetch(`/map/${name}`)
    if (!response.ok) throw new Error(`${name}: ${response.status}`)
    const bytes = await response.arrayBuffer()
    const [first, second] = new Uint8Array(bytes, 0, 2)
    const isGzip = first === 0x1f && second === 0x8b
    if (!isGzip) return new Response(bytes).json()
    return new Response(
        new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))
    ).json()
}

function loadOnce<Raw, Value>(name: string, decode: (raw: Raw) => Value) {
    const load = memoize(async (file: string) => decode(await download<Raw>(file)))
    return () => load(name)
}

export const loadCatalog = loadOnce("brasil/catalogo.json", (raw: RawCatalog) => decodeCatalog(raw))
export const loadStates = loadOnce("brasil/estados.json.gz", (raw: RawStateFile) =>
    raw.contornos.map(decodeOutline)
)
export const loadCities = loadOnce("brasil/cidades.json.gz", (raw: RawCityFile) =>
    decodeCityFile(raw)
)
export const loadNational = loadOnce("brasil/crimes.json.gz", (raw: RawNationalFile) => raw.estados)
export const loadPlaces = loadOnce("brasil/lugares.json.gz", (raw: RawPlaceFile) =>
    decodePlaceFile(raw)
)

export const loadPoints = memoize(
    async (state: string) =>
        decodePointFile(await download<RawPointFile>(`${state}/pontos.json.gz`)),
    MAX_STATES
)

export const loadNeighborhoods = memoize(
    async (state: string) =>
        decodeNeighborhoodFile(await download<RawNeighborhoodFile>(`${state}/bairros.json.gz`)),
    MAX_STATES
)

const loadAreaFile = memoize(async (name: string) =>
    decodeAreaFile(await download<RawAreaFile>(name))
)
export const loadAreas = (state: string, file = "areas") => loadAreaFile(`${state}/${file}.json.gz`)

const loadBlockFile = memoize(
    async (name: string) => decodeBlock(await download<RawBlock>(name)),
    MAX_BLOCKS
)
export const loadBlock = (state: string, index: number) =>
    loadBlockFile(`${state}/blocos/${index}.json.gz`)
export const loadCityOnlyRecords = (state: string) => loadBlockFile(`${state}/cidades.json.gz`)
