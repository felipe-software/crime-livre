import type { Feature, MultiPolygon, Polygon } from "geojson"

export type Bounds = [west: number, south: number, east: number, north: number]
export type Position = [lon: number, lat: number]
export type Area = Polygon | MultiPolygon
export type Outline = Feature<Area, { id: string; name: string; state: string }>
export type Tally = Record<string, number>
export type TallyByYear = Record<string, Tally>
export type CoveredCities = Record<string, "all" | string[]>
export type AreaUnit = "city" | "precinct" | "region"
export type Level = "state" | "city" | "district" | "neighborhood" | "street"

export interface YearSummary {
    total: number
    lastMonth?: number
    isApproximate: boolean
    hasCityOnly: boolean
}

export interface Dataset {
    title: string
    kind: "areas" | "points"
    unit?: AreaUnit
    source: string
    url: string
    notice: string
    position: number
    file?: string
    isExtra: boolean
    isMain: boolean
    countsVictims: boolean
    onlyCity?: string
    bounds?: Bounds
    years: Record<string, YearSummary>
}

export type Catalog = Record<string, { name: string; datasets: Dataset[] }>

export interface City {
    id: string
    name: string
    state: string
    bounds: Bounds
}

export interface CityFile {
    cities: City[]
    robberies: TallyByYear
    deaths: TallyByYear
    coverage: CoveredCities
    merged: string[]
}

export interface AreaFile {
    outlines: Partial<Record<AreaUnit, Outline[]>>
    datasets: { merged: string[]; years: TallyByYear }[]
}

export type Place = [population: number, lon: number, lat: number]

export type CityPlace = [...Place, seatLon: number, seatLat: number]

export type AreaPlace = [lon: number, lat: number, population: number]

export interface PlaceFile {
    cities: Record<string, CityPlace>
    states: Record<string, Place>
    areas: Record<string, Record<string, AreaPlace>>
    citiesWithPoints: Record<string, Record<string, string[]>>
}

export interface Grid {
    lat: number[]
    lon: number[]
    year: number[]
    count: number[]
}

export type NeighborhoodCenter = [lat: number, lon: number, neighborhood: string, city: string]

export interface PointFile {
    blocks: Bounds[]
    cityBounds: Map<string, Bounds>
    grid: Grid
    centers: NeighborhoodCenter[]
}

export interface Neighborhood {
    id: string
    name: string
    city: string
    label: Position
    isApproximate: boolean
    bounds: Bounds
    from: number
    population: number
}

export interface NeighborhoodFile {
    areas: Neighborhood[]
    areaOfCenter: number[]
    years: TallyByYear
    hasExactPlaces: boolean
}

export type PlaceField = "city" | "neighborhood" | "street"
export type TextField = PlaceField | "time" | "type" | "venue"

export type Block = Record<"lat" | "lon" | "precision" | "date" | "year" | TextField, number[]> & {
    lists: Record<TextField, string[]>
}

export type CrimeRecord = [block: Block, index: number]

export interface RecordRow {
    when: string
    detail: string
}

export interface RecordList {
    title: string
    rows: RecordRow[]
    isCut: boolean
}

export interface Card {
    position: Position
    title: string
    headline: string
    notes: string[]
    list?: RecordList
    zoomTo?: Bounds
    radius?: number
}

export interface Tip {
    title: string
    text: string
}

export interface Coverage {
    states: number
    total: number
}

export interface Legend {
    title: string
    colors: readonly string[]
    ticks: string[]
    coverage: Coverage
    deeper?: string
    notices: string[]
}

export interface RankedPlace extends Destination {
    value: string
    color: string
}

export interface Ranking {
    title: string
    area: string
    note?: string
    places: RankedPlace[]
}

export interface SourceNote {
    number: number
    text: string
    url: string
}

export interface Destination {
    id: string
    name: string
    state: string
    bounds: Bounds
    population: number
}
