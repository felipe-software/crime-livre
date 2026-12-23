import type { Scene } from "@lib/scene"
import type { Destination, Level, Ranking } from "@lib/types"

import { listCityDestinations, listStateDestinations } from "@lib/atlas"
import { COLORS } from "@lib/config"
import { formatCount, formatRate } from "@lib/format"
import { boundsOf } from "@lib/geo"
import { bandOf } from "@lib/scale"

const LENGTH = 5
const FEWEST_IN_CITY = 20_000
const FEWEST_IN_NEIGHBORHOOD = 2000
const DF = "DF"

interface Candidate extends Destination {
    rate: number
}

interface Group {
    title: string
    area: string
    fewestResidents: number
    candidates: Candidate[]
}

function groupStates({ selection }: Scene): Group {
    const candidates = listStateDestinations(selection.atlas).map((state) => ({
        ...state,
        rate: selection.stateRate(state.id).value ?? 0
    }))
    return { title: "Top estados", area: "Brasil", fewestResidents: 0, candidates }
}

function groupCities({ selection, choropleth }: Scene, opened: string): Group {
    const { atlas } = selection
    const cities = choropleth.cities.filter(({ state }) => state === opened)
    const candidates = listCityDestinations(atlas, cities).map((city) => ({
        ...city,
        rate: choropleth.cityRates.get(city.id) ?? 0
    }))
    const area = atlas.catalog[opened].name
    return { title: "Top cidades", area, fewestResidents: FEWEST_IN_CITY, candidates }
}

function groupNeighborhoods({ closeup }: Scene, opened: string): Group {
    const visible = closeup.neighborhoodsInView()
    const cities = new Set(visible.map(({ city }) => city))
    const [firstCity] = cities
    const isOneCity = cities.size === 1
    const area = isOneCity ? firstCity : "na tela"
    const candidates = visible.map(({ name, city, rate = 0, ...place }) => ({
        ...place,
        name: isOneCity ? name : `${name}, ${city}`,
        state: opened,
        rate
    }))
    return { title: "Top bairros", area, fewestResidents: FEWEST_IN_NEIGHBORHOOD, candidates }
}

function groupRegions({ selection, districts }: Scene): Group {
    const { catalog, places } = selection.atlas
    const { outlines = [], rates = {} } = districts ?? {}
    const candidates = outlines.map(({ geometry, properties: { id, name } }) => {
        const [, , population] = places.areas[DF][id]
        return { id, name, state: DF, bounds: boundsOf(geometry), population, rate: rates[id] }
    })
    return {
        title: "Top regiões",
        area: catalog[DF].name,
        fewestResidents: FEWEST_IN_NEIGHBORHOOD,
        candidates
    }
}

function listCloserGroups(scene: Scene, level: Level, opened: string) {
    if (level === "neighborhood" || level === "street") return [groupNeighborhoods(scene, opened)]
    return level === "district" && opened === DF ? [groupRegions(scene)] : []
}

function listGroups(scene: Scene, level: Level, opened: string) {
    if (!opened) return [groupStates(scene)]
    const closer = listCloserGroups(scene, level, opened)
    return [...closer, groupCities(scene, opened), groupStates(scene)]
}

export function createRanking(scene: Scene, level: Level, opened: string): Ranking | undefined {
    const { breaks } = scene.selection
    const rankings = listGroups(scene, level, opened).map(
        ({ title, area, fewestResidents, candidates }) => ({
            title,
            area,
            note: fewestResidents
                ? `Só com mais de ${formatCount(fewestResidents / 1000)} mil habitantes`
                : undefined,
            places: candidates
                .filter(({ rate, population }) => rate > 0 && population >= fewestResidents)
                .sort((a, b) => b.rate - a.rate)
                .slice(0, LENGTH)
                .map(({ id, name, state, bounds, population, rate }) => ({
                    id,
                    name,
                    state,
                    bounds,
                    population,
                    value: formatRate(rate),
                    color: COLORS[bandOf(rate, breaks)]
                }))
        })
    )
    return rankings.find(({ places }) => places.length > 1)
}
