import type { Tip } from "@lib/types"

interface TipListener {
    show: (tip: Tip | null) => void
    move: (x: number, y: number) => void
}

export class TipStore {
    private listener?: TipListener

    readonly show = (tip: Tip | null) => this.listener?.show(tip)

    readonly move = (x: number, y: number) => this.listener?.move(x, y)

    readonly listen = (listener: TipListener) => {
        this.listener = listener
        return () => {
            this.listener = undefined
        }
    }
}
