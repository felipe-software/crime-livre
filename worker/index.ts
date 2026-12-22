interface Env {
    ASSETS: { fetch: typeof fetch }
}

const TILE = /^\/map\/[^/]+\/(setores|municipios|bairros)\/.+\.pbf$/
const EMPTY_TILE = {
    "Content-Type": "application/x-protobuf",
    "Cache-Control": "public, max-age=86400"
}

export default {
    fetch(request: Request, { ASSETS }: Env) {
        const { pathname } = new URL(request.url)
        return TILE.test(pathname)
            ? new Response(null, { headers: EMPTY_TILE })
            : ASSETS.fetch(request)
    }
}
