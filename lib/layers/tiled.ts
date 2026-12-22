import type { VectorSourceSpecification } from "mapbox-gl"

const BRAZIL: [number, number, number, number] = [-74.1, -33.9, -28.6, 5.5]

export const TILED = {
    cities: { "source-layer": "municipios", minzoom: 3, maxzoom: 8 },
    neighborhoods: { "source-layer": "bairros", minzoom: 5, maxzoom: 10 }
} as const

export type TiledSource = keyof typeof TILED

export const TILED_SOURCES = ["cities", "neighborhoods"] as const

export const isTiled = (source: string): source is TiledSource => source in TILED

export const layerOf = (source: string) =>
    isTiled(source) ? { "source-layer": TILED[source]["source-layer"] } : {}

export function createTiledSource(source: TiledSource): VectorSourceSpecification {
    const { minzoom, maxzoom, "source-layer": folder } = TILED[source]
    return {
        type: "vector",
        tiles: [`${location.origin}/map/brasil/${folder}/{z}/{x}/{y}.pbf`],
        bounds: BRAZIL,
        promoteId: "id",
        minzoom,
        maxzoom
    }
}
