import type { RankedPlace } from "@lib/types"

import { Button } from "@components/ui/button"

interface Props {
    position: number
    place: RankedPlace
    onGo: (place: RankedPlace) => void
}

export function RankingRow({ position, place, onGo }: Props) {
    const { name, value, color } = place
    return (
        <li>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => onGo(place)}
                className="h-9 w-full justify-start gap-2 px-1.5 font-normal sm:h-7"
            >
                <span className="w-2 text-muted-foreground tabular-nums">{position}</span>
                <i className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />
                <span className="min-w-0 flex-1 truncate text-left">{name}</span>
                <span className="font-medium tabular-nums">{value}</span>
            </Button>
        </li>
    )
}
