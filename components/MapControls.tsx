import type { Basemap } from "@lib/basemaps"

import { BasemapPicker } from "@components/BasemapPicker"
import { ControlButton } from "@components/ControlButton"
import { ButtonGroup } from "@components/ui/button-group"
import { TooltipProvider } from "@components/ui/tooltip"
import { Building2Icon, MinusIcon, PlusIcon } from "lucide-react"

interface Props {
    basemap: Basemap
    canTilt: boolean
    isTilted: boolean
    onZoom: (step: number) => void
    onChooseBasemap: (basemap: Basemap) => void
    onToggleTilt: () => void
}

export function MapControls({
    basemap,
    canTilt,
    isTilted,
    onZoom,
    onChooseBasemap,
    onToggleTilt
}: Props) {
    return (
        <TooltipProvider delay={400}>
            <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
                <ButtonGroup orientation="vertical" aria-label="Zoom">
                    <ControlButton label="Aproximar" icon={PlusIcon} onClick={() => onZoom(1)} />
                    <ControlButton label="Afastar" icon={MinusIcon} onClick={() => onZoom(-1)} />
                </ButtonGroup>
                <BasemapPicker basemap={basemap} onChoose={onChooseBasemap} />
                {canTilt && (
                    <ControlButton
                        label="Ver em 3D"
                        icon={Building2Icon}
                        isPressed={isTilted}
                        onClick={onToggleTilt}
                    />
                )}
            </div>
        </TooltipProvider>
    )
}
