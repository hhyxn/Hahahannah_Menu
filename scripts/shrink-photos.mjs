// Makes the photos smaller so the published site loads quickly on phones.
// It overwrites files, so it is meant for the temporary copy GitHub builds from.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const folder = process.argv[2];
if (!folder) throw new Error("Usage: node scripts/shrink-photos.mjs <folder>");

for (const name of await readdir(folder, { recursive: true })) {
  if (!/\.(jpe?g|png|webp)$/i.test(name)) continue;

  const file = path.join(folder, name);
  const original = await readFile(file);
  const smaller = await sharp(original)
    .rotate() // keeps phone photos the right way up
    .resize({ width: 900, height: 1200, fit: "inside", withoutEnlargement: true })
    .toBuffer();

  if (smaller.length < original.length) await writeFile(file, smaller);
}
