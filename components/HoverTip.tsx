import type { TipStore } from "@lib/tipStore"

import { useEffect, useRef } from "react"

const MAX_WIDTH = 280
const GAP = 14

export function HoverTip({ tips }: { tips: TipStore }) {
    const box = useRef<HTMLDivElement>(null)
    const title = useRef<HTMLParagraphElement>(null)
    const text = useRef<HTMLParagraphElement>(null)

    useEffect(
        () =>
            tips.listen({
                show: (tip) => {
                    if (!box.current || !title.current || !text.current) return
                    box.current.hidden = !tip
                    if (!tip) return
                    if (title.current.textContent !== tip.title)
                        title.current.textContent = tip.title
                    if (text.current.textContent !== tip.text) text.current.textContent = tip.text
                },
                move: (x, y) => {
                    if (!box.current) return
                    const opensLeft = x > innerWidth - MAX_WIDTH
                    const left = opensLeft ? `calc(${x - GAP}px - 100%)` : `${x + GAP}px`
                    box.current.style.transform = `translate(${left}, ${y + GAP}px)`
                }
            }),
        [tips]
    )

    return (
        <div
            ref={box}
            hidden
            aria-hidden
            className="pointer-events-none fixed top-0 left-0 z-20 max-w-64 rounded-lg bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 will-change-transform"
        >
            <p ref={title} className="font-semibold" />
            <p ref={text} className="text-muted-foreground" />
        </div>
    )
}
