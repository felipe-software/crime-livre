import { RadioGroupItem } from "@components/ui/radio-group"
import { previewOf, type Basemap } from "@lib/basemaps"

export function BasemapOption({ basemap }: { basemap: Basemap }) {
    return (
        <label className="flex cursor-pointer flex-col gap-1 text-xs has-data-checked:font-medium">
            <span
                className="relative h-14 rounded-md bg-muted bg-cover bg-center ring-1 ring-border has-data-checked:ring-2 has-data-checked:ring-primary"
                style={{ backgroundImage: `url(${previewOf(basemap)})` }}
            >
                <RadioGroupItem
                    value={basemap.id}
                    className="absolute top-1 right-1 bg-background"
                />
            </span>
            {basemap.name}
        </label>
    )
}
