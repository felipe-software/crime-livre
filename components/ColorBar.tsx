import type { Legend } from "@lib/types"

import { NO_DATA_COLOR } from "@lib/config"
import { formatStates } from "@lib/format"

export function ColorBar({ legend }: { legend: Legend }) {
    const { title, colors, ticks, coverage, deeper } = legend
    return (
        <figure className="text-xs">
            <figcaption className="mb-1.5 font-medium">{title}</figcaption>
            <div className="flex overflow-hidden rounded-full">
                {colors.map((color) => (
                    <span key={color} className="h-2.5 flex-1" style={{ background: color }} />
                ))}
            </div>
            <div className="relative mt-1 h-4 text-source text-muted-foreground tabular-nums">
                {ticks.map((tick, i) => (
                    <span
                        key={tick}
                        className="absolute -translate-x-1/2"
                        style={{ left: `${((i + 1) / colors.length) * 100}%` }}
                    >
                        {tick}
                    </span>
                ))}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-muted-foreground">
                <i className="size-2.5 rounded-full" style={{ background: NO_DATA_COLOR }} />
                Sem dado
                <span className="ml-auto tabular-nums">
                    Dado em {coverage.states} de {formatStates(coverage.total)}
                </span>
            </div>
            {deeper && (
                <div className="mt-1 flex items-center gap-1.5 text-muted-foreground">
                    <i className="h-2.5 w-4 rounded-xs border border-foreground/40 bg-card" />
                    Aproxime para ver {deeper}
                </div>
            )}
        </figure>
    )
}
