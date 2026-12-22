import type { LoadedState } from "@lib/closeup"
import type { PointFile, Position } from "@lib/types"
import type { Feature } from "geojson"

import { cellOf } from "@lib/cells"
import { formatRate } from "@lib/format"
import { createPoint } from "@lib/geo"

export const createNeighborhoodLabels = ({ areas, rates, perYear }: LoadedState): Feature[] =>
    areas.map(({ name, label, from }, index) => {
        const rate = rates[index]
        const value = rate === undefined ? "" : formatRate(rate)
        return createPoint(label, {
            name,
            value,
            count: perYear[index] ?? 0,
            from
        })
    })

interface PlaceSource {
    loaded: LoadedState
    file: PointFile
}

export function createPlaceFeatures(
    { loaded: { state, years }, file: { grid } }: PlaceSource,
    isVisible: (position: Position) => boolean
): Feature[] {
    const places = new Map<string, { position: Position; count: number }>()
    for (let i = 0; i < grid.lat.length; i++) {
        const position: Position = [grid.lon[i] / 1e5, grid.lat[i] / 1e5]
        if (!years.has(grid.year[i]) || !isVisible(position)) continue
        const cell = cellOf(grid.lat[i], grid.lon[i])
        const place = places.get(cell)
        if (place) place.count += grid.count[i]
        else places.set(cell, { position, count: grid.count[i] })
    }
    return [...places].map(([cell, { position, count }]) =>
        createPoint(position, { state, count, place: cell })
    )
}
