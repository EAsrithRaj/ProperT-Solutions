// Encode the camera renders into the static site's two illustration slots.
import sharp from "sharp";
import { fileURLToPath } from "node:url";

for (const [render, name] of [
  ["view", "hyderabad"],
  ["about", "telangana"],
]) {
  const input = fileURLToPath(new URL(`./build/${render}.png`, import.meta.url));
  const output = fileURLToPath(new URL(`../public/scene/${name}.webp`, import.meta.url));
  await sharp(input).webp({ quality: 92, effort: 6, smartSubsample: true }).toFile(output);
}
