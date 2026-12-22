import type { ExpressionSpecification, LayerSpecification } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { byZoom, heightOf, INK, stateBandColor, stateFlag } from "@lib/layers/expressions"
import { createExtrusion } from "@lib/layers/extrusions"
import { layerOf, type TiledSource } from "@lib/layers/tiled"

export const NEIGHBORS = "neighbors"

const WHITE = "#ffffff"
const CLEAR = "rgba(0,0,0,0)"
const FAINT = "rgba(255,255,255,0.35)"
const ZOOM_STEP = 0.25
const LATEST_ZOOM = 10
const DISTRICT_ZOOM = ZOOM.neighborhood + 0.5
const BORDER_ZOOM = ZOOM.city - 0.25

export interface Look {
    isDark: boolean
    isPhoto: boolean
}

const fillOf = ({ isPhoto }: Look) => (isPhoto ? 0.6 : 1)

const farFillOf = ({ isPhoto }: Look) => (isPhoto ? 0.72 : 1)

const lineOf = ({ isDark }: Look) => (isDark ? WHITE : INK)

export function createAreaLayers(look: Look): LayerSpecification[] {
    const full = fillOf(look)
    const withoutCities: ExpressionSpecification = [
        "case",
        ["all", stateFlag("isOpen"), stateFlag("hasCities")],
        0,
        full
    ]
    return [
        {
            id: "states",
            type: "fill",
            source: "states",
            paint: {
                "fill-color": stateBandColor,
                "fill-opacity": ["step", ["zoom"], full, ZOOM.city, withoutCities]
            }
        },
        {
            id: "districts",
            type: "fill",
            source: "districts",
            minzoom: DISTRICT_ZOOM,
            paint: {
                "fill-color": stateBandColor,
                "fill-opacity": byZoom(
                    DISTRICT_ZOOM,
                    0,
                    DISTRICT_ZOOM + 0.3,
                    full,
                    14,
                    full,
                    17,
                    full * 0.8
                )
            }
        }
    ]
}

export const createNeighborLayer = ({ isPhoto }: Look): LayerSpecification => ({
    id: NEIGHBORS,
    type: "fill",
    source: "cities",
    ...layerOf("cities"),
    minzoom: ZOOM.city,
    paint: { "fill-color": CLEAR, "fill-opacity": isPhoto ? 0 : 1 }
})

export function createCityLayer(look: Look): LayerSpecification {
    const full = fillOf(look)
    const color: ExpressionSpecification = ["case", stateFlag("isInside"), stateBandColor, CLEAR]
    const outline: ExpressionSpecification = ["case", stateFlag("isInside"), FAINT, CLEAR]
    return {
        id: "cities",
        type: "fill",
        source: "cities",
        ...layerOf("cities"),
        paint: {
            "fill-color": color,
            "fill-outline-color": ["step", ["zoom"], outline, BORDER_ZOOM, color],
            "fill-opacity": byZoom(
                BORDER_ZOOM,
                farFillOf(look),
                ZOOM.city,
                full,
                14,
                full,
                17,
                full * 0.8
            )
        }
    }
}

const zoomSteps = Array.from(
    { length: (LATEST_ZOOM - ZOOM.neighborhood) / ZOOM_STEP + 1 },
    (_, i) => ZOOM.neighborhood + i * ZOOM_STEP
)

const whenShown = <Value extends number | string>(
    value: Value,
    hidden: Value,
    zoom: number
): ExpressionSpecification => [
    "case",
    [
        "any",
        stateFlag("isRevealed"),
        ["all", stateFlag("isPainted"), ["<=", ["get", "from"], zoom]]
    ],
    value,
    hidden
]

const sinceFirstZoom = <Value extends number | string>(
    value: Value,
    hidden: Value
): ExpressionSpecification => [
    "step",
    ["zoom"],
    ["case", stateFlag("isRevealed"), value, hidden],
    ...zoomSteps.flatMap((zoom) => [zoom, whenShown(value, hidden, zoom)])
]

export function createNeighborhoodLayers(look: Look): LayerSpecification[] {
    const full = fillOf(look)
    return [
        {
            id: "neighborhoods",
            type: "fill",
            source: "neighborhoods",
            ...layerOf("neighborhoods"),
            minzoom: ZOOM.city,
            paint: { "fill-color": stateBandColor, "fill-opacity": sinceFirstZoom(full, 0) }
        },
        {
            id: "neighborhood-borders",
            type: "line",
            source: "neighborhoods",
            ...layerOf("neighborhoods"),
            minzoom: ZOOM.neighborhood + 1,
            paint: {
                "line-color": sinceFirstZoom(lineOf(look), CLEAR),
                "line-width": byZoom(8, 0.1, 10, 0.4, 12, 0.9, 15, 1.6),
                "line-opacity": 0.55
            }
        }
    ]
}

export const createAreaExtrusion = (id: "districts" | "neighborhoods") =>
    createExtrusion({
        id,
        source: id,
        ...layerOf(id),
        minzoom: ZOOM.neighborhood + 1,
        color: stateBandColor,
        height: heightOf(["number", ["feature-state", "rise"], 0])
    })

const FOCUS_ZOOMS = {
    states: { minzoom: 0, maxzoom: ZOOM.neighborhood },
    cities: { minzoom: BORDER_ZOOM, maxzoom: ZOOM.street },
    districts: { minzoom: DISTRICT_ZOOM, maxzoom: 24 },
    neighborhoods: { minzoom: ZOOM.neighborhood, maxzoom: 24 }
}

export const createFocusLayer = (
    source: "states" | "districts" | TiledSource,
    look: Look
): LayerSpecification => ({
    id: `focus-${source}`,
    type: "line",
    source,
    ...layerOf(source),
    ...FOCUS_ZOOMS[source],
    paint: {
        "line-color": lineOf(look),
        "line-width": ["case", stateFlag("isFocused"), 2.2, 0]
    }
})

export const createCityBorders = (look: Look): LayerSpecification => ({
    id: "city-borders",
    type: "line",
    source: "cities",
    ...layerOf("cities"),
    minzoom: BORDER_ZOOM,
    paint: {
        "line-color": byZoom(8, WHITE, 9.5, lineOf(look)),
        "line-width": byZoom(5, 0.2, 8, 0.8, 12, 1.2),
        "line-opacity": byZoom(BORDER_ZOOM, 0, ZOOM.city + 0.5, 0.8, 9.5, 0.8, 11, 0.55)
    }
})

export function createBorderLayers(look: Look): LayerSpecification[] {
    const line = lineOf(look)
    return [
        {
            id: "district-borders",
            type: "line",
            source: "districts",
            minzoom: DISTRICT_ZOOM,
            paint: {
                "line-color": WHITE,
                "line-width": byZoom(DISTRICT_ZOOM, 0.4, 10, 1.2),
                "line-opacity": byZoom(DISTRICT_ZOOM, 0, DISTRICT_ZOOM + 0.3, 1)
            }
        },
        {
            id: "state-borders",
            type: "line",
            source: "states",
            paint: {
                "line-color": byZoom(4.7, WHITE, 5.4, line),
                "line-width": byZoom(3, 0.8, 6, 1.2, 9, 1.6),
                "line-opacity": byZoom(7.5, 0.9, 8.8, 0)
            }
        },
        createFocusLayer("states", look),
        createFocusLayer("districts", look)
    ]
}
