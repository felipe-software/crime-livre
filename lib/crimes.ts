import type { Crime } from "@lib/crimeGroups"
import type { Catalog, Dataset } from "@lib/types"

import { isHistoricalRobbery } from "@lib/crimeGroups"

const ROBBERY = "roubo"
export const DEADLY_ROBBERY = "roubo-seguido-de-morte"
const VEHICLE_ROBBERY = "roubo-de-veiculo"

export const isDeadlyRobbery = ({ title }: Dataset) => title.startsWith("Roubo seguido")

function findRobberyDataset(datasets: Dataset[]) {
    const candidates = datasets.filter((dataset) => !dataset.isExtra && !isDeadlyRobbery(dataset))
    const isStatewide = ({ unit, onlyCity }: Dataset) => unit !== "precinct" && !onlyCity
    return datasets.find((dataset) => dataset.isMain) ?? candidates.find(isStatewide)
}

export function datasetsOf(catalog: Catalog, crime: Crime, state: string): Dataset[] {
    const { datasets } = catalog[state]
    if (crime.id === ROBBERY) {
        const main = findRobberyDataset(datasets)
        const historical = datasets.filter(isHistoricalRobbery)
        return main ? [main, ...historical] : historical
    }
    if (crime.id === DEADLY_ROBBERY) {
        const areas = datasets.filter(({ isExtra, kind }) => !isExtra && kind === "areas")
        return areas.filter(isDeadlyRobbery)
    }
    return datasets.filter(({ isExtra, title }) => isExtra && crime.titles.includes(title))
}

const STATES_WITH_VEHICLE_POINTS = ["BA", "MS"]

function crimeIdsWithPoints(dataset: Dataset, state: string) {
    if (isDeadlyRobbery(dataset)) return [DEADLY_ROBBERY]
    const isVehicleOnly = STATES_WITH_VEHICLE_POINTS.includes(state)
    const vehicle = isVehicleOnly ? [VEHICLE_ROBBERY] : []
    return state === "BA" ? vehicle : [ROBBERY, ...vehicle]
}

export function pointDatasetOf(catalog: Catalog, crime: Crime, state: string) {
    const dataset = catalog[state].datasets.find(({ kind }) => kind === "points")
    return dataset && crimeIdsWithPoints(dataset, state).includes(crime.id) ? dataset : undefined
}

export function districtDatasetsOf(catalog: Catalog, crime: Crime, state: string): Dataset[] {
    if (state === "DF")
        return datasetsOf(catalog, crime, state).filter(({ unit }) => unit === "region")
    const hasPrecincts = state === "RJ" && crime.id === ROBBERY
    return hasPrecincts ? catalog.RJ.datasets.filter(({ unit }) => unit === "precinct") : []
}

const PARTIAL_ROBBERY = new Map([
    ["MS", "só veículo"],
    ["PB", "só 7 cidades"],
    ["PI", "só Teresina"],
    ["RR", "só celular e veículo"],
    ["SE", "só 2014 e 2015"]
])

export const partialCoverageOf = (crime: Crime, state: string) =>
    crime.id === ROBBERY ? PARTIAL_ROBBERY.get(state) : undefined
