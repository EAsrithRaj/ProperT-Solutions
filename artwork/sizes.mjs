// Prepare responsive static files without an image server. The originals remain untouched.
import { readdir, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const local = (path) => fileURLToPath(new URL("../" + path, import.meta.url));
const widths = [256, 420, 640, 800, 1024, 1280, 1600];
const sizes = {};
for (const folder of ["images", "scene"]) {
  await mkdir(local("public/small/" + folder), { recursive: true });
  for (const file of (await readdir(local("public/" + folder)))
    .filter((file) => file.endsWith(".webp"))
    .sort()) {
    const path = `/${folder}/${file}`;
    const input = sharp(local("public" + path));
    const { width } = await input.metadata();
    sizes[path] = width;
    for (const size of widths) {
      if (size >= width) continue;
      const quality = folder === "images" ? 84 : 90;
      await input
        .clone()
        .resize({ width: size })
        .webp({ quality, effort: 5, smartSubsample: true })
        .toFile(local(`public/small${path.replace(".webp", "." + size + ".webp")}`));
    }
  }
}
await writeFile(local("src/image-widths.json"), JSON.stringify({ widths, sizes }, null, 2) + "\n");
for (const [file, width] of [
  ["sun", 136],
  ["architecture", 208],
]) {
  await sharp(local(`public/brand/${file}.png`))
    .resize({ width })
    .webp({ lossless: true, effort: 6 })
    .toFile(local(`public/brand/${file}.webp`));
}
const sun = await sharp(local("public/brand/sun.png")).resize({ width: 355 }).toBuffer();
const silhouette = await sharp(local("public/brand/architecture.png")).resize({ width: 569 }).toBuffer();
const symbol = await sharp({ create: { width: 580, height: 580, channels: 4, background: "#00000000" } })
  .composite([
    { input: sun, left: 112, top: 0 },
    { input: silhouette, gravity: "south" },
  ])
  .png()
  .toBuffer();
await sharp(symbol).resize(96).png().toFile(local("public/brand/icon.png"));
