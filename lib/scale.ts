const STEPS = [1, 2, 5]
const STEPS_BELOW = 4
const STEPS_ABOVE = 3
const TALLEST = 2

const stepAt = (index: number) => {
    const decade = Math.floor(index / STEPS.length)
    return Number((STEPS[index - decade * STEPS.length] * 10 ** decade).toPrecision(1))
}

function nearestStep(value: number) {
    const start = Math.floor(Math.log10(value)) * STEPS.length
    const distance = (index: number) => Math.abs(Math.log(stepAt(index) / value))
    const candidates = [start, start + 1, start + 2, start + 3]
    return candidates.reduce((best, index) => (distance(index) < distance(best) ? index : best))
}

export function createScale(rates: number[]) {
    const sorted = rates.filter((rate) => rate > 0).sort((a, b) => a - b)
    if (!sorted.length) return []
    const typical = nearestStep(sorted[Math.floor(sorted.length / 2)])
    const length = STEPS_BELOW + STEPS_ABOVE + 1
    return Array.from({ length }, (_, i) => stepAt(typical - STEPS_BELOW + i))
}

export const NO_BAND = -1

export const bandOf = (value: number | undefined, breaks: number[]) =>
    value === undefined ? NO_BAND : breaks.filter((limit) => value >= limit).length

export const tallestOf = (breaks: number[]) => (breaks.at(-1) ?? 1) * TALLEST

export const riseOf = (value: number | undefined, breaks: number[]) =>
    Math.sqrt(Math.min(1, (value ?? 0) / tallestOf(breaks)))
