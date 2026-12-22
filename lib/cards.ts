import type { LoadedState } from "@lib/closeup"
import type { Scene } from "@lib/scene"
import type { Series } from "@lib/series"
import type { Target } from "@lib/target"
import type { Bounds, Card, CrimeRecord, Dataset, Position } from "@lib/types"

import { CELL_REACH_METERS, cellOf, centerOfCell } from "@lib/cells"
import { isDeadlyRobbery } from "@lib/crimes"
import { loadCityOnlyRecords, loadPoints } from "@lib/files"
import { describeRate, formatCount, formatRate, formatYears, lowerFirst } from "@lib/format"
import { boundsAround } from "@lib/geo"
import { findRecords } from "@lib/nearby"
import { FEWEST_RESIDENTS } from "@lib/rates"
import { describeCount, listRecords, nameOfPlace, PRECISION } from "@lib/records"
import { sumYears } from "@lib/series"
import { useOf } from "@lib/sources"

const EDGE = 0.0001

interface Summary {
    title: string
    text: string
}

function describeTotal(datasets: Dataset[], count: number) {
    const countsVictims = datasets.some(
        (dataset) => dataset.countsVictims || isDeadlyRobbery(dataset)
    )
    const [singular, plural] = countsVictims ? ["vítima", "vítimas"] : ["registro", "registros"]
    return `${formatCount(count)} ${count === 1 ? singular : plural}`
}

function summarizeState({ selection }: Scene, state: string): Summary {
    const { value, partial } = selection.stateRate(state)
    return {
        title: selection.atlas.catalog[state].name,
        text: partial ? `A fonte tem ${partial}` : describeRate(value)
    }
}

export function summarize(scene: Scene, target: Target): Summary {
    switch (target.layer) {
        case "places":
            return { title: "", text: "" }
        case "neighborhoods":
            return {
                title: target.name,
                text: describeRate(scene.closeup.loaded.get(target.state)?.rates[target.index])
            }
        case "districts":
            return { title: target.name, text: describeRate(scene.districts?.rates[target.id]) }
        case "cities":
            return {
                title: `${target.name}, ${target.state}`,
                text: describeRate(scene.choropleth.cityRates.get(target.id))
            }
        default:
            return summarizeState(scene, target.id)
    }
}

function noteSeries({ selection }: Scene, { datasets, years, lastMonth }: Series, count: number) {
    const notices = datasets
        .map(({ notice }) => notice)
        .filter((notice) => notice && notice !== "Número de vítimas.")
    const titles = datasets
        .map((dataset) => lowerFirst(useOf(dataset, selection.crime, years).title))
        .filter((title) => title && !notices.some((notice) => notice.includes(title)))
    const period = `${describeTotal(datasets, count)}, ${formatYears(years, lastMonth)}`
    return [period, ...new Set([...titles.map((title) => `A fonte dá ${title}.`), ...notices])]
}

export async function findCityCore(
    { selection }: Scene,
    state: string,
    city: string
): Promise<Bounds | undefined> {
    const points = selection.pointsOf(state)
    if (!points || (points.dataset.onlyCity ?? city) !== city) return
    return (await loadPoints(state)).cityBounds.get(city)
}

async function listUnplacedRecords({ selection }: Scene, { state, name }: Target) {
    const points = selection.pointsOf(state)
    if (!points?.years.some((year) => points.dataset.years[year].hasCityOnly)) return
    const block = await loadCityOnlyRecords(state)
    const years = selection.pointYearsOf(state)
    const isHere = (i: number) => block.lists.city[block.city[i]] === name
    const records = block.year.flatMap((year, i): CrimeRecord[] =>
        years.has(year) && isHere(i) ? [[block, i]] : []
    )
    return records.length
        ? listRecords(`Sem bairro nem rua (${formatCount(records.length)})`, records)
        : undefined
}

async function detailCity(scene: Scene, target: Target, isFar: boolean) {
    const { id, state } = target
    const { cityRates, tallies, cities } = scene.choropleth
    const series = scene.selection.series.get(state)
    const count = series ? sumYears(tallies?.counts[id], series.years) : 0
    const notes =
        series && cityRates.has(id)
            ? noteSeries(scene, series, count)
            : ["A fonte não separa esta cidade."]
    const list = await listUnplacedRecords(scene, target)
    if (!isFar) return { notes, list }
    const city = cities.find((other) => other.id === id)
    const zoomTo = (await findCityCore(scene, state, id)) ?? city?.bounds
    return { notes, list, zoomTo }
}

