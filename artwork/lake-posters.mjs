// Capture only the transparent WebGL canvas with the model at rest.
// The headline and orange sun remain HTML/CSS in the fallback as well.
import { chromium } from "@playwright/test";
import { join } from "node:path";
import sharp from "sharp";
import { loadExport, origin, root } from "../scripts/preview-page.mjs";

const siteURL = process.env.SITE_URL;
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [name, width, height, pixelWidth] of [
    ["lake", 1440, 900, 1640],
    ["lake-wide", 2010, 888, 2010],
    ["lake-tablet", 820, 1050, 1200],
    ["lake-mobile", 390, 844, 780],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
    try {
      if (!siteURL) await loadExport(page, { scripts: true });
      await page.addInitScript(() => sessionStorage.setItem("propert.intro", "seen"));
      await page.goto(siteURL || origin);
      const scene = page.locator(".hero-scene canvas");
      await page.locator('.hero-stage[data-live="true"]').waitFor({ timeout: 20000 });
      await page.locator(".motion-toggle").evaluate((button) => button.click());
      // Keep the actual camera and canvas size, with the page underneath removed.
      await page.addStyleTag({
        content: `
          html, body, .hero { background: transparent !important; }
          .hero-sun, .hero-grid > h1, .hero-content, .hero-print, .hero-base,
          .hero-location, .motion-toggle { visibility: hidden !important; }
          .hero-scene { opacity: 1 !important; transition: none !important; }
        `,
      });
      const capture = await scene.screenshot({ omitBackground: true });
      const { channels } = await sharp(capture).stats();
      if (channels.length !== 4 || channels[3].min !== 0 || channels[3].max < 250) {
        throw new Error("The canvas must contain both a transparent sky and a visible monument.");
      }
      const { size } = await sharp(capture)
        .resize(pixelWidth)
        .webp({ quality: 89, alphaQuality: 99, smartSubsample: true })
        .toFile(join(root, "public", "scene", name + ".webp"));
      console.log(name, size, "bytes");
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
