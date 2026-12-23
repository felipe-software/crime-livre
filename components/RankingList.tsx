import type { RankedPlace, Ranking } from "@lib/types"

import { RankingRow } from "@components/RankingRow"
import { Button } from "@components/ui/button"
import { Card, CardContent } from "@components/ui/card"
import { RANKING_ID } from "@lib/config"
import { cn } from "cn"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import { useState } from "react"

interface Props {
    ranking: Ranking
    onGo: (place: RankedPlace) => void
}

export function RankingList({ ranking, onGo }: Props) {
    const { title, area, note, places } = ranking
    const [isOpen, setIsOpen] = useState(false)
    const ToggleIcon = isOpen ? ChevronDownIcon : ChevronUpIcon
    return (
        <Card
            id={RANKING_ID}
            size="sm"
            role="region"
            aria-label="Ranking"
            className="pointer-events-auto shrink-0 shadow-md max-sm:[--card-spacing:--spacing(2)] sm:mb-14 sm:w-60"
        >
            <CardContent className="flex flex-col gap-1">
                <div className="relative flex items-center gap-2">
                    <h2 className="flex min-w-0 flex-1 items-baseline justify-between gap-2">
                        <span className="shrink-0 font-semibold">{title}</span>
                        <span className="truncate text-xs text-muted-foreground">{area}</span>
                    </h2>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={isOpen ? "Recolher ranking" : "Abrir ranking"}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(!isOpen)}
                        className="before:absolute before:-inset-2 sm:hidden"
                    >
                        <ToggleIcon />
                    </Button>
                </div>
                <div className={cn("w-56 sm:w-auto", !isOpen && "max-sm:hidden")}>
                    <ol className="-mx-1.5">
                        {places.map((place, i) => (
                            <RankingRow key={place.id} position={i + 1} place={place} onGo={onGo} />
                        ))}
                    </ol>
                    {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
                </div>
            </CardContent>
        </Card>
    )
}
