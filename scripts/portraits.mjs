import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";

const dir = "public/images/carousel";
for (const file of await readdir(dir)) {
  if (!file.endsWith(".png")) continue;
  const input = dir + "/" + file;
  const base = input.slice(0, -4);
  const modified = Math.max((await stat(input)).mtimeMs, (await stat(new URL(import.meta.url))).mtimeMs);
  for (const width of [400, 640, 960]) {
    const output = base + "-" + width + ".avif";
    if ((await stat(output).catch(() => null))?.mtimeMs > modified) continue;
    await sharp(input).resize({ width, withoutEnlargement: true }).avif({ quality: 50, effort: 4 }).toFile(output);
  }
  await sharp(input).webp({ quality: 85, smartSubsample: true }).toFile(base + ".webp");
}
