// Run with node scripts/generate-lens.mjs when changing the hero's corner radius.
// Red and green store horizontal and vertical sampling offsets for feDisplacementMap.
import sharp from "sharp";

const size = 640;
const radius = .16;
const bevel = .075;
const scale = .38;
const data = Buffer.alloc(size * size * 3);
const encode = offset => Math.round(255 * (.5 - offset / scale));

for (let i = 0; i < size * size; i++) {
  const x = (i % size + .5) / size - .5;
  const y = (Math.floor(i / size) + .5) / size - .5;

  // The distance to the rounded square determines the curved edge of the lens.
  const nx = Math.max(0, Math.abs(x) - (.5 - radius));
  const ny = Math.max(0, Math.abs(y) - (.5 - radius));
  const length = Math.hypot(nx, ny);
  const edge = Math.max(0, 1 - Math.max(0, radius - length) / bevel);
  const bend = .079 * edge ** 2.2;
  const normalX = Math.sign(x) * nx / (length || 1);
  const normalY = Math.sign(y) * ny / (length || 1);

  // A shallow convex centre, with stronger refraction along the bevel.
  const zoom = .158 - .16 * (x * x + y * y);
  const shiftX = x * zoom + bend * (normalX * (1 - 1.12 * y * y) + y * .38);
  // Keep the horizontal join between the two rows of photos in the headline's line gap.
  const shiftY = y * zoom + bend * (normalY + x * .64) + .062 - .064 * edge;
  data[i * 3] = encode(shiftX);
  data[i * 3 + 1] = encode(shiftY);
  // The blue channel masks a second, more steeply bent reflection of the live scene.
  data[i * 3 + 2] = Math.round(255 * (.67 * Math.exp(-(((edge - .72) / .17) ** 2)) + .28 * edge ** 4));
}

await sharp(data, { raw: { width: size, height: size, channels: 3 } })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile("public/images/hero/glass-lens.png");
