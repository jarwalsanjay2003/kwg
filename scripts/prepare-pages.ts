import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import emblemAsset from "../src/assets/kwg-emblem.jpg.asset.json";

// Only public browser assets are published, never the server bundle or .env.
const client = ["dist/client", ".output/public"].find((path) => existsSync(`${path}/index.html`));
if (!client) throw new Error("GitHub Pages build did not generate index.html.");
if (!existsSync(`${client}/privacy/index.html`)) throw new Error("Privacy page was not prerendered.");
const output = "dist/pages";
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(client, output, { recursive: true });
// Bundle the existing public artwork so Pages does not depend on Lovable's asset proxy at runtime.
const artwork = await fetch(new URL(emblemAsset.url, "https://alex-bhai-on-top.lovable.app"));
if (!artwork.ok || !artwork.headers.get("content-type")?.startsWith("image/")) {
  throw new Error("Could not download the channel artwork from its existing public host.");
}
await writeFile(`${output}/kwg-emblem.jpg`, new Uint8Array(await artwork.arrayBuffer()));
await writeFile(`${output}/.nojekyll`, "");
// The prerendered root handles unknown paths with the router's existing 404 screen.
await writeFile(`${output}/404.html`, await readFile(`${client}/index.html`));
console.log("GitHub Pages output ready in dist/pages (channel + privacy).");