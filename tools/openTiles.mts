import { cp, glob, readFile, rm, writeFile } from "node:fs/promises"
import { gunzipSync } from "node:zlib"

const SOURCE = "map"
const TARGET = "out/map"

await rm(TARGET, { recursive: true, force: true })
await cp(SOURCE, TARGET, { recursive: true })
for await (const tile of glob(`${TARGET}/**/*.pbf`))
    await writeFile(tile, gunzipSync(await readFile(tile)))
