import type { Bounds, Level } from "@lib/types"

export const MAPBOX_TOKEN =
    "pk.eyJ1IjoiY2FzdG9yZmVsaXBlIiwiYSI6ImNtZzZ3ZDBrdTAwYWcya3BzZmJ6bDVzMWMifQ.U2FORyLBu2nfPLFqaSYHzQ"

export const BRAZIL: Bounds = [-74, -34, -34, 5.5]

export const ZOOM = {
    city: 5,
    neighborhood: 7,
    near: 9.5,
    street: 11.2,
    number: 15.2
} as const

export const RANKING_ID = "ranking"

export const CLOSE_LEVELS: Level[] = ["district", "neighborhood", "street"]

export const COLORS = [
    "#fdf0e7",
    "#fddcc8",
    "#fbc1a2",
    "#f6a07c",
    "#ec7b5b",
    "#d95445",
    "#b93338",
    "#942033",
    "#6c122a"
] as const
export const NO_DATA_COLOR = "#d5d9dd"

export const FIRST_RECENT_YEAR = 2019
