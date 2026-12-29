import sharp from "sharp";
import { readdir } from "node:fs/promises";

const dir = "public/images/carousel";
for (const file of await readdir(dir)) {
  if (!file.endsWith(".png")) continue;
  const source = sharp(dir + "/" + file);
  await source.webp({ quality: 88, smartSubsample: true }).toFile(dir + "/" + file.replace(".png", ".webp"));
}
