import type { MapEngine } from "@lib/mapEngine"
import type { Card } from "@lib/types"

import { PlaceCard } from "@components/PlaceCard"
import { RANKING_ID } from "@lib/config"
import mapboxgl from "mapbox-gl"
import { useEffect, useState, type RefObject } from "react"
import { createPortal } from "react-dom"

interface Props {
    card: Card
    engine: RefObject<MapEngine | null>
    onClose: () => void
}

export function MapPopup({ card, engine, onClose }: Props) {
    const [content] = useState(() => document.createElement("div"))
    const { radius } = card
    const [lon, lat] = card.position

    useEffect(() => {
        const view = engine.current?.view
        if (!view) return
        const popup = new mapboxgl.Popup({
            maxWidth: "300px",
            offset: 8,
            closeButton: false,
            closeOnClick: false
        })
            .setLngLat([lon, lat])
            .setDOMContent(content)
            .addTo(view.map)
        popup.on("close", onClose)
        const clearArea = radius ? view.markArea([lon, lat], radius) : undefined
        const frame = requestAnimationFrame(() => {
            const element = popup.getElement()
            if (element) view.camera.reveal(element, document.getElementById(RANKING_ID))
        })
        return () => {
            cancelAnimationFrame(frame)
            clearArea?.()
            popup.off("close", onClose)
            popup.remove()
        }
    }, [lon, lat, radius, content, engine, onClose])

    return createPortal(
        <PlaceCard
            place={card}
            onClose={onClose}
            onZoom={(bounds) => {
                onClose()
                engine.current?.fit(bounds)
            }}
        />,
        content
    )
}
