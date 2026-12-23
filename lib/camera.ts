import type { Bounds, Position } from "@lib/types"
import type { Map as MapboxMap } from "mapbox-gl"

import { BRAZIL } from "@lib/config"

const WIDE_SCREEN = 900
const CLUSTER_STEP = 1.5
const TILTED = { pitch: 55, bearing: -17 }
const FLAT = { pitch: 0, bearing: 0 }

export class Camera {
    constructor(private readonly map: MapboxMap) {}

    showBrazil() {
        this.map.fitBounds(BRAZIL, { padding: this.padding(), duration: 0 })
    }

    fit(bounds: Bounds) {
        this.map.fitBounds(bounds, { padding: this.padding(), maxZoom: 13.5, duration: 1400 })
    }

    expand(center: Position) {
        this.map.easeTo({ center, zoom: this.map.getZoom() + CLUSTER_STEP, duration: 500 })
    }

    zoomBy(step: number) {
        this.map.easeTo({ zoom: this.map.getZoom() + step, duration: 300 })
    }

    tilt(isTilted: boolean) {
        const { dragRotate, touchPitch } = this.map
        for (const handler of [dragRotate, touchPitch])
            if (isTilted) handler.enable()
            else handler.disable()
        this.map.easeTo({ ...(isTilted ? TILTED : FLAT), duration: 900 })
    }

    reveal(popup: HTMLElement, corner: Element | null) {
        const area = this.map.getContainer().getBoundingClientRect()
        const box = popup.getBoundingClientRect()
        const gap = 10
        const before = (start: number, min: number) => Math.min(0, start - min - gap)
        const after = (end: number, max: number) => Math.max(0, end - max + gap)
        const x = before(box.left, area.left) || after(box.right, area.right)
        const covered = corner?.getBoundingClientRect()
        const isCovered = covered && box.right > covered.left && box.bottom > covered.top
        const bottom = isCovered ? covered.top : area.bottom
        const y = before(box.top, area.top) || after(box.bottom, bottom)
        if (x || y) this.map.panBy([x, y], { duration: 300 })
    }

    middle(): Position {
        const { clientWidth, clientHeight } = this.map.getContainer()
        const { top, bottom, left, right } = this.padding()
        const { lng, lat } = this.map.unproject([
            (left + clientWidth - right) / 2,
            (top + clientHeight - bottom) / 2
        ])
        return [lng, lat]
    }

    private padding() {
        const isWide = this.map.getContainer().clientWidth > WIDE_SCREEN
        return isWide
            ? { top: 24, bottom: 24, left: 340, right: 60 }
            : { top: 180, bottom: 100, left: 12, right: 12 }
    }
}
