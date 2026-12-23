import type { RankedPlace, Ranking, SourceNote } from "@lib/types"

import { RankingList } from "@components/RankingList"
import { SourceList } from "@components/SourceList"

interface Props {
    sources: SourceNote[]
    ranking?: Ranking
    onGo: (place: RankedPlace) => void
}

export function MapFooter({ sources, ranking, onGo }: Props) {
    return (
        <div className="pointer-events-none absolute right-3 bottom-10 left-2 z-10 flex flex-col items-end gap-2 sm:bottom-2 sm:flex-row-reverse sm:justify-between">
            {ranking && <RankingList ranking={ranking} onGo={onGo} />}
            <SourceList sources={sources} />
        </div>
    )
}
