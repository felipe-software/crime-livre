import type { Basemap } from "@lib/basemaps"
import type { Map as MapboxMap } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { collect } from "@lib/geo"
import {
    createAreaExtrusion,
    createAreaLayers,
    createBorderLayers,
    createNeighborhoodLayers
} from "@lib/layers/areas"
import { byZoom, INK } from "@lib/layers/expressions"
import { createLabelLayers } from "@lib/layers/labels"
import { createPlaceLayer, MARKED_AREA, PLACE_CLUSTERS } from "@lib/layers/places"
import { softenRoads } from "@lib/layers/roads"
import { addTag } from "@lib/layers/tag"
import { createTiledSource, TILED_SOURCES } from "@lib/layers/tiled"
import { trimBasemap } from "@lib/layers/trim"

export const OUTLINE_SOURCES = ["states", "districts"] as const
export const AREA_SOURCES = [...OUTLINE_SOURCES, ...TILED_SOURCES] as const
export const OTHER_SOURCES = [
    "neighborhood-names",
    "marked-area",
    "state-names",
    "city-names",
    "city-seats",
    "district-names"
] as const

const BASEMAP_LABELS = [
    { prefix: "settlement-major", minZoom: ZOOM.near },
    { prefix: "settlement-minor", minZoom: ZOOM.near },
    { prefix: "settlement-subdivision", minZoom: 11.5 },
    { prefix: "road-label", minZoom: 13.5 },
    { prefix: "poi-label", minZoom: 15 },
    { prefix: "natural-", minZoom: 14 },
    { prefix: "airport-label", minZoom: 13 }
]

const BUILDINGS = "building"

function tintBuildings(map: MapboxMap) {
    if (!map.getLayer(BUILDINGS)) return
    map.setPaintProperty(BUILDINGS, "fill-color", INK)
    map.setPaintProperty(BUILDINGS, "fill-outline-color", INK)
    map.setPaintProperty(BUILDINGS, "fill-opacity", byZoom(15, 0, 16, 0.14))
}

function tuneBasemap(map: MapboxMap, basemap: Basemap) {
    const { tones, isDark, isPhoto } = basemap
    for (const { id: layer } of map.getStyle().layers) {
        const label = BASEMAP_LABELS.find(({ prefix }) => layer.startsWith(prefix))
        if (!label) continue
        map.setLayerZoomRange(layer, label.minZoom, 24)
        if (isDark || !label.prefix.startsWith("settlement")) continue
        map.setPaintProperty(layer, "text-color", INK)
        map.setPaintProperty(layer, "text-halo-width", 1.5)
    }
    hideBrazilianNames(map)
    softenRoads(map, basemap)
    if (isPhoto) return
    tintBuildings(map)
    for (const { layer, property, value } of tones)
        if (map.getLayer(layer)) map.setPaintProperty(layer, property, value)
}

const SETTLEMENTS = ["settlement-major-label", "settlement-minor-label", "country-label"]

function hideBrazilianNames(map: MapboxMap) {
    for (const id of SETTLEMENTS) {
        const filter = map.getLayer(id) && map.getFilter(id)
        if (filter) map.setFilter(id, ["all", filter, ["!=", ["get", "iso_3166_1"], "BR"]])
    }
}

const findFirstLabel = (map: MapboxMap) =>
    map.getStyle().layers.find(({ type }) => type === "symbol")?.id

const findGround = (map: MapboxMap) =>
    map.getStyle().layers.find(({ type, id }) => {
        const isRoad = type === "line" && /^(tunnel|road|bridge)/.test(id)
        return isRoad || id === BUILDINGS || id.startsWith("water")
    })?.id ?? findFirstLabel(map)

export function mountLayers(map: MapboxMap, basemap: Basemap) {
    trimBasemap(map, basemap.hasRelief)
    const firstLabel = findFirstLabel(map)
    tuneBasemap(map, basemap)
    addTag(map)
    for (const name of TILED_SOURCES) map.addSource(name, createTiledSource(name))
    for (const name of OUTLINE_SOURCES)
        map.addSource(name, { type: "geojson", data: collect([]), promoteId: "id" })
    for (const name of OTHER_SOURCES) map.addSource(name, { type: "geojson", data: collect([]) })
    map.addSource("places", { type: "geojson", data: collect([]), ...PLACE_CLUSTERS })
    const ground = findGround(map)
    for (const layer of [...createAreaLayers(basemap), ...createNeighborhoodLayers(basemap)])
        map.addLayer(layer, ground)
    for (const layer of [
        ...createBorderLayers(basemap),
        MARKED_AREA,
        createAreaExtrusion("districts"),
        createAreaExtrusion("neighborhoods")
    ])
        map.addLayer(layer, firstLabel)
    map.setLight({ anchor: "viewport", color: "#ffffff", intensity: 0.22 })
    for (const layer of [...createLabelLayers(basemap), createPlaceLayer(basemap)])
        map.addLayer(layer)
}
