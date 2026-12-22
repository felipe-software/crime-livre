import type { Map as MapboxMap } from "mapbox-gl"

export const TAG = "more-detail"

const SCALE = 3
const WIDTH = 24
const HEIGHT = 20
const MARGIN = 1
const RADIUS = 6
const BORDER = "rgba(28,33,38,.4)"

const scaled = (...values: number[]) => values.map((value) => value * SCALE)

export function addTag(map: MapboxMap) {
    const canvas = document.createElement("canvas")
    canvas.width = WIDTH * SCALE
    canvas.height = HEIGHT * SCALE
    const context = canvas.getContext("2d")
    if (!context) return
    context.scale(SCALE, SCALE)
    context.beginPath()
    context.roundRect(MARGIN, MARGIN, WIDTH - 2 * MARGIN, HEIGHT - 2 * MARGIN, RADIUS)
    context.fillStyle = "#ffffff"
    context.fill()
    context.strokeStyle = BORDER
    context.stroke()
    const [left, right, top, bottom] = scaled(8, 16, 8, 12)
    const [startX, startY, endX, endY] = scaled(5, 2, 19, 18)
    map.addImage(TAG, context.getImageData(0, 0, canvas.width, canvas.height), {
        pixelRatio: SCALE,
        stretchX: [[left, right]],
        stretchY: [[top, bottom]],
        content: [startX, startY, endX, endY]
    })
}
