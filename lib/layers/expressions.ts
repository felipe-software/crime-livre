import type { ExpressionSpecification } from "mapbox-gl"

import { COLORS, NO_DATA_COLOR } from "@lib/config"

export const INK = "#1c2126"

export const stateFlag = (name: string): ExpressionSpecification => [
    "boolean",
    ["feature-state", name],
    false
]

export const byZoom = (
    ...stops: (number | string | ExpressionSpecification)[]
): ExpressionSpecification => ["interpolate", ["linear"], ["zoom"], ...stops]

const colorOfBand = (band: ExpressionSpecification): ExpressionSpecification => [
    "match",
    band,
    ...COLORS.flatMap((color, i) => [i, color]),
    NO_DATA_COLOR
]

export const stateBandColor = colorOfBand(["number", ["feature-state", "band"], -1])

export const colorOfStates = (bands: Map<string, number>): ExpressionSpecification => [
    "match",
    ["get", "state"],
    ...[...bands].flatMap(([state, band]) => [state, COLORS[band] ?? NO_DATA_COLOR]),
    NO_DATA_COLOR
]

export const colorOfRate = (
    rate: ExpressionSpecification,
    breaks: number[]
): ExpressionSpecification => [
    "step",
    rate,
    COLORS[0],
    ...breaks.flatMap((limit, i) => [limit, COLORS[i + 1]])
]

export const heightOf = (rise: ExpressionSpecification): ExpressionSpecification => [
    "interpolate",
    ["exponential", 0.5],
    ["zoom"],
    9,
    ["*", rise, 9000],
    17,
    ["*", rise, 45]
]
