import type { ExpressionSpecification, FillExtrusionLayerSpecification } from "mapbox-gl"

export const EXTRUSION_SUFFIX = "-3d"

const RISE_MILLISECONDS = 900

interface Extrusion {
    id: string
    source: string
    "source-layer"?: string
    minzoom?: number
    maxzoom?: number
    color: ExpressionSpecification
    height: ExpressionSpecification
}

export const createExtrusion = ({
    id,
    color,
    height,
    ...origin
}: Extrusion): FillExtrusionLayerSpecification => ({
    ...origin,
    id: `${id}${EXTRUSION_SUFFIX}`,
    type: "fill-extrusion",
    layout: { visibility: "none" },
    paint: {
        "fill-extrusion-color": color,
        "fill-extrusion-height": height,
        "fill-extrusion-opacity": 0.92,
        "fill-extrusion-vertical-gradient": true,
        "fill-extrusion-vertical-scale": 0,
        "fill-extrusion-vertical-scale-transition": { duration: RISE_MILLISECONDS, delay: 0 }
    }
})
