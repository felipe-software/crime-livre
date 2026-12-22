import type {
    Area,
    AreaPlace,
    Bounds,
    CityPlace,
    NeighborhoodCenter,
    Place,
    Position,
    Tally,
    TallyByYear
} from "@lib/types"
import type { Feature } from "geojson"

export type RawOutline = Feature<Area, { id: string; nome: string; uf?: string }>
export type RawUnit = "municipios" | "cisp" | "ra"

export interface RawYear {
    total: number
    meses: [number, number] | null
    rua?: number
    bairro?: number
    cidade?: number
}

export interface RawDataset {
    titulo: string
    tipo: "areas" | "pontos"
    contornos?: RawUnit
    fonte: string
    url: string
    aviso: string
    posicao: number
    arquivo?: string
    outro?: boolean
    principal?: boolean
    vitimas?: boolean
    so_cidade?: string
    caixa?: Bounds
    anos: Record<string, RawYear>
}

export type RawCatalog = Record<string, { nome: string; camadas: RawDataset[] }>

export interface RawStateFile {
    contornos: RawOutline[]
}

export interface RawCityFile {
    cidades: Record<string, [name: string, state: string, ...Bounds]>
    roubos: TallyByYear
    mortes: TallyByYear
    cobertura: Record<string, "tudo" | string[]>
    juntas: string[]
}

export interface RawNationalFile {
    estados: Record<string, TallyByYear>
}

export interface RawAreaFile {
    contornos?: Partial<Record<RawUnit, RawOutline[]>>
    camadas: { juntas: string[]; anos: Record<string, Tally> }[]
}

export interface RawPlaceFile {
    cidades: Record<string, CityPlace>
    estados: Record<string, Place>
    areas: Record<string, Record<string, AreaPlace>>
    perto: Record<string, Record<string, string[]>>
}

export interface RawPointFile {
    blocos: Bounds[]
    cidades: Record<string, { caixa: Bounds | null }>
    grade: { lat: number[]; lon: number[]; ano: number[]; n: number[] }
    centros: NeighborhoodCenter[]
}

export interface RawNeighborhoodFile {
    bairros: {
        id: string
        nome: string
        cidade: string
        rotulo: Position
        moradores: number
        aproximado?: 1
        caixa: Bounds
        desde: number
    }[]
    centros: number[]
    anos: TallyByYear
    exato: boolean
}

type RawTextField = "municipio" | "bairro" | "rua" | "hora" | "tipo" | "local"

export type RawBlock = Record<
    "lat" | "lon" | "precisao" | "data" | "ano" | RawTextField,
    number[]
> & {
    listas: Record<RawTextField, string[]>
}
