import type { Destination } from "@lib/types"

import {
    Combobox,
    ComboboxContent,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
    useComboboxAnchor
} from "@components/ui/combobox"
import { InputGroupAddon } from "@components/ui/input-group"
import { stripAccents } from "@lib/format"
import { SearchIcon } from "lucide-react"
import { useMemo, useState } from "react"

interface Props {
    destinations: Destination[]
    onGo: (destination: Destination) => void
}

const MAX_RESULTS = 6
const NO_MATCH = 3

function search(destinations: Destination[], text: string) {
    const query = stripAccents(text.trim())
    if (query.length < 2) return []
    const rank = ({ id, state, name }: Destination) => {
        const plain = stripAccents(name)
        if (plain.startsWith(query)) return id === state ? 0 : 1
        return plain.includes(` ${query}`) ? 2 : NO_MATCH
    }
    return destinations
        .filter((destination) => rank(destination) < NO_MATCH)
        .sort((a, b) => rank(a) - rank(b) || b.population - a.population)
        .slice(0, MAX_RESULTS)
}

const labelOf = ({ id, state, name }: Destination) => (id === state ? name : `${name}, ${state}`)

export function SearchBox({ destinations, onGo }: Props) {
    const [text, setText] = useState("")
    const anchor = useComboboxAnchor()
    const [isOpen, setIsOpen] = useState(false)
    const results = useMemo(() => search(destinations, text), [destinations, text])

    return (
        <Combobox
            items={results}
            filteredItems={results}
            open={isOpen && results.length > 0}
            onOpenChange={setIsOpen}
            inputValue={text}
            onInputValueChange={setText}
            onValueChange={(destination) => destination && onGo(destination)}
            itemToStringLabel={labelOf}
            autoHighlight
        >
            <div ref={anchor}>
                <ComboboxInput
                    aria-label="Buscar cidade ou estado"
                    placeholder="Buscar cidade ou estado"
                    showTrigger={false}
                    onFocus={(event) => event.currentTarget.select()}
                    className="h-10 w-full sm:h-9"
                >
                    <InputGroupAddon>
                        <SearchIcon />
                    </InputGroupAddon>
                </ComboboxInput>
            </div>
            <ComboboxContent anchor={anchor}>
                <ComboboxList>
                    {results.map((destination) => (
                        <ComboboxItem
                            key={destination.id}
                            value={destination}
                            className="min-h-10 sm:min-h-8"
                        >
                            <span className="truncate">{destination.name}</span>
                            <span className="text-muted-foreground">{destination.state}</span>
                        </ComboboxItem>
                    ))}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    )
}
