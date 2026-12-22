import type { Neighborhood } from "@lib/types"

const CITY_CODE_LENGTH = 7

export const cityOf = ({ id }: Pick<Neighborhood, "id">) => id.slice(0, CITY_CODE_LENGTH)
