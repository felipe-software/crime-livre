import type { Area, Bounds, Position } from "@lib/types"
import type { Feature, Point } from "geojson"

const METERS_PER_DEGREE = 111320
const CIRCLE_SIDES = 64
const SMALLEST_ISLAND = 2e-5

type Properties = Record<string, string | number | boolean>

export const collect = (features: Feature[]) => ({ type: "FeatureCollection" as const, features })

export const createPoint = (coordinates: Position, properties: Properties): Feature<Point> => ({
    type: "Feature",
    properties,
    geometry: { type: "Point", coordinates }
})

const polygonsOf = (area: Area) => (area.type === "Polygon" ? [area.coordinates] : area.coordinates)

const areaOf = (area: Area) =>
    polygonsOf(area).reduce((total, [ring]) => {
        const doubled = ring.reduce((sum, [x, y], i) => {
            const [nextX, nextY] = ring[(i + 1) % ring.length]
            return sum + x * nextY - nextX * y
        }, 0)
        return total + Math.abs(doubled) / 2
    }, 0)

export function withoutIslets(area: Area): Area {
    if (area.type === "Polygon") return area
    const sizeOf = (coordinates: number[][][]) => areaOf({ type: "Polygon", coordinates })
    const largest = Math.max(...area.coordinates.map(sizeOf))
    const limit = Math.min(largest, SMALLEST_ISLAND)
    return { ...area, coordinates: area.coordinates.filter((part) => sizeOf(part) >= limit) }
}

export function boundsOf(area: Area): Bounds {
    const bounds: Bounds = [Infinity, Infinity, -Infinity, -Infinity]
    for (const [x, y] of polygonsOf(area).flatMap(([ring]) => ring)) {
        bounds[0] = Math.min(bounds[0], x)
        bounds[1] = Math.min(bounds[1], y)
        bounds[2] = Math.max(bounds[2], x)
        bounds[3] = Math.max(bounds[3], y)
    }
    return bounds
}

export const fromIntegers = ([west, south, east, north]: Bounds): Bounds => [
    west / 1e5,
    south / 1e5,
    east / 1e5,
    north / 1e5
]

export function overlaps([west, south, east, north]: Bounds, other: Bounds) {
    const sharesColumns = west < other[2] && east > other[0]
    return sharesColumns && south < other[3] && north > other[1]
}

export const snap = ([west, south, east, north]: Bounds, step: number, margin: number): Bounds => [
    Math.floor((west - margin) / step) * step,
    Math.floor((south - margin) / step) * step,
    Math.ceil((east + margin) / step) * step,
    Math.ceil((north + margin) / step) * step
]

export const metersBetween = (a: Position, b: Position) =>
    Math.hypot((a[0] - b[0]) * Math.cos((a[1] * Math.PI) / 180), a[1] - b[1]) * METERS_PER_DEGREE

export function boundsAround([lon, lat]: Position, meters: number): Bounds {
    const height = meters / METERS_PER_DEGREE
    const width = height / Math.cos((lat * Math.PI) / 180)
    return [lon - width, lat - height, lon + width, lat + height]
}

export function circleAround(center: Position, meters: number): Position[] {
    const [west, south, east, north] = boundsAround(center, meters)
    return Array.from({ length: CIRCLE_SIDES + 1 }, (_, i) => {
        const angle = (i / CIRCLE_SIDES) * 2 * Math.PI
        return [
            center[0] + ((east - west) / 2) * Math.cos(angle),
            center[1] + ((north - south) / 2) * Math.sin(angle)
        ]
    })
}

export function contains([west, south, east, north]: Bounds, [lon, lat]: Position) {
    const isInColumns = lon >= west && lon < east
    return isInColumns && lat >= south && lat < north
}

function isInsideRing([x, y]: Position, ring: number[][]) {
    let isInside = false
    let previous = ring[ring.length - 1]
    for (const current of ring) {
        const [ax, ay] = current
        const [bx, by] = previous
        const crossesRow = ay > y !== by > y
        if (crossesRow && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) isInside = !isInside
        previous = current
    }
    return isInside
}

export function isVisibleIn(area: Area, view: Bounds) {
    const [west, south, east, north] = view
    const samples: Position[] = [
        [west, south],
        [west, north],
        [east, south],
        [east, north],
        [(west + east) / 2, (south + north) / 2]
    ]
    return polygonsOf(area).some(([ring, ...holes]) => {
        if (ring.some(([x, y]) => contains(view, [x, y]))) return true
        return samples.some(
            (point) => isInsideRing(point, ring) && !holes.some((hole) => isInsideRing(point, hole))
        )
    })
}
