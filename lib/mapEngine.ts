import type { Basemap } from "@lib/basemaps"
import type {
    Bounds,
    Card,
    City,
    Destination,
    Legend,
    Level,
    Ranking,
    SourceNote,
    Tip
} from "@lib/types"

import { listCityDestinations, listStateDestinations, loadAtlas, type Atlas } from "@lib/atlas"
import { attempt } from "@lib/attempt"
import { findCityCore } from "@lib/cards"
import { CLOSE_LEVELS } from "@lib/config"
import { countStates } from "@lib/coverage"
import { DEFAULT_CRIME, type CrimeMenu } from "@lib/crimeGroups"
import { loadCities } from "@lib/files"
import { MapView } from "@lib/mapView"
import { MapPointer } from "@lib/pointer"
import { createRanking } from "@lib/ranking"
import { Scene } from "@lib/scene"
import { select } from "@lib/selection"
import { loadCityTallies } from "@lib/tallies"

export interface Screen {
    legend: Legend
    sources: SourceNote[]
    ranking?: Ranking
    canTilt: boolean
}

export interface Listeners {
    onReady: (menu: CrimeMenu, destinations: Destination[]) => void
    onYears: (years: string[]) => void
    onScreen: (screen: Screen) => void
    onCard: (card: Card | null) => void
    onTip: (tip: Tip | null) => void
    onMove: (x: number, y: number) => void
    onLoading: (isLoading: boolean) => void
    onError: () => void
}

export class MapEngine {
    readonly view: MapView
    private readonly pointer: MapPointer
    private atlas?: Atlas
    private cities: City[] = []
    private scene?: Scene
    private request = 0
    private level: Level = "state"
    private lastView = ""
    private lastScreen = ""
    private isRemoved = false

    constructor(
        container: HTMLElement,
        private readonly listeners: Listeners,
        startsAtBrazil: boolean
    ) {
        this.view = new MapView(container, startsAtBrazil)
        const { map } = this.view
        this.pointer = new MapPointer(
            this.view,
            () => this.scene && { scene: this.scene, level: this.level },
            listeners
        )
        map.on("style.load", () => this.mount())
        map.on("moveend", () => {
            this.pointer.settle()
            this.update()
        })
        map.on("idle", () => this.update())
        map.on("mousemove", (event) => this.pointer.hover(event))
        map.on("mouseout", () => this.pointer.leave())
        map.on("dragstart", () => this.pointer.leave())
        map.on("click", (event) => this.pointer.open(event))
    }

    get choice() {
        const { crime = DEFAULT_CRIME, year = "" } = this.scene?.selection ?? {}
        return { crime, year }
    }

    async start(crimeId: string, year: string) {
        await attempt(
            async () => {
                const atlas = await loadAtlas()
                if (this.isRemoved) return
                this.atlas = atlas
                this.placeOutlines()
                this.listeners.onReady(atlas.menu, listStateDestinations(atlas))
                await this.choose(crimeId, year)
                const { cities } = await loadCities()
                if (this.isRemoved) return
                this.cities = cities
                const destinations = [
                    ...listStateDestinations(atlas),
                    ...listCityDestinations(atlas, cities)
                ]
                this.listeners.onReady(atlas.menu, destinations)
                this.repaint()
                const menu = await countStates(atlas)
                if (!this.isRemoved) this.listeners.onReady(menu, destinations)
            },
            () => this.fail()
        )
    }

    async choose(crimeId: string, year: string) {
        const { atlas } = this
        if (!atlas) return
        const request = ++this.request
        const isCurrent = () => request === this.request
        this.listeners.onLoading(true)
        this.listeners.onCard(null)
        await attempt(
            async () => {
                const { years, selection } = await select(atlas, crimeId, year)
                if (!isCurrent()) return
                const scene = new Scene(this.view, selection, () => this.describe())
                this.scene?.retire()
                this.scene = scene
                this.listeners.onYears(years)
                this.view.clearCloseup()
                this.repaint()
                const tallies = await loadCityTallies(atlas.catalog, selection.crime)
                if (!isCurrent()) return
                scene.choropleth.tallies = tallies
                this.repaint()
            },
            () => isCurrent() && this.fail()
        )
        if (isCurrent()) this.listeners.onLoading(false)
    }

    async goTo({ id, state, bounds }: Destination) {
        this.listeners.onCard(null)
        this.pointer.leave()
        const core =
            id !== state && this.scene ? await findCityCore(this.scene, state, id) : undefined
        this.scene?.open(state)
        this.fit(core ?? bounds)
    }

    fit(bounds: Bounds) {
        this.view.fit(bounds)
    }

    setBasemap(basemap: Basemap) {
        this.view.setBasemap(basemap)
    }

    remove() {
        this.isRemoved = true
        this.request++
        this.scene?.retire()
        this.view.remove()
    }

    private fail() {
        if (!this.isRemoved) this.listeners.onError()
    }

    private mount() {
        this.view.mount()
        this.placeOutlines()
        this.repaint()
    }

    private placeOutlines() {
        if (this.atlas) this.view.setFeatures("states", this.atlas.outlines)
    }

    private repaint() {
        if (!this.scene) return
        this.scene.choropleth.cities = this.cities
        this.scene.redraw()
        this.lastView = ""
        if (!this.view.opened) this.pointer.settle()
        this.update()
    }

    private async update() {
        const { scene, view } = this
        if (!scene || !view.isMounted) return
        const key = [view.zoom, ...view.bounds()].join()
        if (key === this.lastView) return
        this.lastView = key
        this.describe()
        await attempt(() => scene.loadNearby())
    }

    private describe() {
        const { scene, view } = this
        if (!scene || !view.isMounted) return
        this.level = scene.level()
        view.setLevel(this.level)
        const screen = {
            legend: scene.legend(this.level),
            sources: scene.sources(this.level),
            ranking: createRanking(scene, this.level, view.opened),
            canTilt: CLOSE_LEVELS.includes(this.level)
        }
        const signature = JSON.stringify(screen)
        if (signature === this.lastScreen) return
        this.lastScreen = signature
        this.listeners.onScreen(screen)
    }
}
