import { MAPBOX_TOKEN } from "@lib/config"

const PREVIEW_VIEW = "-46.31,-23.985,11.4"
const PREVIEW_SIZE = "88x56@2x"

interface Tone {
    layer: string
    property: "background-color" | "fill-color" | "fill-opacity" | "line-color"
    value: string | number
}

export interface Basemap {
    id: string
    name: string
    style: string
    isDark: boolean
    isPhoto: boolean
    hasRelief: boolean
    tones: Tone[]
}

const createBasemap = (
    id: string,
    name: string,
    look: Partial<Pick<Basemap, "isDark" | "isPhoto" | "hasRelief" | "tones">> = {}
): Basemap => ({
    id,
    name,
    style: `mapbox/${id}`,
    isDark: false,
    isPhoto: false,
    hasRelief: false,
    tones: [],
    ...look
})

const STREET_TONES: Tone[] = [
    { layer: "landcover", property: "fill-opacity", value: 0.18 },
    { layer: "water", property: "fill-color", value: "#a9d8f0" },
    { layer: "water-depth", property: "fill-opacity", value: 0.3 }
]
const LIGHT_TONES: Tone[] = [
    { layer: "land", property: "background-color", value: "#e9ebed" },
    { layer: "water", property: "fill-color", value: "#b9d3e3" },
    { layer: "waterway", property: "line-color", value: "#b9d3e3" }
]

export const BASEMAPS = [
    createBasemap("streets-v12", "Ruas", { tones: STREET_TONES }),
    createBasemap("light-v11", "Claro", { tones: LIGHT_TONES }),
    createBasemap("outdoors-v12", "Relevo", { hasRelief: true }),
    createBasemap("dark-v11", "Escuro", { isDark: true }),
    createBasemap("satellite-streets-v12", "Satélite", { isDark: true, isPhoto: true })
]

export const DEFAULT_BASEMAP = BASEMAPS[0]

export const previewOf = ({ style }: Basemap) =>
    `https://api.mapbox.com/styles/v1/${style}/static/${PREVIEW_VIEW}/${PREVIEW_SIZE}?attribution=false&logo=false&access_token=${MAPBOX_TOKEN}`
