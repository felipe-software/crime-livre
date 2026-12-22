import type { Crime, CrimeMenu } from "@lib/crimeGroups"

import { CrimeGroupItems } from "@components/CrimeGroupItems"
import { CrimeItem } from "@components/CrimeItem"
import { Button } from "@components/ui/button"
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxInput,
    ComboboxLabel,
    ComboboxList,
    ComboboxTrigger
} from "@components/ui/combobox"
import { crimesOf } from "@lib/crimeGroups"
import { stripAccents } from "@lib/format"
import { cn } from "cn"
import { useMemo, useState } from "react"

interface Props {
    menu: CrimeMenu
    crime: Crime
    onChoose: (crime: Crime) => void
}

const SECTION_LABEL = "sticky -top-1 z-10 bg-popover pt-2 font-medium"

function filterMenu({ everywhere, groups }: CrimeMenu, text: string): CrimeMenu {
    const words = stripAccents(text).split(/\s+/).filter(Boolean)
    const isMatch = ({ name, titles }: Crime) => {
        const label = stripAccents([name, ...titles].join(" "))
        return words.every((word) => label.includes(word))
    }
    return {
        everywhere: everywhere.filter(isMatch),
        groups: groups
            .map(({ name, crimes }) => ({ name, crimes: crimes.filter(isMatch) }))
            .filter(({ crimes }) => crimes.length > 0)
    }
}

export function CrimePicker({ menu, crime, onChoose }: Props) {
    const [text, setText] = useState("")
    const visible = useMemo(() => filterMenu(menu, text), [menu, text])
    const { everywhere, groups } = visible
    const items = useMemo(() => crimesOf(visible), [visible])

    return (
        <Combobox
            items={items}
            filteredItems={items}
            value={crime}
            onValueChange={(next) => next && onChoose(next)}
            inputValue={text}
            onInputValueChange={setText}
            itemToStringLabel={({ name }) => name}
            isItemEqualToValue={(a, b) => a.id === b.id}
            autoHighlight
        >
            <ComboboxTrigger
                aria-label={`Crime: ${crime.name}`}
                render={
                    <Button
                        variant="outline"
                        className="h-auto min-h-10 min-w-0 flex-1 justify-between py-1 sm:min-h-9"
                    />
                }
            >
                <span className="text-left leading-tight whitespace-normal">{crime.name}</span>
            </ComboboxTrigger>
            <ComboboxContent className="w-84" initialFocus={(input) => input !== "touch"}>
                <ComboboxInput
                    aria-label="Buscar crime"
                    placeholder="Buscar crime"
                    showTrigger={false}
                />
                <ComboboxEmpty>Nenhum crime com esse nome.</ComboboxEmpty>
                <ComboboxList className="max-h-[min(--spacing(130),calc(var(--available-height)---spacing(12)))]">
                    {everywhere.length > 0 && (
                        <ComboboxGroup>
                            <ComboboxLabel className={SECTION_LABEL}>
                                Em todos os estados
                            </ComboboxLabel>
                            {everywhere.map((item) => (
                                <CrimeItem key={item.id} crime={item} />
                            ))}
                        </ComboboxGroup>
                    )}
                    {groups.length > 0 && (
                        <div>
                            <p
                                className={cn(
                                    "px-2 pb-1.5 text-xs text-muted-foreground",
                                    SECTION_LABEL
                                )}
                            >
                                Em alguns estados
                            </p>
                            {groups.map((group) => (
                                <CrimeGroupItems key={group.name} group={group} />
                            ))}
                        </div>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    )
}
