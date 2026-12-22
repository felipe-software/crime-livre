import type { Position } from "@lib/types"
import type { GeoJSONFeature } from "mapbox-gl"

import { NEIGHBORS } from "@lib/layers/areas"
import { EXTRUSION_SUFFIX } from "@lib/layers/extrusions"

export interface Target {
    layer: string
    id: string
    index: number
    from: number
    name: string
    state: string
    isCluster: boolean
    place: string
    center?: Position
}

export const LABELS = new Map([
    ["states", "state-names"],
    ["cities", "city-names"]
])

const AREAS = new Map([...LABELS].map(([area, label]) => [label, area])).set(NEIGHBORS, "states")

export function readTarget({ layer, id, properties, geometry }: GeoJSONFeature): Target {
    const layerId = (layer?.id ?? "").replace(EXTRUSION_SUFFIX, "")
    const state = String(properties?.state ?? "")
    const target = {
        layer: AREAS.get(layerId) ?? layerId,
        id: layerId === NEIGHBORS ? state : String(id ?? properties?.id),
        index: Number(properties?.index),
        from: Number(properties?.from ?? 0),
        name: String(properties?.name ?? ""),
        state,
        isCluster: Boolean(properties?.cluster),
        place: String(properties?.place ?? "")
    }
    if (geometry.type !== "Point") return target
    const [lon, lat] = geometry.coordinates
    return { ...target, center: [lon, lat] }
}
