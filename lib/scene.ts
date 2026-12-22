import type { MapView } from "@lib/mapView"
import type { Selection } from "@lib/selection"
import type { Dataset, Legend, Level, SourceNote } from "@lib/types"

import { statesIn } from "@lib/atlas"
import { Choropleth } from "@lib/choropleth"
import { Closeup } from "@lib/closeup"
import { COLORS, ZOOM } from "@lib/config"
import { partialCoverageOf } from "@lib/crimes"
import { loadDistricts, paintDistricts, type Districts } from "@lib/districts"
import { formatTick, formatYears } from "@lib/format"
import { JUSTICE_MINISTRY, JUSTICE_MINISTRY_URL } from "@lib/series"
import { listSources, supportUses, useOf, type SourceUse } from "@lib/sources"

const DISTRICT_ZOOM = ZOOM.neighborhood + 0.5
const POINT_LEVELS: Level[] = ["neighborhood", "street"]

export class Scene {
    readonly choropleth: Choropleth
    readonly closeup: Closeup
    districts?: Districts
    private isRetired = false

    constructor(
        private readonly view: MapView,
        readonly selection: Selection,
        private readonly onChange: () => void
    ) {
        this.choropleth = new Choropleth(view, selection)
        this.closeup = new Closeup(view, selection, onChange)
    }

    statesInView() {
        return statesIn(this.selection.atlas, this.view.bounds())
    }

    retire() {
        this.isRetired = true
        this.closeup.retire()
    }

    redraw() {
        this.choropleth.paint()
        if (this.districts) paintDistricts(this.view, this.selection, this.districts)
        this.closeup.redraw()
    }

    async loadNearby() {
        const { zoom } = this.view
        if (zoom < ZOOM.city) return
        if (zoom >= ZOOM.neighborhood - 0.4) await this.loadDistrictsInView()
        if (!this.isRetired) await this.closeup.load()
    }

    level(): Level {
        const { zoom } = this.view
        if (zoom < ZOOM.city) return "state"
        if (zoom >= ZOOM.street && this.closeup.hasExactPlacesInView()) return "street"
        if (this.closeup.hasNeighborhoodsInView()) return "neighborhood"
        const hasDistricts = this.statesInView().some((state) => state === this.districts?.state)
        return hasDistricts && zoom >= DISTRICT_ZOOM ? "district" : "city"
    }

    legend(level: Level): Legend {
        const { crime, breaks } = this.selection
        const isClose = POINT_LEVELS.includes(level)
        const partial = isClose ? this.closeup.partialNotice() : undefined
        const showsCounts = level === "street" && this.view.zoom >= ZOOM.number
        const counts = `Números na rua: total de ${formatYears(this.closeup.yearsInView())}.`
        return {
            title: `${crime.name} por ano a cada 100 mil habitantes`,
            colors: COLORS.slice(0, breaks.length + 1),
            ticks: breaks.map(formatTick),
            coverage: this.selection.coverage(),
            deeper: this.deeperLevel(level),
            notices: [...(partial ? [partial] : []), ...(showsCounts ? [counts] : [])]
        }
    }

    private deeperLevel(level: Level) {
        const { states } = this.selection.atlas
        if (level === "state")
            return states.some((id) => this.selection.hasDetail(id)) ? "cidades" : undefined
        const hasMore =
            this.choropleth.hasAnyNeighborhood() ||
            states.some((id) => this.selection.districtsOf(id))
        return level === "city" && hasMore ? "bairros" : undefined
    }

    sources(level: Level): SourceNote[] {
        const points = POINT_LEVELS.includes(level) ? this.closeup.pointsInView() : []
        const uses = this.statesInView().flatMap((state) => this.usesOf(state, level))
        const support = supportUses({
            level: points.length || level === "district" ? level : "city",
            hasDfRegions: level === "district" && this.districts?.state === "DF"
        })
        return listSources([...uses, ...support], this.selection.atlas.sourceNumbers)
    }

    private usesOf(state: string, level: Level): SourceUse[] {
        const { crime, national, series } = this.selection
        const describe = (datasets: Dataset[], years: string[]) =>
            datasets.map((dataset) => useOf(dataset, crime, years))
        const points = POINT_LEVELS.includes(level)
            ? this.closeup.pointsInView().find((other) => other.state === state)
            : undefined
        const pointUses = points ? describe([points.dataset], points.years) : []
        if (points && !points.dataset.onlyCity) return pointUses
        if (level === "district" && this.districts?.state === state)
            return describe(this.districts.datasets, this.districts.years)
        const own = series.get(state)
        const ministry = national.get(state)
        if (ministry && (level === "state" || !own))
            return [
                {
                    name: `${JUSTICE_MINISTRY}, SINESP`,
                    title: "",
                    url: JUSTICE_MINISTRY_URL,
                    years: ministry.years
                }
            ]
        if (level === "state" && partialCoverageOf(crime, state)) return pointUses
        return own ? [...pointUses, ...describe(own.datasets, own.years)] : pointUses
    }

    private async loadDistrictsInView() {
        const state = this.statesInView().find((other) => this.selection.districtsOf(other))
        if (!state || this.districts?.state === state) return
        const districts = await loadDistricts(this.selection, state)
        if (!districts || this.isRetired) return
        this.districts = districts
        paintDistricts(this.view, this.selection, districts)
        this.onChange()
    }
}
