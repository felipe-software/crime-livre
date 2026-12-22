import type { Look } from "@lib/layers/areas"
import type {
    ExpressionSpecification,
    LayerSpecification,
    SymbolLayerSpecification
} from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { byZoom, INK } from "@lib/layers/expressions"
import { TAG } from "@lib/layers/tag"

type Anchor = NonNullable<NonNullable<SymbolLayerSpecification["layout"]>["text-anchor"]> & string

const NAME_FONT = ["DIN Pro Medium", "Arial Unicode MS Regular"]
const VALUE_FONT = ["DIN Pro Bold", "Arial Unicode MS Bold"]
const LABEL_DELAY = 1.5
const AROUND = [
    "center",
    "bottom",
    "top",
    "left",
    "right",
    "bottom-left",
    "bottom-right",
    "top-left",
    "top-right"
] satisfies Anchor[]
const STATE_ANCHORS = [
    "center",
    "left",
    "bottom-left",
    "top-left",
    "bottom",
    "top"
] satisfies Anchor[]
const hasMore: ExpressionSpecification = ["to-boolean", ["get", "hasMore"]]

const labelText = (field: string): ExpressionSpecification => [
    "format",
    ["get", field],
    { "text-font": ["literal", NAME_FONT] },
    ["case", ["==", ["get", "value"], ""], "", "\n"],
    {},
    ["get", "value"],
    { "text-font": ["literal", VALUE_FONT], "font-scale": 1.2 }
]

const nearCityText: ExpressionSpecification = ["case", hasMore, ["get", "name"], labelText("name")]

const tagged = {
    "icon-image": ["case", hasMore, TAG, ""],
    "icon-text-fit": "both",
    "icon-padding": 0
} satisfies SymbolLayerSpecification["layout"]

export function createLabelLayers({ isDark }: Look): LayerSpecification[] {
    const paint = {
        "text-color": isDark ? "#ffffff" : INK,
        "text-halo-color": isDark ? "rgba(0,0,0,.75)" : "#ffffff",
        "text-halo-width": 1.8
    }
    const createTaggedPaint = (
        opacity: ExpressionSpecification
    ): SymbolLayerSpecification["paint"] => ({
        ...paint,
        "text-color": ["case", hasMore, INK, paint["text-color"]],
        "text-halo-width": ["case", hasMore, 0, paint["text-halo-width"]],
        "text-opacity": opacity,
        "icon-opacity": opacity
    })
    return [
        {
            id: "city-seats",
            type: "symbol",
            source: "city-seats",
            minzoom: ZOOM.near,
            filter: ["any", ["<", ["zoom"], 12], ["!", hasMore]],
            layout: {
                "text-field": nearCityText,
                "text-font": VALUE_FONT,
                "text-size": byZoom(ZOOM.near, 13, 13, 17),
                "text-variable-anchor": AROUND,
                "text-radial-offset": ["case", hasMore, 1.6, 0],
                "symbol-sort-key": ["-", 0, ["get", "rank"]],
                "text-max-width": 9
            },
            paint
        },
        {
            id: "neighborhood-names",
            type: "symbol",
            source: "neighborhood-names",
            minzoom: ZOOM.neighborhood + LABEL_DELAY,
            filter: [">=", ["zoom"], ["+", ["get", "from"], LABEL_DELAY]],
            layout: {
                "text-field": ["step", ["zoom"], labelText("name"), ZOOM.number, ["get", "name"]],
                "text-font": NAME_FONT,
                "text-size": byZoom(ZOOM.near, 10.5, 14, 14),
                "symbol-sort-key": ["-", 0, ["get", "count"]],
                "text-max-width": 7,
                "text-padding": 6
            },
            paint
        },
        {
            id: "district-names",
            type: "symbol",
            source: "district-names",
            minzoom: ZOOM.near,
            layout: {
                "text-field": labelText("name"),
                "text-size": byZoom(ZOOM.near, 11, 13, 15),
                "symbol-sort-key": ["-", 0, ["get", "rank"]],
                "text-max-width": 7
            },
            paint
        },
        {
            id: "city-names",
            type: "symbol",
            source: "city-names",
            minzoom: 5.6,
            maxzoom: ZOOM.near,
            layout: {
                ...tagged,
                "text-field": labelText("name"),
                "text-size": byZoom(5.6, 11, 9, 14),
                "symbol-sort-key": ["-", 0, ["get", "rank"]],
                "text-max-width": 7,
                "text-padding": byZoom(5.6, 16, 9, 10)
            },
            paint: createTaggedPaint(byZoom(ZOOM.near - 0.4, 1, ZOOM.near, 0))
        },
        {
            id: "state-names",
            type: "symbol",
            source: "state-names",
            maxzoom: 5.6,
            layout: {
                ...tagged,
                "text-field": ["step", ["zoom"], labelText("state"), 4.3, labelText("name")],
                "text-size": byZoom(2.5, 9.5, 3.6, 11.5, 5, 14),
                "symbol-sort-key": ["-", 0, ["get", "rank"]],
                "text-max-width": ["step", ["zoom"], 5, 4.3, 8],
                "text-padding": 1,
                "text-variable-anchor": STATE_ANCHORS,
                "text-radial-offset": 1
            },
            paint: createTaggedPaint(byZoom(5.1, 1, 5.6, 0))
        }
    ]
}
