import type { Crime, CrimeMenu } from "@lib/crimeGroups"
import type { Destination, Legend } from "@lib/types"

import { ColorBar } from "@components/ColorBar"
import { CrimePicker } from "@components/CrimePicker"
import { SearchBox } from "@components/SearchBox"
import { Alert, AlertDescription } from "@components/ui/alert"
import { Card, CardContent } from "@components/ui/card"
import { YearPicker } from "@components/YearPicker"
import { cn } from "cn"
import { InfoIcon } from "lucide-react"

interface Props {
    menu: CrimeMenu
    destinations: Destination[]
    crime: Crime
    year: string
    years: string[]
    legend?: Legend
    isLoading: boolean
    hasFailed: boolean
    onChoose: (crime: Crime, year: string) => void
    onGo: (destination: Destination) => void
}

export function Panel({
    menu,
    destinations,
    crime,
    year,
    years,
    legend,
    isLoading,
    hasFailed,
    onChoose,
    onGo
}: Props) {
    return (
        <Card
            size="sm"
            role="region"
            aria-label="Filtros do mapa"
            className="absolute top-3 left-3 z-10 w-[calc(100%-4.5rem)] shadow-md sm:w-88"
        >
            <CardContent className="flex flex-col gap-2">
                <h1 className="sr-only">Mapa do crime no Brasil</h1>
                <SearchBox destinations={destinations} onGo={onGo} />
                <div className="flex gap-2">
                    <CrimePicker
                        menu={menu}
                        crime={crime}
                        onChoose={(next) => onChoose(next, year)}
                    />
                    <YearPicker
                        year={year}
                        years={years}
                        onChoose={(next) => onChoose(crime, next)}
                    />
                </div>
                {hasFailed && (
                    <Alert variant="destructive">
                        <AlertDescription>
                            Não consegui carregar os dados. Recarregue a página.
                        </AlertDescription>
                    </Alert>
                )}
                {legend && <ColorBar legend={legend} />}
                {legend?.notices.map((notice) => (
                    <p key={notice} className="flex gap-1.5 text-xs text-muted-foreground">
                        <InfoIcon className="mt-0.5 size-3 shrink-0" />
                        {notice}
                    </p>
                ))}
            </CardContent>
            <span
                role="status"
                className={cn("absolute inset-x-0 bottom-0 h-0.5", !isLoading && "invisible")}
            >
                <span className="block h-full w-full animate-pulse bg-primary" />
                <span className="sr-only">{isLoading ? "Carregando" : ""}</span>
            </span>
        </Card>
    )
}
