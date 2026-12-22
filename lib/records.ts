import type { CrimeRecord, PlaceField, RecordList } from "@lib/types"

import { formatCount, titleCase } from "@lib/format"

export const PRECISION = { street: 2, neighborhood: 3 } as const

const MAX_ROWS = 100
const MAX_READ = 400

const timeOf = ([block, i]: CrimeRecord) => block.lists.time[block.time[i]] ?? ""

function formatDate([block, i]: CrimeRecord) {
    const date = String(block.date[i])
    if (date === "0") return ""
    const [year, month, day] = [date.slice(0, 4), date.slice(4, 6), date.slice(6)]
    return day === "00" ? `${month}/${year}` : `${day}/${month}/${year}`
}

function formatWhen(record: CrimeRecord) {
    const [block, i] = record
    const date = formatDate(record)
    const time = timeOf(record)
    if (!date) return `${block.year[i]}, ${time || "dia não informado"}`
    if (!time) return date
    return /\d/.test(time) ? `${date} às ${time}` : `${date}, ${time.toLowerCase()}`
}

const placeNames = ([block, i]: CrimeRecord, fields: PlaceField[]) =>
    fields
        .map((field) => block.lists[field][block[field][i]])
        .filter(Boolean)
        .map(titleCase)
        .join(", ")

function formatDetail(record: CrimeRecord) {
    const [block, i] = record
    const isNeighborhood = block.precision[i] === PRECISION.neighborhood
    const place = placeNames(record, isNeighborhood ? ["street"] : ["street", "neighborhood"])
    return [block.lists.type[block.type[i]], block.lists.venue[block.venue[i]], place]
        .filter(Boolean)
        .join(" · ")
}

const sortKeyOf = ([block, i]: CrimeRecord) => block.date[i] || block.year[i] * 1e4

const byNewest = (a: CrimeRecord, b: CrimeRecord) =>
    sortKeyOf(b) - sortKeyOf(a) || timeOf(b).localeCompare(timeOf(a))

export function listRecords(title: string, records: CrimeRecord[]): RecordList {
    const rows = records
        .toSorted(byNewest)
        .slice(0, MAX_READ)
        .map((record) => ({ when: formatWhen(record), detail: formatDetail(record) }))
    const groups = Map.groupBy(rows, ({ when, detail }) => `${when}|${detail}`)
    const merged = [...groups.values()].map(([{ when, detail }, ...repeated]) => ({
        when: repeated.length ? `${when} (${formatCount(repeated.length + 1)} registros)` : when,
        detail
    }))
    return {
        title,
        rows: merged.slice(0, MAX_ROWS),
        isCut: merged.length > MAX_ROWS || records.length > MAX_READ
    }
}

function commonestName(records: CrimeRecord[], field: PlaceField) {
    const groups = Map.groupBy(records, (record) => placeNames(record, [field]))
    groups.delete("")
    const [commonest] = [...groups].toSorted(([, a], [, b]) => b.length - a.length)
    return commonest?.[0]
}

export const nameOfPlace = (records: CrimeRecord[]) =>
    commonestName(records, "street") ?? commonestName(records, "neighborhood") ?? "Neste lugar"

export const describeCount = (count: number) =>
    count === 1 ? "1 registro" : `${formatCount(count)} registros`
