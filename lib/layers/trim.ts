import type { Map as MapboxMap } from "mapbox-gl"

const UNUSED = [
    /^(admin-1|state-label|landuse|national-park|ferry|aerialway|crosswalks|level-crossing)/,
    /^(block-number|building-number|building-entrance|building-underground|gate|golf|pitch|land-structure)/,
    /^(road|bridge|tunnel)-(steps|rail|oneway|construction)/,
    /^(road-pedestrian-polygon-pattern|road-exit-shield|road-intersection)/
]
const RELIEF = /^(hillshade|contour)/

export function trimBasemap(map: MapboxMap, hasRelief: boolean) {
    const patterns = hasRelief ? UNUSED : [...UNUSED, RELIEF]
    for (const { id } of map.getStyle().layers)
        if (patterns.some((pattern) => pattern.test(id))) map.removeLayer(id)
}
