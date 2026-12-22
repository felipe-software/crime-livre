import type { FillLayerSpecification } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { stateBandColor } from "@lib/layers/expressions"
import { layerOf } from "@lib/layers/tiled"

export const revealedId = (state: string) => `revealed-${state}`

export const revealedOpacity = (isPhoto: boolean) => (isPhoto ? 0.72 : 1)

export const createRevealedLayer = (state: string): FillLayerSpecification => ({
    id: revealedId(state),
    type: "fill",
    source: "cities",
    ...layerOf("cities"),
    maxzoom: ZOOM.city + 0.25,
    filter: ["==", ["get", "state"], state],
    paint: {
        "fill-color": stateBandColor,
        "fill-outline-color": "rgba(255,255,255,0.35)",
        "fill-opacity": 0,
        "fill-opacity-transition": { duration: 0, delay: 0 }
    }
})
