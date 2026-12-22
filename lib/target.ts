import type { Position } from "@lib/types"
import type { GeoJSONFeature } from "mapbox-gl"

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

const LABELED = new Map([...LABELS].map(([area, label]) => [label, area]))

export function readTarget({ layer, id, properties, geometry }: GeoJSONFeature): Target {
    const layerId = (layer?.id ?? "").replace(EXTRUSION_SUFFIX, "")
    const target = {
        layer: LABELED.get(layerId) ?? layerId,
        id: String(id ?? properties?.id),
        index: Number(properties?.index),
        from: Number(properties?.from ?? 0),
        name: String(properties?.name ?? ""),
        state: String(properties?.state ?? ""),
        isCluster: Boolean(properties?.cluster),
        place: String(properties?.place ?? "")
    }
    if (geometry.type !== "Point") return target
    const [lon, lat] = geometry.coordinates
    return { ...target, center: [lon, lat] }
}
