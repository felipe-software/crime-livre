import type { MapView } from "@lib/mapView"
import type { Selection } from "@lib/selection"
import type { Dataset, Outline, Tally } from "@lib/types"
import type { Feature } from "geojson"

import { loadAreas } from "@lib/files"
import { formatRate } from "@lib/format"
import { createPoint, withoutIslets } from "@lib/geo"
import { rateOf } from "@lib/rates"
import { bandOf, riseOf } from "@lib/scale"
import { sum } from "@lib/series"
import { loadAreaTotals } from "@lib/tallies"

export interface Districts {
    state: string
    datasets: Dataset[]
    years: string[]
    perYear: Tally
    rates: Tally
    outlines: Outline[]
}

const preparePrecinct = (outline: Outline): Outline => ({
    ...outline,
    geometry: withoutIslets(outline.geometry),
    properties: { ...outline.properties, name: `${outline.properties.id}ª DP` }
})

export async function loadDistricts(
    selection: Selection,
    state: string
): Promise<Districts | undefined> {
    const chosen = selection.districtsOf(state)
    if (!chosen) return
    const { datasets, years } = chosen
    const [totals, { outlines }] = await Promise.all([
        loadAreaTotals(state, datasets, years),
        loadAreas(state)
    ])
    const monthsIn = (year: string) =>
        Math.max(...datasets.map((dataset) => dataset.years[year]?.lastMonth ?? 0))
    const duration = sum(years.map((year) => monthsIn(year) / 12))
    const perYear = Object.fromEntries(
        Object.entries(totals).map(([id, count]) => [id, count / duration])
    )
    const places = selection.atlas.places.areas[state]
    const rates = Object.fromEntries(
        Object.entries(perYear).flatMap(([id, count]) => {
            const rate = id in places ? rateOf(count, places[id][2]) : undefined
            return rate === undefined ? [] : [[id, rate]]
        })
    )
    const hasPrecincts = state === "RJ"
    return {
        state,
        datasets,
        years,
        perYear,
        rates,
        outlines: hasPrecincts
            ? (outlines.precinct ?? []).map(preparePrecinct)
            : (outlines.region ?? [])
    }
}

const createDistrict = ({ properties, ...outline }: Outline, state: string): Feature => {
    const number = Number(properties.id)
    const id = Number.isNaN(number) ? properties.id : number
    return { ...outline, properties: { ...properties, state, id } }
}

export function paintDistricts(view: MapView, { atlas, breaks }: Selection, districts: Districts) {
    const { state, rates, outlines } = districts
    const valueOf = (id: string) => (id in rates ? rates[id] : undefined)
    view.setFeatures(
        "districts",
        outlines.map((outline) => createDistrict(outline, state))
    )
    for (const { properties } of outlines) {
        const value = valueOf(properties.id)
        view.setState("districts", properties.id, {
            band: bandOf(value, breaks),
            rise: riseOf(value, breaks)
        })
    }
    const labels = outlines.map(({ properties: { id, name } }) => {
        const [lon, lat] = atlas.places.areas[state][id]
        const value = valueOf(id)
        const text = value === undefined ? "" : formatRate(value)
        return createPoint([lon, lat], { name, value: text, rank: value ?? 0 })
    })
    view.setFeatures("district-names", labels)
}
