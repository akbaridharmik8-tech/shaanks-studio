import {writeFile} from "node:fs/promises";

const folder = "1u0UrJG4O8S6p03HYLnAeUmiQ6LCE2jfl";
const response = await fetch("https://drive.google.com/embeddedfolderview?id=" + folder, {signal: AbortSignal.timeout(30000)});
if (!response.ok) throw Error("Drive unavailable");
const html = await response.text();
if (!html.includes('class="flip-entries"')) throw Error("Public folder listing unavailable");
const ids = new Set();
for (const item of html.split('class="flip-entry"').slice(1)) {
  const id = item.match(/id="entry-([\w-]{10,100})"/)?.[1];
  if (id && /\/type\/image\/(png|jpeg|webp|avif|gif|heic|bmp|tiff)"/.test(item)) ids.add(id);
}
console.log(ids.size, "public images");
await writeFile("lib/gallery.json", JSON.stringify([...ids], null, 2) + "\n");
