import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@components/ui/select"

interface Props {
    year: string
    years: string[]
    onChoose: (year: string) => void
}

export function YearPicker({ year, years, onChoose }: Props) {
    const options = [
        { value: "", label: "Recente" },
        ...years.map((value) => ({ value, label: value }))
    ]
    return (
        <Select items={options} value={year} onValueChange={(value) => onChoose(value ?? "")}>
            <SelectTrigger
                aria-label="Ano"
                className="w-28 shrink-0 data-placeholder:text-foreground data-[size=default]:h-10 sm:data-[size=default]:h-9"
            >
                <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} align="end">
                {options.map(({ value, label }) => (
                    <SelectItem key={label} value={value} className="min-h-9 sm:min-h-7">
                        {label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
