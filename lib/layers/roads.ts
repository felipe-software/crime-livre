import type { Basemap } from "@lib/basemaps"
import type { ExpressionSpecification, Map as MapboxMap } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { byZoom } from "@lib/layers/expressions"

const ROADS = /^(road|bridge|tunnel)-/
const RUNWAYS = /^aeroway-/
const EDGES = /-(case|bg)$/
const SMALL_ROADS = /^(road|bridge|tunnel)-(minor|street|secondary|path|pedestrian|polygon)/
const FOOTPATHS = /^(road|bridge|tunnel)-(path|pedestrian)/
const EVERY_ROAD = /^(road|bridge|tunnel)-simple/

const MAIN_ROADS = ["motorway", "trunk", "primary"]
const AVENUES = ["secondary", "tertiary"]
const STREETS = ["street", "street_limited"]

const FIRST_ZOOM = ZOOM.near - 0.5
const SMALL_ROADS_ZOOM = 12.8
const FOOTPATHS_ZOOM = 14
const LAST_ZOOM = 24
const ROAD_COLOR = "#ffffff"
const ROAD_OPACITY = 0.5

const byClass = (
    main: number,
    avenue: number,
    street: number,
    other: number
): ExpressionSpecification => [
    "match",
    ["get", "class"],
    MAIN_ROADS,
    main,
    AVENUES,
    avenue,
    STREETS,
    street,
    other
]

const ROAD_WIDTH: ExpressionSpecification = [
    "interpolate",
    ["exponential", 1.5],
    ["zoom"],
    9,
    byClass(0.8, 0.4, 0.1, 0.1),
    18,
    byClass(17, 14, 10, 5)
]

function firstZoomOf(id: string) {
    if (FOOTPATHS.test(id)) return FOOTPATHS_ZOOM
    return SMALL_ROADS.test(id) ? SMALL_ROADS_ZOOM : FIRST_ZOOM
}

function hideSmallRoadsFromAfar(map: MapboxMap, id: string) {
    const filter = map.getFilter(id)
    if (!filter) return
    const isMain: ExpressionSpecification = ["match", ["get", "class"], MAIN_ROADS, true, false]
    map.setFilter(id, ["all", filter, ["step", ["zoom"], isMain, SMALL_ROADS_ZOOM, true]])
}

function setOpacity(map: MapboxMap, id: string, type: string, opacity: ExpressionSpecification) {
    if (type === "fill") map.setPaintProperty(id, "fill-opacity", opacity)
    if (type === "line") map.setPaintProperty(id, "line-opacity", opacity)
}

export function softenRoads(map: MapboxMap, { isDark, isPhoto }: Basemap) {
    const last = isPhoto ? 0 : ROAD_OPACITY
    const opacity = byZoom(FIRST_ZOOM, 0, ZOOM.near, ROAD_OPACITY, 13, ROAD_OPACITY, 15, last)
    for (const { id, type, minzoom = 0, maxzoom = LAST_ZOOM } of map.getStyle().layers) {
        if (RUNWAYS.test(id)) setOpacity(map, id, type, opacity)
        if (!ROADS.test(id)) continue
        if (EDGES.test(id)) {
            map.removeLayer(id)
            continue
        }
        map.setLayerZoomRange(id, Math.max(minzoom, firstZoomOf(id)), maxzoom)
        if (EVERY_ROAD.test(id)) hideSmallRoadsFromAfar(map, id)
        setOpacity(map, id, type, opacity)
        if (type !== "line") continue
        map.setPaintProperty(id, "line-width", ROAD_WIDTH)
        if (isPhoto || !isDark) map.setPaintProperty(id, "line-color", ROAD_COLOR)
    }
}
