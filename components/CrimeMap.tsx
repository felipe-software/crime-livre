"use client"

import type { Card, Destination } from "@lib/types"

import { HoverTip } from "@components/HoverTip"
import { MapControls } from "@components/MapControls"
import { MapFooter } from "@components/MapFooter"
import { MapPopup } from "@components/MapPopup"
import { Panel } from "@components/Panel"
import { findDestination, readAddress, writeAddress } from "@lib/address"
import { DEFAULT_BASEMAP, type Basemap } from "@lib/basemaps"
import { DEFAULT_CRIME, EMPTY_MENU, type Crime } from "@lib/crimeGroups"
import { MapEngine, type Screen } from "@lib/mapEngine"
import { TipStore } from "@lib/tipStore"
import { useCallback, useEffect, useRef, useState } from "react"

const hasSavedPosition = () => globalThis.location?.hash.includes("mapa=") ?? false

export function CrimeMap() {
    const container = useRef<HTMLDivElement>(null)
    const engine = useRef<MapEngine>(null)
    const [menu, setMenu] = useState(EMPTY_MENU)
    const [destinations, setDestinations] = useState<Destination[]>([])
    const [crime, setCrime] = useState(DEFAULT_CRIME)
    const [year, setYear] = useState("")
    const [years, setYears] = useState<string[]>([])
    const [screen, setScreen] = useState<Screen>()
    const [card, setCard] = useState<Card | null>(null)
    const [tips] = useState(() => new TipStore())
    const [basemap, setBasemap] = useState(DEFAULT_BASEMAP)
    const [wantsTilt, setWantsTilt] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [hasFailed, setHasFailed] = useState(false)
    const [startsAtBrazil] = useState(() => !hasSavedPosition())

    useEffect(() => {
        if (!container.current) return
        const address = readAddress()
        let isPending = address.state !== ""
        const created = new MapEngine(
            container.current,
            {
                onReady: (nextMenu, nextDestinations) => {
                    setMenu(nextMenu)
                    setDestinations(nextDestinations)
                    const destination = findDestination(nextDestinations, address)
                    if (!isPending || !destination) return
                    isPending = false
                    created.goTo(destination)
                    writeAddress(address.crime, address.year)
                },
                onYears: (nextYears) => {
                    setYears(nextYears)
                    setCrime(created.choice.crime)
                    setYear(created.choice.year)
                },
                onScreen: setScreen,
                onCard: setCard,
                onTip: tips.show,
                onMove: tips.move,
                onLoading: setIsLoading,
                onError: () => setHasFailed(true)
            },
            startsAtBrazil
        )
        engine.current = created
        created.start(address.crime, address.year)
        return () => created.remove()
    }, [startsAtBrazil, tips])

    const canTilt = screen?.canTilt ?? false
    const isTilted = canTilt && wantsTilt

    useEffect(() => engine.current?.view.tilt(isTilted), [isTilted])

    const choose = async (nextCrime: Crime, nextYear: string) => {
        setCrime(nextCrime)
        setYear(nextYear)
        setHasFailed(false)
        await engine.current?.choose(nextCrime.id, nextYear)
        if (!engine.current) return
        const { choice } = engine.current
        writeAddress(choice.crime.id, choice.year)
    }

    const closeCard = useCallback(() => setCard(null), [])

    const chooseBasemap = (next: Basemap) => {
        setBasemap(next)
        engine.current?.setBasemap(next)
    }

    return (
        <main className="relative h-dvh w-full">
            <div ref={container} className="h-full w-full" />
            <Panel
                menu={menu}
                destinations={destinations}
                crime={crime}
                year={year}
                years={years}
                legend={screen?.legend}
                isLoading={isLoading}
                hasFailed={hasFailed}
                onChoose={choose}
                onGo={(destination) => engine.current?.goTo(destination)}
            />
            <MapControls
                basemap={basemap}
                canTilt={canTilt}
                isTilted={isTilted}
                onZoom={(step) => engine.current?.view.camera.zoomBy(step)}
                onChooseBasemap={chooseBasemap}
                onToggleTilt={() => setWantsTilt(!wantsTilt)}
            />
            <MapFooter
                sources={screen?.sources ?? []}
                ranking={screen?.ranking}
                onGo={(place) => engine.current?.goTo(place)}
            />
            {!card && <HoverTip tips={tips} />}
            {card && <MapPopup card={card} engine={engine} onClose={closeCard} />}
        </main>
    )
}
