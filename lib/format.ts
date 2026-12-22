const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
const LOWERCASE_WORDS = new Set(["de", "da", "do", "das", "dos", "e"])

export const formatCount = (value: number) => Math.round(value).toLocaleString("pt-BR")

function decimalsFor(value: number) {
    if (value >= 10 || value === 0) return 0
    return value >= 1 ? 1 : 2
}

const RATE_FORMATS = [0, 1, 2].map(
    (maximumFractionDigits) => new Intl.NumberFormat("pt-BR", { maximumFractionDigits })
)

export const formatRate = (value: number) => RATE_FORMATS[decimalsFor(value)].format(value)

export const formatTick = (value: number) =>
    value >= 1000 ? `${formatRate(value / 1000)} mil` : formatRate(value)

export const describeRate = (rate: number | undefined) =>
    rate === undefined ? "sem dado" : `${formatRate(rate)} por ano a cada 100 mil habitantes`

export const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

export const formatStates = (count: number) => `${count} ${count === 1 ? "estado" : "estados"}`

export const stripAccents = (text: string) =>
    text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()

function joinWithAnd(parts: string[]) {
    if (parts.length < 2) return parts.join("")
    return `${parts.slice(0, -1).join(", ")} e ${parts.at(-1)}`
}

export function formatYears(years: string[], lastMonth = 12) {
    const runs: string[][] = []
    for (const year of [...new Set(years)].sort()) {
        const run = runs.at(-1)
        if (run && Number(year) - Number(run.at(-1)) === 1) run.push(year)
        else runs.push([year])
    }
    const texts = runs.flatMap((run) => (run.length > 2 ? [`${run[0]} a ${run.at(-1)}`] : run))
    return joinWithAnd(texts) + (lastMonth < 12 ? `, até ${MONTHS[lastMonth - 1]}` : "")
}

export function titleCase(text: string) {
    if (text !== text.toUpperCase()) return text
    return text
        .toLowerCase()
        .split(" ")
        .map((word, i) =>
            i && LOWERCASE_WORDS.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ")
}
