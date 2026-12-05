import { readFile, writeFile } from "node:fs/promises";

const [src] = process.argv.slice(2);
if (!src) {
    console.error("usage: node scripts/reduce-world.mjs <path/to/world-*.json>");
    process.exit(1);
}

const world = JSON.parse(await readFile(src, "utf8"));
const rows = world.f
    .map(({ id, n, k, s, ct, sr}) => ({ id, n, k, s, ct, sr})) // drops geometry
    .sort((a, b) => a.id.localeCompare(b.id));

const body = rows.map((r) => " " + JSON.stringify(r)).join(",\n");
await writeFile("scripts/src/farflung-world.json", `[\n${body}\n]\n`);
console.log(`wrote ${rows.length} entries to scripts/src/farflung-world.json`);