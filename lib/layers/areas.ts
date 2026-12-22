import type { ExpressionSpecification, LayerSpecification } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { byZoom, heightOf, INK, stateBandColor, stateFlag } from "@lib/layers/expressions"
import { createExtrusion } from "@lib/layers/extrusions"
import { layerOf } from "@lib/layers/tiled"

const WHITE = "#ffffff"
const CLEAR = "rgba(0,0,0,0)"
const ZOOM_STEP = 0.25
const LATEST_ZOOM = 10
const DISTRICT_ZOOM = ZOOM.neighborhood + 0.5

export interface Look {
    isDark: boolean
    isPhoto: boolean
}

const fillOf = ({ isPhoto }: Look) => (isPhoto ? 0.6 : 1)

const lineOf = ({ isDark }: Look) => (isDark ? WHITE : INK)

export function createAreaLayers(look: Look): LayerSpecification[] {
    const full = fillOf(look)
    const withoutCities: ExpressionSpecification = ["case", stateFlag("hasCities"), 0, full]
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
            id: "cities",
            type: "fill",
            source: "cities",
            ...layerOf("cities"),
            minzoom: ZOOM.city - 0.25,
            paint: {
                "fill-color": ["case", stateFlag("isOutside"), CLEAR, stateBandColor],
                "fill-opacity": byZoom(
                    ZOOM.city - 0.25,
                    0,
                    ZOOM.city,
                    full,
                    14,
                    full,
                    17,
                    full * 0.8
                )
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

export const undividedCities = (divided: string[]): ExpressionSpecification => [
    "any",
    ["<", ["zoom"], ZOOM.near],
    ["!", ["in", ["get", "state"], ["literal", divided]]]
]

const FOCUSED = [
    { source: "states", minzoom: 0, maxzoom: ZOOM.neighborhood },
    { source: "cities", minzoom: ZOOM.city - 0.25, maxzoom: ZOOM.street },
    { source: "districts", minzoom: DISTRICT_ZOOM, maxzoom: 24 },
    { source: "neighborhoods", minzoom: ZOOM.neighborhood, maxzoom: 24 }
]

export function createBorderLayers(look: Look): LayerSpecification[] {
    const line = lineOf(look)
    const focus = FOCUSED.map(({ source, minzoom, maxzoom }): LayerSpecification => ({
        id: `focus-${source}`,
        type: "line",
        source,
        ...layerOf(source),
        minzoom,
        maxzoom,
        paint: {
            "line-color": line,
            "line-width": ["case", stateFlag("isFocused"), 2.2, 0]
        }
    }))
    return [
        {
            id: "city-borders",
            type: "line",
            source: "cities",
            ...layerOf("cities"),
            minzoom: ZOOM.city - 0.25,
            paint: {
                "line-color": byZoom(8, WHITE, 9.5, line),
                "line-width": byZoom(5, 0.2, 8, 0.8, 12, 1.2),
                "line-opacity": byZoom(
                    ZOOM.city - 0.25,
                    0,
                    ZOOM.city + 0.5,
                    0.8,
                    9.5,
                    0.8,
                    11,
                    0.55
                )
            }
        },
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
        ...focus
    ]
}
