// Local lab check, independent of the loading audit. Count frames that really
// draw the landmark in WebGL, rather than every browser animation callback.
import { chromium } from "@playwright/test";

const baseURL = process.env.SITE_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const [width, height, scale] of [
    [1440, 900, 1],
    [390, 844, 3],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: scale,
      hasTouch: width < 800,
      isMobile: width < 800,
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.addInitScript(() => {
      sessionStorage.setItem("propert.intro", "seen");
      const metrics = (window.metrics = { frames: 0, tasks: [], shifts: [], largestPaint: 0 });
      const observe = (type, callback) => {
        new PerformanceObserver((list) => list.getEntries().forEach(callback)).observe({
          type,
          buffered: true,
        });
      };
      observe("longtask", (entry) => metrics.tasks.push(entry.duration));
      observe("layout-shift", (entry) => {
        if (!entry.hadRecentInput) metrics.shifts.push(entry.value);
      });
      observe("largest-contentful-paint", (entry) => (metrics.largestPaint = entry.startTime));
      let dirty = false;
      const original = WebGL2RenderingContext.prototype.drawElements;
      WebGL2RenderingContext.prototype.drawElements = function (...args) {
        if (args[1] > 100000) dirty = true;
        return original.apply(this, args);
      };
      function count() {
        if (dirty) metrics.frames++;
        dirty = false;
        requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    });
    await page.goto(baseURL);
    await page.locator('[data-live="true"]').waitFor({ timeout: 20000 });
    const live = await page.evaluate(() => Math.round(performance.now()));
    await page.waitForTimeout(500);
    const report = await page.evaluate(async () => {
      const { metrics } = window;
      const canvas = document.querySelector(".hero-scene canvas");
      const gl = canvas.getContext("webgl2");
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      async function sample(duration, move = false) {
        const rect = canvas.getBoundingClientRect();
        const initial = performance.now();
        const count = metrics.frames;
        return new Promise((resolve) => {
          function measure(now) {
            const elapsed = now - initial;
            if (move) {
              canvas.dispatchEvent(
                new PointerEvent("pointermove", {
                  clientX: rect.x + rect.width * (0.5 + 0.4 * Math.sin(elapsed * 0.004)),
                  clientY: rect.y + rect.height * (0.5 + 0.3 * Math.cos(elapsed * 0.003)),
                }),
              );
            }
            if (elapsed < duration) requestAnimationFrame(measure);
            else resolve(Number((((metrics.frames - count) * 1000) / elapsed).toFixed(1)));
          }
          requestAnimationFrame(measure);
        });
      }
      const idle = await sample(1800);
      const moving = await sample(3250, true);
      window.scrollTo({ top: innerHeight * 2, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 400));
      const offscreen = await sample(850);
      const requests = performance.getEntriesByType("resource");
      return {
        renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "unknown",
        buffer: [canvas.width, canvas.height],
        fps: { idle, moving, offscreen },
        bytes3D: requests.find((r) => r.name.endsWith(".glb"))?.encodedBodySize,
        layoutShift: metrics.shifts.reduce((sum, v) => sum + v, 0),
        largestPaintMs: metrics.largestPaint,
        longestTaskMs: Math.max(...metrics.tasks, 0),
      };
    });
    console.log({ width, liveMs: live, ...report, errors });
    if (errors.length || !report.fps.moving || report.fps.offscreen) process.exitCode = 1;
    await page.close();
  }
} finally {
  await browser.close();
}
