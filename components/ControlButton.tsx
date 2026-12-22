import type { LucideIcon } from "lucide-react"

import { Button } from "@components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@components/ui/tooltip"

interface Props {
    label: string
    icon: LucideIcon
    isPressed?: boolean
    onClick: () => void
}

export function ControlButton({ label, icon: Icon, isPressed, onClick }: Props) {
    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button
                        variant={isPressed ? "default" : "outline"}
                        size="icon-lg"
                        aria-label={label}
                        aria-pressed={isPressed}
                        onClick={onClick}
                        className="size-10 sm:size-9"
                    />
                }
            >
                <Icon />
            </TooltipTrigger>
            <TooltipContent side="left">{label}</TooltipContent>
        </Tooltip>
    )
}
