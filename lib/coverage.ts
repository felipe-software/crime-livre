import type { Atlas } from "@lib/atlas"
import type { Crime, CrimeMenu } from "@lib/crimeGroups"

import { Selection } from "@lib/selection"
import { loadNationalSeries } from "@lib/series"

async function countStatesOf(atlas: Atlas, crime: Crime): Promise<Crime> {
    const national = await loadNationalSeries(atlas.catalog, crime, "")
    const { states } = new Selection({ atlas, crime, year: "", national }).coverage()
    return { ...crime, states }
}

function sortByStates(crimes: Crime[], group: string) {
    const rank = ({ name, states = 0 }: Crime) =>
        name === group ? Number.MAX_SAFE_INTEGER : states
    return crimes.toSorted((a, b) => Math.sign(rank(b) - rank(a)))
}

export async function countStates(atlas: Atlas): Promise<CrimeMenu> {
    const count = (crimes: Crime[]) =>
        Promise.all(crimes.map((crime) => countStatesOf(atlas, crime)))
    const { everywhere, groups } = atlas.menu
    return {
        everywhere: await count(everywhere),
        groups: await Promise.all(
            groups.map(async ({ name, crimes }) => ({
                name,
                crimes: sortByStates(await count(crimes), name)
            }))
        )
    }
}
