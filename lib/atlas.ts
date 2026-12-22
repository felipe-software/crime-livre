import type { Area, Bounds, Catalog, City, Destination, Outline, PlaceFile } from "@lib/types"

import { crimesOf, listCrimes, type Crime, type CrimeMenu } from "@lib/crimeGroups"
import { loadCatalog, loadPlaces, loadStates } from "@lib/files"
import { boundsOf, isVisibleIn, overlaps } from "@lib/geo"
import { numberSources } from "@lib/sources"

export interface StateArea {
    state: string
    area: Area
    bounds: Bounds
}

export interface Atlas {
    catalog: Catalog
    states: string[]
    outlines: Outline[]
    stateAreas: StateArea[]
    places: PlaceFile
    menu: CrimeMenu
    crimes: Map<string, Crime>
    sourceNumbers: Map<string, number>
}

export async function loadAtlas(): Promise<Atlas> {
    const [catalog, outlines, places] = await Promise.all([
        loadCatalog(),
        loadStates(),
        loadPlaces()
    ])
    const menu = listCrimes(catalog)
    return {
        catalog,
        states: Object.keys(catalog),
        outlines,
        stateAreas: outlines.map(({ properties, geometry }) => ({
            state: properties.id,
            area: geometry,
            bounds: boundsOf(geometry)
        })),
        places,
        menu,
        crimes: new Map(crimesOf(menu).map((crime) => [crime.id, crime])),
        sourceNumbers: numberSources(catalog)
    }
}

export const listStateDestinations = ({ catalog, stateAreas, places }: Atlas): Destination[] =>
    stateAreas.map(({ state, bounds }) => ({
        id: state,
        state,
        name: catalog[state].name,
        bounds,
        population: places.states[state][0]
    }))

export const listCityDestinations = ({ places }: Atlas, cities: City[]): Destination[] =>
    cities.map((city) => ({ ...city, population: places.cities[city.id][0] }))

export const statesIn = ({ stateAreas }: Atlas, view: Bounds) =>
    stateAreas
        .filter(({ area, bounds }) => overlaps(view, bounds) && isVisibleIn(area, view))
        .map(({ state }) => state)
