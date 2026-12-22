export const FEWEST_RESIDENTS = 1000

const PER = 1e5

export const rateOf = (perYear: number | undefined, population: number) =>
    perYear === undefined ? undefined : (perYear / Math.max(population, FEWEST_RESIDENTS)) * PER
