import type { ExpressionSpecification, FillLayerSpecification, Map as MapboxMap } from "mapbox-gl"

import { ZOOM } from "@lib/config"
import { byZoom, colorOfRate, heightOf } from "@lib/layers/expressions"
import { createExtrusion, EXTRUSION_SUFFIX } from "@lib/layers/extrusions"
import { tallestOf } from "@lib/scale"

const TILE_ZOOM = 11
const CLEAR = "rgba(255,255,255,0)"
const FAINT = "rgba(255,255,255,0.55)"

export interface TractState {
    state: string
    years: Set<number>
    duration: number
}

const idOf = ({ state }: TractState) => `tracts-${state}`

const rateExpression = ({ years, duration }: TractState): ExpressionSpecification => [
    "/",
    [
        "+",
        0,
        ...[...years].map((year): ExpressionSpecification => ["coalesce", ["get", `a${year}`], 0])
    ],
    duration
]

export class Tracts {
    private shown: TractState[] = []

    constructor(
        private readonly map: MapboxMap,
        private readonly isPhoto: boolean
    ) {}

    show(states: TractState[], breaks: number[]) {
        for (const id of this.shown.map(idOf)) {
            for (const layer of [id, `${id}${EXTRUSION_SUFFIX}`]) this.map.removeLayer(layer)
            this.map.removeSource(id)
        }
        this.shown = breaks.length ? states : []
        for (const tracts of this.shown) this.add(tracts, breaks)
    }

    extrusions() {
        return this.shown.map((tracts) => `${idOf(tracts)}${EXTRUSION_SUFFIX}`)
    }

    rateAt(point: [number, number]) {
        for (const tracts of this.shown) {
            const id = idOf(tracts)
            const layers = [id, `${id}${EXTRUSION_SUFFIX}`]
            const [found] = this.map.queryRenderedFeatures(point, { layers })
            if (!found) continue
            const counts = [...tracts.years].map((year) => Number(found.properties?.[`a${year}`]))
            const total = counts.reduce((sum, count) => sum + (count || 0), 0)
            return total / tracts.duration
        }
    }

    private add(tracts: TractState, breaks: number[]) {
        const id = idOf(tracts)
        const rate = rateExpression(tracts)
        const color = colorOfRate(rate, breaks)
        this.map.addSource(id, {
            type: "vector",
            tiles: [`${location.origin}/map/${tracts.state}/setores/{z}/{x}/{y}.pbf`],
            minzoom: TILE_ZOOM,
            maxzoom: TILE_ZOOM
        })
        const origin = { source: id, "source-layer": "setores", minzoom: ZOOM.street - 0.3 }
        const [full, faded] = this.isPhoto ? [0.55, 0.4] : [1, 0.8]
        const fill: FillLayerSpecification = {
            ...origin,
            id,
            type: "fill",
            paint: {
                "fill-color": color,
                "fill-outline-color": this.isPhoto ? CLEAR : byZoom(13, CLEAR, 14.5, FAINT),
                "fill-opacity": byZoom(ZOOM.street - 0.3, 0, ZOOM.street + 0.1, full, 17, faded)
            }
        }
        this.map.addLayer(fill, "neighborhood-borders")
        const rise: ExpressionSpecification = ["sqrt", ["min", 1, ["/", rate, tallestOf(breaks)]]]
        this.map.addLayer(
            createExtrusion({ ...origin, id, color, height: heightOf(rise) }),
            `neighborhoods${EXTRUSION_SUFFIX}`
        )
    }
}
