import type { RecordList } from "@lib/types"

export function RecordRows({ list: { title, rows, isCut } }: { list: RecordList }) {
    return (
        <>
            {title && <p className="mt-1 text-xs font-medium">{title}</p>}
            <ul
                tabIndex={0}
                aria-label="Registros"
                className="-mr-2 max-h-[min(220px,24vh)] overflow-y-auto overscroll-contain pr-2"
            >
                {rows.map(({ when, detail }) => (
                    <li key={`${when}|${detail}`} className="border-t py-1.5">
                        {when}
                        <span className="block text-xs text-muted-foreground">{detail}</span>
                    </li>
                ))}
                {isCut && (
                    <li className="border-t py-1.5 text-muted-foreground">
                        Mostrando os 100 mais recentes.
                    </li>
                )}
            </ul>
        </>
    )
}
