import type { Crime } from "@lib/crimeGroups"

import { ComboboxItem } from "@components/ui/combobox"
import { formatStates } from "@lib/format"
import { cn } from "cn"

export function CrimeItem({ crime, className }: { crime: Crime; className?: string }) {
    const { name, states } = crime
    return (
        <ComboboxItem value={crime} className={cn("min-h-10 pl-2 sm:min-h-8", className)}>
            <span className="min-w-0 flex-1">{name}</span>
            {states !== undefined && (
                <span className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums">
                    {formatStates(states)}
                </span>
            )}
        </ComboboxItem>
    )
}
