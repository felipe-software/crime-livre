import type { NextConfig } from "next"

import { PHASE_DEVELOPMENT_SERVER } from "next/constants"

const TILES = "/map/:folder/:layer(setores|municipios|bairros)/:tile*"

const development: NextConfig = {
    devIndicators: false,
    async redirects() {
        return [
            { source: "/mapa.html", destination: "/", permanent: false },
            { source: "/index.html", destination: "/relatorios.html", permanent: false }
        ]
    },
    async rewrites() {
        return {
            beforeFiles: [],
            afterFiles: [],
            fallback: [{ source: TILES, destination: "/map/brasil/vazio.pbf" }]
        }
    },
    async headers() {
        return [
            {
                source: TILES,
                headers: [
                    { key: "Content-Type", value: "application/x-protobuf" },
                    { key: "Content-Encoding", value: "gzip" }
                ]
            }
        ]
    }
}

const production: NextConfig = { output: "export" }

export default (phase: string) => (phase === PHASE_DEVELOPMENT_SERVER ? development : production)
