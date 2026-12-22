import type { Bounds, Level, Position } from "@lib/types"
import type { Feature } from "geojson"

import { DEFAULT_BASEMAP, type Basemap } from "@lib/basemaps"
import { Camera } from "@lib/camera"
import { CLOSE_LEVELS, MAPBOX_TOKEN } from "@lib/config"
import { FeatureFeed } from "@lib/featureFeed"
import { circleAround } from "@lib/geo"
import { undividedCities } from "@lib/layers/areas"
import { EXTRUSION_SUFFIX } from "@lib/layers/extrusions"
import {
    AREA_SOURCES,
    mountLayers,
    type OTHER_SOURCES,
    type OUTLINE_SOURCES
} from "@lib/layers/mount"
import { createRevealedLayer, revealedId, revealedOpacity } from "@lib/layers/revealed"
import { isTiled, TILED } from "@lib/layers/tiled"
import { LABELS, readTarget, type Target } from "@lib/target"
import { Tracts, type TractState } from "@lib/tracts"
import mapboxgl, { type Point } from "mapbox-gl"

type AreaSource = (typeof AREA_SOURCES)[number]
type AreaState = Record<string, number | boolean>
type SourceName = (typeof OUTLINE_SOURCES)[number] | (typeof OTHER_SOURCES)[number] | "places"

const PHONE_WIDTH = 640
const STREET_NAMES = "road-label"
const DISTRICT_NAMES = "settlement-subdivision-label"

const ABOVE_REVEALED = "districts"
const NEIGHBORHOODS = "neighborhoods"

const targetOf = (source: AreaSource) => ({
    source,
    sourceLayer: isTiled(source) ? TILED[source]["source-layer"] : undefined
})

const styleOf = ({ style }: Basemap) => `mapbox://styles/${style}`

export class MapView {
    readonly map: mapboxgl.Map
    readonly camera: Camera
    private readonly feed: FeatureFeed
    isMounted = false
    private basemap = DEFAULT_BASEMAP
    private focused?: { source: AreaSource; id: string }
    private level?: Level
    private tracts?: Tracts
    private isTilted = false
    private streetNames: string[] = []
    private extrusions: string[] = []
    private painted: string[] = []
    private revealed = ""

    constructor(
        container: HTMLElement,
        private startsAtBrazil: boolean
    ) {
        mapboxgl.accessToken = MAPBOX_TOKEN
        this.map = new mapboxgl.Map({
            container,
            style: styleOf(this.basemap),
            center: [-54, -14.5],
            zoom: 3.4,
            minZoom: 2,
            language: "pt",
            hash: "mapa",
            projection: "mercator",
            fadeDuration: 0,
            dragRotate: false,
            pitchWithRotate: false,
            logoPosition: innerWidth < PHONE_WIDTH ? "bottom-left" : "bottom-right"
        })
        this.map.touchZoomRotate.disableRotation()
        this.camera = new Camera(this.map)
        this.feed = new FeatureFeed(this.map)
    }

    get zoom() {
        return this.map.getZoom()
    }

    mount() {
        if (this.startsAtBrazil) this.camera.showBrazil()
        this.startsAtBrazil = false
        mountLayers(this.map, this.basemap)
        this.tracts = new Tracts(this.map, this.basemap.isPhoto)
        this.level = undefined
        const layers = this.map.getStyle().layers.map(({ id }) => id)
        this.streetNames = layers.filter((id) => id.startsWith(STREET_NAMES))
        this.extrusions = layers.filter((id) => id.endsWith(EXTRUSION_SUFFIX))
        this.isMounted = true
        this.raise()
    }

    remove() {
        this.isMounted = false
        this.map.remove()
    }

    setBasemap(basemap: Basemap) {
        if (basemap === this.basemap) return
        this.basemap = basemap
        this.isMounted = false
        this.feed.clear()
        this.map.setStyle(styleOf(basemap), {
            diff: false,
            localFontFamily: undefined,
            localIdeographFontFamily: "sans-serif"
        })
    }

    bounds(): Bounds {
        const bounds = this.map.getBounds()
        return [bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()]
    }

    fit(bounds: Bounds) {
        this.startsAtBrazil = false
        this.camera.fit(bounds)
    }

