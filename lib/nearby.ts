import type { LoadedState } from "@lib/closeup"
import type { Scene } from "@lib/scene"
import type { Target } from "@lib/target"
import type { Bounds, Card, CrimeRecord, Position } from "@lib/types"

import { loadBlock, loadPoints } from "@lib/files"
import { describeRate, formatRate, formatYears } from "@lib/format"
import { boundsAround, metersBetween, overlaps } from "@lib/geo"
import { describeCount, listRecords, PRECISION } from "@lib/records"

const WIDE_RADIUS = { meters: 500, label: "500 metros" }
const CLOSE_RADIUS = { meters: 200, label: "200 metros" }
const CLOSE_ZOOM = 14.5

export async function findRecords(
    { state, years }: LoadedState,
    area: Bounds,
    isListed: (record: CrimeRecord) => boolean
) {
    const file = await loadPoints(state)
    const nearby = file.blocks.flatMap((block, i) => (overlaps(area, block) ? [i] : []))
    const blocks = await Promise.all(nearby.map((i) => loadBlock(state, i)))
    return blocks.flatMap((block) =>
        block.year.flatMap((year, i): CrimeRecord[] =>
            years.has(year) && isListed([block, i]) ? [[block, i]] : []
        )
    )
}

const isNeighborhoodOnly = ([block, i]: CrimeRecord) =>
    block.precision[i] === PRECISION.neighborhood

const positionOf = ([block, i]: CrimeRecord): Position => [block.lon[i] / 1e5, block.lat[i] / 1e5]

function nameOf({ areas, state }: LoadedState, target?: Target) {
    const isArea = target?.layer === "neighborhoods" && target.state === state
    const area = isArea ? areas[target.index] : undefined
    return area ? `${area.name}, ${area.city}` : "Neste lugar"
}

interface Spot {
    position: Position
    zoom: number
    rate: number | undefined
    target?: Target
}

export async function createNearbyCard(
    { closeup, selection }: Scene,
    { position, zoom, rate, target }: Spot
): Promise<Card | undefined> {
    const { meters, label } = zoom < CLOSE_ZOOM ? WIDE_RADIUS : CLOSE_RADIUS
    const isNear = (record: CrimeRecord) =>
        !isNeighborhoodOnly(record) && metersBetween(position, positionOf(record)) <= meters
    const exact = [...closeup.loaded.values()].filter(({ hasExactPlaces }) => hasExactPlaces)
    const found = await Promise.all(
        exact.map(async (loaded) => ({
            loaded,
            records: await findRecords(loaded, boundsAround(position, meters), isNear)
        }))
    )
    const nearest = found.find(({ records }) => records.length > 0)
    if (!nearest) return
    const { loaded, records } = nearest
    const { dataset, years = [] } = selection.pointsOf(loaded.state) ?? {}
    const lastMonth = dataset?.years[years[years.length - 1]].lastMonth
    return {
        position,
        radius: meters,
        title: nameOf(loaded, target),
        headline: describeRate(rate),
        notes: [
            `${formatRate(records.length / loaded.duration)} por ano num raio de ${label}`,
            `${describeCount(records.length)}, ${formatYears(years, lastMonth)}`
        ],
        list: listRecords("", records)
    }
}
