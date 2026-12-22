import type { Look } from "@lib/layers/areas"
import type { ExpressionSpecification, LayerSpecification } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { INK } from "@lib/layers/expressions"

const COUNT: ExpressionSpecification = ["get", "count"]

export const PLACE_CLUSTERS = {
    cluster: true,
    clusterRadius: 64,
    clusterMaxZoom: 17,
    clusterProperties: { count: ["+", ["get", "count"]] }
}

export const createPlaceLayer = ({ isDark }: Look): LayerSpecification => ({
    id: "places",
    type: "symbol",
    source: "places",
    minzoom: ZOOM.number,
    layout: {
        "text-field": ["number-format", COUNT, { locale: "pt-BR" }],
        "text-font": ["DIN Pro Bold", "Arial Unicode MS Bold"],
        "text-size": ["step", COUNT, 13, 10, 14, 100, 17, 500, 20],
        "text-allow-overlap": true,
        "symbol-sort-key": COUNT
    },
    paint: {
        "text-color": isDark ? "#ffffff" : INK,
        "text-halo-color": isDark ? "rgba(0,0,0,0.8)" : "#ffffff",
        "text-halo-width": 2
    }
})

export const MARKED_AREA: LayerSpecification = {
    id: "marked-area",
    type: "line",
    source: "marked-area",
    paint: { "line-color": INK, "line-width": 2.5, "line-dasharray": [2, 1.5] }
}
