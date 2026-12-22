import type { StateArea } from "@lib/atlas"
import type { Look } from "@lib/layers/areas"
import type { ExpressionSpecification, LayerSpecification, Map as MapboxMap } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import {
    createAreaExtrusion,
    createCityBorders,
    createCityLayer,
    createFocusLayer,
    createNeighborhoodLayers,
    createNeighborLayer,
    NEIGHBORS
} from "@lib/layers/areas"
import { colorOfStates } from "@lib/layers/expressions"
import { findFirstLabel, findGround } from "@lib/layers/mount"
import { createTiledSource, TILED_SOURCES } from "@lib/layers/tiled"

const isInState = (state: string): ExpressionSpecification => ["==", ["get", "state"], state]

export function mountDetail(map: MapboxMap, look: Look, { state, bounds }: StateArea) {
    const ground = findGround(map)
    const placed: { layer: LayerSpecification; below?: string }[] = [
        { layer: createNeighborLayer(look), below: "districts" },
        { layer: createCityLayer(look), below: "districts" },
        ...createNeighborhoodLayers(look).map((layer) => ({ layer, below: ground })),
        { layer: createCityBorders(look), below: "district-borders" },
        ...TILED_SOURCES.map((source) => ({
            layer: createFocusLayer(source, look),
            below: "marked-area"
        })),
        { layer: createAreaExtrusion("neighborhoods"), below: findFirstLabel(map) }
    ]
    for (const source of TILED_SOURCES) map.addSource(source, createTiledSource(source, bounds))
    for (const { layer, below } of placed) {
        map.addLayer(layer, below)
        map.setFilter(layer.id, isInState(state))
    }
    map.setFilter(NEIGHBORS, ["!", isInState(state)])
    return () => {
        for (const { layer } of placed) map.removeLayer(layer.id)
        for (const source of TILED_SOURCES) map.removeSource(source)
    }
}

export interface DetailPaint {
    bands: Map<string, number>
    isDivided: boolean
}

export function paintDetail(map: MapboxMap, state: string, { bands, isDivided }: DetailPaint) {
    const isInside = isInState(state)
    const isFar: ExpressionSpecification = ["<", ["zoom"], ZOOM.near]
    map.setFilter("city-borders", isDivided ? ["all", isInside, isFar] : isInside)
    map.setPaintProperty(NEIGHBORS, "fill-color", colorOfStates(bands))
}
