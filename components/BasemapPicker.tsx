import type { Basemap } from "@lib/basemaps"

import { BasemapOption } from "@components/BasemapOption"
import { Button } from "@components/ui/button"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@components/ui/popover"
import { RadioGroup } from "@components/ui/radio-group"
import { BASEMAPS } from "@lib/basemaps"
import { LayersIcon } from "lucide-react"

interface Props {
    basemap: Basemap
    onChoose: (basemap: Basemap) => void
}

export function BasemapPicker({ basemap, onChoose }: Props) {
    const choose = (id: string) => {
        const next = BASEMAPS.find((other) => other.id === id)
        if (next) onChoose(next)
    }
    return (
        <Popover>
            <PopoverTrigger
                render={
                    <Button
                        variant="outline"
                        size="icon-lg"
                        aria-label="Tipo de mapa"
                        className="size-10 sm:size-9"
                    />
                }
            >
                <LayersIcon />
            </PopoverTrigger>
            <PopoverContent side="left" align="start" sideOffset={8}>
                <PopoverTitle>Tipo de mapa</PopoverTitle>
                <RadioGroup value={basemap.id} onValueChange={choose} className="grid-cols-3">
                    {BASEMAPS.map((option) => (
                        <BasemapOption key={option.id} basemap={option} />
                    ))}
                </RadioGroup>
            </PopoverContent>
        </Popover>
    )
}
