import type { Position } from "@lib/types"

const CELL_STEP = 100
const CELLS_PER_DEGREE = 1000

export const CELL_REACH_METERS = 80

function roundToEven(value: number) {
    const rounded = Math.round(value)
    const isTie = Math.abs(value % 1) === 0.5
    return isTie && rounded % 2 !== 0 ? rounded - 1 : rounded
}

export const cellOf = (lat: number, lon: number) =>
    `${roundToEven(lat / CELL_STEP)},${roundToEven(lon / CELL_STEP)}`

export function centerOfCell(cell: string): Position {
    const [lat, lon] = cell.split(",").map(Number)
    return [lon / CELLS_PER_DEGREE, lat / CELLS_PER_DEGREE]
}
