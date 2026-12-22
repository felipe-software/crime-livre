import type { SourceNote } from "@lib/types"

export function SourceList({ sources }: { sources: SourceNote[] }) {
    if (!sources.length) return null
    return (
        <aside
            aria-label="Fontes em uso no mapa"
            className="absolute bottom-10 left-2 z-10 max-h-[30dvh] w-fit max-w-[calc(100%-1rem)] overflow-y-auto text-source-small text-white sm:bottom-2 sm:max-h-[45dvh] sm:max-w-xl sm:text-source"
        >
            <p className="inline bg-black/75 box-decoration-clone px-1.5 py-0.5">
                {sources.map(({ number, text, url }, i) => (
                    <span key={`${number}-${text}`}>
                        {i > 0 && "; "}
                        <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className="outline-white hover:underline focus-visible:outline-2"
                        >
                            [{number}] {text}
                        </a>
                    </span>
                ))}
            </p>
        </aside>
    )
}
