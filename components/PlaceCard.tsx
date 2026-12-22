import type { Bounds, Card as Place } from "@lib/types"

import { RecordRows } from "@components/RecordRows"
import { Button } from "@components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@components/ui/card"
import { XIcon, ZoomInIcon } from "lucide-react"

interface Props {
    place: Place
    onZoom: (bounds: Bounds) => void
    onClose: () => void
}

export function PlaceCard({ place, onZoom, onClose }: Props) {
    const { title, headline, notes, list, zoomTo } = place
    return (
        <Card size="sm" className="gap-1.5 font-sans shadow-md">
            <CardHeader>
                <CardTitle className="font-semibold">{title}</CardTitle>
                <CardAction>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Fechar"
                        onClick={onClose}
                        className="-mt-1 -mr-1"
                    >
                        <XIcon />
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-1.5">
                {headline && <p className="font-medium">{headline}</p>}
                {notes.map((note) => (
                    <p key={note} className="text-xs text-muted-foreground">
                        {note}
                    </p>
                ))}
                {zoomTo && (
                    <Button size="lg" onClick={() => onZoom(zoomTo)} className="mt-1 w-full">
                        <ZoomInIcon data-icon="inline-start" />
                        Ver de perto
                    </Button>
                )}
                {list && <RecordRows list={list} />}
            </CardContent>
        </Card>
    )
}
