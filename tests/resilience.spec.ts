import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, nodes }) => [id, nodes.map((node) => [node.target, node.failureSummary])]),
  ).toEqual([]);
}

async function openScene(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("propert.intro", "seen"));
  await page.goto("/");
  await expect(page.locator(".hero-stage")).toHaveAttribute("data-live", "true", { timeout: 17000 });
  await expect(page.locator(".motion-toggle")).toHaveCSS("opacity", "1");
}

test("The first letter turns orange and the rest disappear before it travels", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-intro", "play");
  const frames = await page.evaluate(() => {
    const letter = document.querySelector<SVGSVGElement>(".site-header .signature-t")!;
    const rest = document.querySelector(".intro-rest")!;
    const motions = [letter, rest].flatMap((el) => el.getAnimations());
    function at(ms: number) {
      for (const motion of motions) {
        motion.pause();
        motion.currentTime = ms;
      }
      const { left, width } = letter.getBoundingClientRect();
      return {
        color: getComputedStyle(letter).color,
        opacity: getComputedStyle(rest).opacity,
        x: left + width / 2,
      };
    }
    return [at(300), at(700), at(725), at(1000), at(1660)];
  });
  expect(frames[0].color).toBe("rgb(32, 32, 30)");
  expect(frames[1].opacity).toBe("1");
  expect(frames[2].color).toBe("rgb(237, 101, 39)");
  // The ELANGANA fade-out starts at 700 ms, 25 ms before the orange transition finishes at 725 ms.
  expect(Number(frames[2].opacity)).toBeGreaterThan(0.99);
  expect(frames[3].opacity).toBe("0");
  expect(frames[3].x).toBeCloseTo(frames[0].x, 0);
  expect(frames[4].x).toBeCloseTo(page.viewportSize()!.width / 2, 0);
  await page.keyboard.press("Escape");
  await expect(page.locator(".intro")).toBeHidden();
  await expect(page.getByRole("button", { name: "Replay intro" })).toHaveCount(0);
  await page.evaluate(() => sessionStorage.removeItem("propert.intro"));
  await page.reload();
  await expect(page.locator(".intro")).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.locator(".intro")).toBeHidden();
});

for (const fault of ["storage", "animation"] as const) {
  test(`Blocked ${fault} access cannot trap a visitor in the intro`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript((fault) => {
      if (fault === "storage")
        Object.defineProperty(window, "sessionStorage", {
          get() {
            throw new DOMException("Unavailable", "SecurityError");
          },
        });
      else {
        const animate = Element.prototype.animate;
        Element.prototype.animate = function (...args) {
          if (this.classList.contains("signature-t")) throw new Error("Animation disabled");
          return animate.apply(this, args);
        };
      }
    }, fault);
    await page.goto("/");
    await expect(page.locator(".intro")).toBeHidden();
    await expect(page.locator(".site-header .signature-t")).toHaveCSS("opacity", "1");
    if (fault === "animation") await expect(page.locator("[data-replay]")).toBeHidden();
    await page.getByRole("link", { name: "Explore Properties", exact: true }).click();
    await expect(page).toHaveURL("/properties/");
    expect(errors).toEqual([]);
  });
}

test("Data saver and reduced motion avoid fetching the 3D model", async ({ browser, baseURL }) => {
  for (const saveData of [true, false]) {
    const page = await browser.newPage({ baseURL, reducedMotion: saveData ? "no-preference" : "reduce" });
    const models: string[] = [];
    page.on("request", (r) => {
      if (r.url().endsWith(".glb")) models.push(r.url());
    });
    await page.addInitScript((saveData) => {
      sessionStorage.setItem("propert.intro", "seen");
      if (saveData) Object.defineProperty(navigator, "connection", { value: { saveData: true } });
    }, saveData);
    await page.goto("/");
    await expect(page.locator("[data-replay]")).toHaveCount(0);
    await expect(page.locator(".hero-print")).toHaveCSS("opacity", "1");
    await expect(page.locator(".hero-scene")).toHaveCount(0);
    expect(models).toEqual([]);
    await page.close();
  }
});

test("A broken model keeps the poster visible and a return visit can recover", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.addInitScript(() => sessionStorage.setItem("propert.intro", "seen"));
  await page.route(
    "**/hyderabad.glb",
    (route) => route.fulfill({ status: 200, contentType: "model/gltf-binary", body: "Damaged model" }),
    { times: 1 },
  );
  const result = page.waitForResponse("**/hyderabad.glb");
  await page.goto("/");
  await result;
  await expect(page.locator(".hero-scene")).toHaveCount(0);
  await expect(page.locator(".hero-print")).toHaveCSS("opacity", "1");
  await page.getByRole("link", { name: "Explore Properties", exact: true }).click();
  await expect(page).toHaveURL("/properties/");
  await page.locator(".site-header .brand-link").click();
  await expect(page.locator(".hero-stage")).toHaveAttribute("data-live", "true", { timeout: 17000 });
  expect(errors).toEqual([]);
});

test("Losing the WebGL context after startup restores the poster", async ({ page }) => {
  await openScene(page);
  const canvas = page.locator(".hero-scene canvas");
  await canvas.evaluate((el: HTMLCanvasElement) => {
    const extension = el.getContext("webgl2")?.getExtension("WEBGL_lose_context");
    if (extension) extension.loseContext();
    else el.dispatchEvent(new Event("webglcontextlost"));
  });
  await expect(page.locator(".hero-stage")).toHaveAttribute("data-live", "false");
  await expect(page.locator(".hero-print")).toHaveCSS("opacity", "1");
  await expect(canvas).toHaveCount(0);
  await expect(page.locator(".motion-toggle")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("Scene control remains clickable on short and wide screens", async ({ page }) => {
  await openScene(page);
  for (const [width, height] of [
    [1440, 768],
    [1280, 720],
    [1366, 650],
    [1920, 900],
    [768, 1024],
    [390, 844],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.locator(".motion-toggle").click({ trial: true });
    await expect(page.locator("[data-replay]")).toHaveCount(0);
  }
});

test("Interactive states remain accessible in the scene, menu and draft review", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openScene(page);
  await audit(page);
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await audit(page);
  await page.getByRole("navigation", { name: "Main", exact: true }).getByText("Contact Us").click();
  await page.getByLabel("Full Name").fill("Test reader");
  await page.getByLabel("Phone Number").fill("+91 90000 00000");
  await page.getByLabel("Your question").fill("Please tell me about office visits.");
  await page.getByRole("button", { name: "Review draft" }).click();
  await expect(page.getByRole("heading", { name: "Review your draft" })).toBeFocused();
  await audit(page);
});

test("Without JavaScript the phone layout still exposes navigation, content and the office", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/");
  await expect(page.locator(".hero-print")).toBeVisible();
  await expect(page.locator("[data-replay]")).toBeHidden();
  await expect(page.locator(".intro")).toBeHidden();
  const nav = page.getByRole("navigation", { name: "Main", exact: true });
  await expect(nav).toBeVisible();
  await nav.getByText("List Your Property").click();
  await expect(page.locator(".owner-cta")).toContainText("Ready to discuss your property?");
  await expect(page.getByRole("button", { name: "Review draft" })).toHaveCount(0);
  await page.getByRole("link", { name: "Submit Property Enquiry" }).click();
  await expect(page).toHaveURL("/contact/?intent=sell");
  await expect(page.locator(".office")).toContainText("Nagole");
  await expect(page.locator(".contact-panel")).toContainText("enable JavaScript");
  await page.close();
});
