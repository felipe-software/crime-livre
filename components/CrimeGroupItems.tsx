import type { CrimeGroup } from "@lib/crimeGroups"

import { CrimeItem } from "@components/CrimeItem"
import { ComboboxGroup, ComboboxLabel } from "@components/ui/combobox"

export function CrimeGroupItems({ group: { name, crimes } }: { group: CrimeGroup }) {
    const whole = crimes.find((crime) => crime.name === name)
    const kinds = crimes.filter((crime) => crime !== whole)
    return (
        <ComboboxGroup className="py-1">
            {whole ? (
                <CrimeItem crime={whole} className="font-semibold" />
            ) : (
                <ComboboxLabel className="flex min-h-10 items-center py-0 text-sm font-semibold text-foreground sm:min-h-8">
                    {name}
                </ComboboxLabel>
            )}
            {kinds.length > 0 && (
                <div className="ml-3.5 border-l pl-1.5">
                    {kinds.map((crime) => (
                        <CrimeItem key={crime.id} crime={crime} />
                    ))}
                </div>
            )}
        </ComboboxGroup>
    )
}
