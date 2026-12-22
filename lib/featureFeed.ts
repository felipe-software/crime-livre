import type { Feature } from "geojson"
import type { GeoJSONSource, Map as MapboxMap } from "mapbox-gl"

import { collect } from "@lib/geo"

export class FeatureFeed {
    private readonly waiting = new Map<string, Feature[]>()
    private readonly sent = new Map<string, Feature[]>()

    constructor(private readonly map: MapboxMap) {
        map.on("render", () => this.deliver())
        map.on("sourcedata", ({ sourceId, sourceDataType }) => {
            if (sourceId && sourceDataType === "content") this.confirm(sourceId)
        })
    }

    send(source: string, features: Feature[]) {
        this.waiting.set(source, features)
        this.map.triggerRepaint()
    }

    clear() {
        this.waiting.clear()
        this.sent.clear()
    }

    private deliver() {
        if (!this.waiting.size || this.map.isMoving()) return
        for (const [source, features] of this.waiting) {
            if (!this.map.isSourceLoaded(source)) continue
            this.waiting.delete(source)
            this.sent.set(source, features)
            this.map.getSource<GeoJSONSource>(source)?.setData(collect(features))
        }
    }

    private confirm(source: string) {
        const features = this.sent.get(source)
        this.sent.delete(source)
        const mayHaveLostTiles = this.map.isMoving() && !this.waiting.has(source)
        if (features && mayHaveLostTiles) this.waiting.set(source, features)
    }
}
