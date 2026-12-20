// Photograph the resting WebGL scene with its actual sun, water and camera.
// This keeps the first paint aligned with the first interactive frame.
import { chromium } from "@playwright/test";
import { join } from "node:path";
import sharp from "sharp";
import { loadExport, origin, root } from "../scripts/preview-page.mjs";

const width = 1920;
const height = 1350;
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await loadExport(page, { scripts: true });
  await page.addInitScript(() => sessionStorage.setItem("propert.intro", "seen"));
  await page.goto(origin);
  await page.addStyleTag({
    content: `
      html, body, main, .hero { background:transparent !important; }
      .hero, .hero-grid { display:block; padding:0; margin:0; overflow:visible; }
      .hero-stage { position:absolute; inset:0; width:100vw; height:100vh; }
      .hero-art { width:100%; margin:0; }
      .hero-scene { opacity:1 !important; transition:none !important; }
      .hero-art::before, .hero-print, .hero-base, .hero-content, .motion-toggle,
      .site-header, main > :not(.hero), .site-footer { display:none; }
    `,
  });
  await page.locator('.hero-stage[data-live="true"]').waitFor({ timeout: 20000 });
  const canvas = page.locator(".hero-scene canvas");
  await page.waitForFunction(() => document.querySelector(".hero-scene canvas")?.width >= innerWidth);
  await page.locator(".motion-toggle").evaluate((button) => button.click());
  const frame = await canvas.screenshot({ omitBackground: true });
  const renderer = sharp(frame);
  const { channels } = await renderer.stats();
  if (channels.length !== 4 || channels[3].min !== 0 || channels[3].max !== 255) {
    throw Error("Missing scene or transparent background. The current poster was left in place.");
  }
  const info = await renderer
    .resize(width, height)
    .webp({ quality: 92, effort: 6, smartSubsample: true })
    .toFile(join(root, "public", "scene", "hyderabad.webp"));
  console.log("WebGL poster ready", info.width, info.height, info.size);
} finally {
  await browser.close();
}