function noteNeighborhood({ areas, perYear, duration }: LoadedState, index: number) {
    const { population, isApproximate } = areas[index]
    const count = perYear[index]
    const notes = [
        count === undefined
            ? "A fonte não tem registro neste bairro."
            : `${formatRate(count)} por ano, ${describeCount(Math.round(count * duration))}`,
        `${formatCount(population)} moradores no Censo 2022`
    ]
    if (population < FEWEST_RESIDENTS) notes.push("Tem pouca gente morando: a conta usa mil.")
    if (isApproximate) notes.push("Contorno aproximado, o IBGE não tem o deste bairro.")
    return notes
}

async function detailNeighborhood({ closeup, selection }: Scene, { state, index }: Target) {
    const loaded = closeup.loaded.get(state)
    if (!loaded) return { notes: [] }
    const { name, city, bounds } = loaded.areas[index]
    const title = `${name}, ${city}`
    const notice = selection.pointsOf(state)?.dataset.notice
    const notes = [...noteNeighborhood(loaded, index), ...(notice ? [notice] : [])]
    if (loaded.hasExactPlaces) return { title, notes, zoomTo: bounds }
    const file = await loadPoints(state)
    const centers = file.centers.filter((_, i) => loaded.areaOfCenter[i] === index)
    const places = new Set(centers.map(([lat, lon]) => `${lat},${lon}`))
    const lats = centers.map(([lat]) => lat / 1e5)
    const lons = centers.map(([, lon]) => lon / 1e5)
    const area: Bounds = [
        Math.min(...lons) - EDGE,
        Math.min(...lats) - EDGE,
        Math.max(...lons) + EDGE,
        Math.max(...lats) + EDGE
    ]
    const isHere = ([block, i]: CrimeRecord) => places.has(`${block.lat[i]},${block.lon[i]}`)
    const records = centers.length ? await findRecords(loaded, area, isHere) : []
    return { title, notes, list: records.length ? listRecords("", records) : undefined }
}

async function detailPlace({ closeup }: Scene, { state, place }: Target) {
    const loaded = closeup.loaded.get(state)
    if (!loaded) return { notes: [] }
    const isHere = ([block, i]: CrimeRecord) =>
        cellOf(block.lat[i], block.lon[i]) === place &&
        block.precision[i] !== PRECISION.neighborhood
    const area = boundsAround(centerOfCell(place), CELL_REACH_METERS)
    const records = await findRecords(loaded, area, isHere)
    const isStreetOnly = records.every(([block, i]) => block.precision[i] === PRECISION.street)
    return {
        title: nameOfPlace(records),
        headline: describeCount(records.length),
        notes: isStreetOnly ? ["Posição aproximada: a fonte só dá a rua."] : [],
        list: listRecords("", records)
    }
}

function detailDistrict({ districts, selection }: Scene, { id }: Target) {
    if (!districts) return { notes: [] }
    const { state, datasets, years, perYear } = districts
    const [, , population] = selection.atlas.places.areas[state][id]
    const notices = datasets.flatMap(({ notice }) => notice ?? [])
    return {
        notes: [
            `${formatRate(perYear[id] ?? 0)} por ano, ${formatYears(years)}`,
            `${formatCount(population)} moradores no Censo 2022`,
            ...new Set(notices)
        ]
    }
}

function detailState(scene: Scene, state: string) {
    const { series } = scene.selection.stateRate(state)
    return {
        notes: series
            ? noteSeries(scene, series, series.total)
            : ["Nenhuma fonte pública com este dado por cidade."]
    }
}

function loadDetail(scene: Scene, target: Target, isFar: boolean) {
    switch (target.layer) {
        case "places":
            return detailPlace(scene, target)
        case "neighborhoods":
            return detailNeighborhood(scene, target)
        case "districts":
            return detailDistrict(scene, target)
        case "cities":
            return detailCity(scene, target, isFar)
        default:
            return detailState(scene, target.id)
    }
}

interface CardRequest {
    target: Target
    position: Position
    isFar: boolean
}

export async function createCard(
    scene: Scene,
    { target, position, isFar }: CardRequest
): Promise<Card> {
    const { title, text } = summarize(scene, target)
    return { position, title, headline: text, ...(await loadDetail(scene, target, isFar)) }
}
