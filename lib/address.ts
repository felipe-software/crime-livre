import type { Destination } from "@lib/types"

import { DEFAULT_CRIME } from "@lib/crimeGroups"
import { stripAccents } from "@lib/format"

export interface Address {
    crime: string
    year: string
    state: string
    city: string
}

export function readAddress(): Address {
    const query = new URLSearchParams(location.search)
    return {
        crime: query.get("crime") ?? DEFAULT_CRIME.id,
        year: query.get("ano") ?? "",
        state: (query.get("uf") ?? "").toUpperCase(),
        city: query.get("cidade") ?? ""
    }
}

export function writeAddress(crime: string, year: string) {
    const query = new URLSearchParams()
    if (crime !== DEFAULT_CRIME.id) query.set("crime", crime)
    if (year) query.set("ano", year)
    const search = query.size ? `?${query}` : ""
    history.replaceState(null, "", `${location.pathname}${search}${location.hash}`)
}

export function findDestination(destinations: Destination[], { state, city }: Address) {
    const inState = destinations.filter((destination) => destination.state === state)
    if (!city) return inState.find(({ id }) => id === state)
    const name = stripAccents(city)
    return inState.find(
        (destination) => destination.id !== state && stripAccents(destination.name) === name
    )
}