    setFeatures(source: SourceName, features: Feature[]) {
        if (this.isMounted) this.feed.send(source, features)
    }

    setState(source: AreaSource, id: string, state: AreaState) {
        if (this.isMounted) this.map.setFeatureState({ ...targetOf(source), id }, state)
    }

    addRevealed(states: string[]) {
        this.revealed = ""
        if (!this.isMounted) return
        for (const state of states)
            if (!this.map.getLayer(revealedId(state)))
                this.map.addLayer(createRevealedLayer(state), ABOVE_REVEALED)
    }

    revealState(state: string) {
        if (!this.isMounted || state === this.revealed) return
        const show = (id: string, opacity: number) =>
            this.map.setPaintProperty(revealedId(id), "fill-opacity", opacity)
        if (this.revealed) show(this.revealed, 0)
        if (state) show(state, revealedOpacity(this.basemap.isPhoto))
        this.revealed = state
    }

    setPainted(states: string[]) {
        this.painted = states
        if (this.isTilted) this.raise()
    }

    clearNeighborhoods() {
        this.painted = []
        if (this.isMounted) this.map.removeFeatureState(targetOf(NEIGHBORHOODS))
    }

    setDivided(states: string[]) {
        if (this.isMounted) this.map.setFilter("city-borders", undividedCities(states))
    }

    setTracts(states: TractState[], breaks: number[]) {
        if (!this.isMounted) return
        this.tracts?.show(states, breaks)
        this.raise()
    }

    rateAt({ x, y }: Point) {
        return this.isMounted ? this.tracts?.rateAt([x, y]) : undefined
    }

    tilt(isTilted: boolean) {
        if (isTilted === this.isTilted) return
        this.isTilted = isTilted
        this.raise()
        this.camera.tilt(isTilted)
    }

    private raise() {
        if (!this.isMounted) return
        const { isTilted, level } = this
        const show = (id: string, isShown: boolean) =>
            this.map.setLayoutProperty(id, "visibility", isShown ? "visible" : "none")
        if (isTilted)
            this.map.setFilter(`${NEIGHBORHOODS}${EXTRUSION_SUFFIX}`, [
                "in",
                ["get", "state"],
                ["literal", this.painted]
            ])
        for (const id of this.streetNames) show(id, !isTilted)
        for (const id of [...this.extrusions, ...(this.tracts?.extrusions() ?? [])]) {
            const isReplaced = level === "street" && id.startsWith("neighborhoods")
            show(id, isTilted && !isReplaced)
            this.map.setPaintProperty(id, "fill-extrusion-vertical-scale", isTilted ? 1 : 0)
        }
    }

    setLevel(level: Level) {
        if (!this.isMounted || this.level === level) return
        this.level = level
        const visibility = CLOSE_LEVELS.includes(level) ? "none" : "visible"
        if (this.map.getLayer(DISTRICT_NAMES))
            this.map.setLayoutProperty(DISTRICT_NAMES, "visibility", visibility)
        if (this.isTilted) this.raise()
    }

    markArea(center: Position, radius: number) {
        const coordinates = [circleAround(center, radius)]
        this.setFeatures("marked-area", [
            { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates } }
        ])
        return () => this.setFeatures("marked-area", [])
    }

    targetsAt(point: Point, layers: string[]) {
        if (!this.isMounted) return []
        const raised = layers.map((id) => `${id}${EXTRUSION_SUFFIX}`)
        const labels = layers.flatMap((id) => LABELS.get(id) ?? [])
        const shown = [...labels, ...(this.isTilted ? raised : []), ...layers].filter((id) =>
            this.map.getLayer(id)
        )
        return this.map.queryRenderedFeatures(point, { layers: shown }).map(readTarget)
    }

    focus({ layer, id }: Target) {
        if (this.focused?.source === layer && this.focused.id === id) return
        this.blur()
        const source = AREA_SOURCES.find((name) => name === layer)
        if (!source) return
        this.focused = { source, id }
        this.setState(source, id, { isFocused: true })
    }

    blur() {
        if (this.focused) this.setState(this.focused.source, this.focused.id, { isFocused: false })
        this.focused = undefined
    }
}
