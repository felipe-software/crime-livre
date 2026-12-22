import type { MapView } from "@lib/mapView"
import type { Scene } from "@lib/scene"
import type { Target } from "@lib/target"
import type { Card, Level, Position, Tip } from "@lib/types"
import type { MapMouseEvent, Point } from "mapbox-gl"

import { attempt } from "@lib/attempt"
import { createCard, summarize } from "@lib/cards"
import { ZOOM } from "@lib/config"
import { describeRate } from "@lib/format"
import { boundsOf } from "@lib/geo"
import { createNearbyCard } from "@lib/nearby"

const LAYERS: Record<Level, string[]> = {
    state: ["states"],
    city: ["cities", "states"],
    district: ["districts", "cities", "states"],
    neighborhood: ["neighborhoods", "districts", "cities", "states"],
    street: ["places", "neighborhoods", "districts", "cities", "states"]
}
const FOLLOW_INTERVAL = 60
const NEAR_CARD_ZOOM = ZOOM.near + 0.5
const HOVERS = globalThis.matchMedia?.("(hover: hover)") ?? { matches: false }

export interface View {
    scene: Scene
    level: Level
}

interface Listeners {
    onCard: (card: Card | null) => void
    onTip: (tip: Tip | null) => void
    onMove: (x: number, y: number) => void
}

export class MapPointer {
    private click = 0
    private latest?: MapMouseEvent
    private waiting?: ReturnType<typeof setTimeout>
    private followedAt = 0
    private hide?: () => void
    private revealed = ""

    constructor(
        private readonly view: MapView,
        private readonly look: () => View | undefined,
        private readonly listeners: Listeners
    ) {}

    hover(event: MapMouseEvent) {
        this.latest = event
        const { clientX, clientY } = event.originalEvent
        this.listeners.onMove(clientX, clientY)
        if (this.waiting !== undefined) return
        const elapsed = performance.now() - this.followedAt
        this.waiting = setTimeout(
            () => {
                this.waiting = undefined
                this.followedAt = performance.now()
                if (this.latest) this.follow(this.latest)
            },
            Math.max(0, FOLLOW_INTERVAL - elapsed)
        )
    }

    private follow({ point }: MapMouseEvent) {
        const { map } = this.view
        const seen = this.look()
        if (!seen || !HOVERS.matches || map.isMoving()) return
        const target = this.targetAt(seen.scene, point, LAYERS[seen.level])
        map.getCanvas().style.cursor = target ? "pointer" : ""
        if (!target || target.layer === "places") return this.release()
        this.view.focus(target)
        this.reveal(seen.scene, target)
        const blockRate = seen.level === "street" ? this.view.rateAt(point) : undefined
        const { title, text } = summarize(seen.scene, target)
        this.listeners.onTip({
            title,
            text: blockRate === undefined ? text : describeRate(blockRate)
        })
    }

    private reveal({ closeup, choropleth }: Scene, { layer, id, state }: Target) {
        if (id === this.revealed) return
        this.conceal()
        this.revealed = id
        if (layer === "states") {
            if (choropleth.hasCities(id)) this.view.revealState(id)
            return
        }
        if (layer !== "cities" || !choropleth.hasNeighborhoods(id)) return
        this.hide = () => closeup.reveal(state, id, false)
        attempt(async () => {
            await closeup.loadState(state)
            if (id === this.revealed) closeup.reveal(state, id, true)
        })
    }

    private conceal() {
        this.view.revealState("")
        this.hide?.()
        this.hide = undefined
        this.revealed = ""
    }

    release() {
        this.latest = undefined
        this.conceal()
        this.view.blur()
        this.listeners.onTip(null)
    }

    async open({ point, lngLat: { lng, lat } }: MapMouseEvent) {
        const click = ++this.click
        this.release()
        this.listeners.onCard(null)
        const seen = this.look()
        if (!seen) return
        const position: Position = [lng, lat]
        await attempt(
            async () => {
                const card = await this.createCard(seen, point, position)
                if (card && click === this.click) this.listeners.onCard(card)
            },
            () => {
                if (click !== this.click) return
                this.listeners.onCard({
                    position,
                    title: "Não consegui carregar",
                    headline: "",
                    notes: ["Toque de novo."]
                })
            }
        )
    }

    private async createCard({ scene, level }: View, point: Point, position: Position) {
        const { zoom } = this.view
        const target = this.targetAt(scene, point, LAYERS[level])
        if (level === "street" && target?.layer !== "places") {
            const card = await createNearbyCard(scene, {
                position,
                zoom,
                rate: this.view.rateAt(point),
                target
            })
            if (card) return card
        }
        if (!target) return
        if (target.isCluster) return this.view.camera.expand(target.center ?? position)
        if (level === "state" && scene.selection.series.has(target.id))
            return this.openState(scene, target.id)
        return createCard(scene, {
            target,
            position: target.center ?? position,
            isFar: zoom < NEAR_CARD_ZOOM
        })
    }

    private openState(scene: Scene, state: string) {
        const { outlines } = scene.selection.atlas
        const outline = outlines.find(({ properties }) => properties.id === state)
        if (outline) this.view.fit(boundsOf(outline.geometry))
    }

    private targetAt(scene: Scene, point: Point, layers: string[]): Target | undefined {
        const { closeup } = scene
        const found = this.view
            .targetsAt(point, layers)
            .filter(({ from }) => from <= this.view.zoom)
            .filter(({ layer, state }) => layer !== "cities" || scene.choropleth.hasCities(state))
            .filter(({ layer, state }) => layer !== "neighborhoods" || closeup.loaded.has(state))
        return layers.flatMap((id) => found.find(({ layer }) => layer === id) ?? [])[0]
    }
}
