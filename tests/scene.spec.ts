import { test, expect, type Page } from "@playwright/test";
import sharp from "sharp";

async function expectHeadlineOcclusion(page: Page) {
  const hero = page.locator(".hero");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveText("Beyond Properties.Towards Possibilities.");
  const heroBounds = (await hero.boundingBox())!;
  const bounds = (await heading.boundingBox())!;
  // Sample the center of the italic line where the statue crosses its glyphs.
  const crop = {
    left: Math.floor(heroBounds.width * .46),
    top: Math.floor(bounds.y - heroBounds.y + bounds.height * .52),
    width: Math.floor(heroBounds.width * .10),
    height: Math.floor(bounds.height * .48),
  };
  async function pixels() {
    return sharp(await hero.screenshot({ scale: "css" })).extract(crop).removeAlpha().raw().toBuffer();
  }
  const front = await pixels();
  const art = hero.locator(".hero-art");
  await art.evaluate((node) => (node.style.visibility = "hidden"));
  try {
    const text = await pixels();
    let occluded = 0;
    for (let i = 0; i < front.length; i += 3) {
      if (text[i] < 65 && front[i] - text[i] > 45) occluded++;
    }
    expect(occluded).toBeGreaterThan(8);
  } finally {
    await art.evaluate((node) => node.style.removeProperty("visibility"));
  }
  expect(await heading.evaluate((node) => {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(node);
    selection?.removeAllRanges();
    selection?.addRange(range);
    const selected = selection?.toString();
    selection?.removeAllRanges();
    return selected;
  })).toMatch(/Beyond Properties\..*Towards Possibilities\./s);
}

for (const width of [1440, 390]) {
  test(`Rendered diorama responds to input at ${width}px`, async ({ page }, info) => {
    await page.addInitScript(() => sessionStorage.setItem("propert.intro", "seen"));
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
      if (message.type() === "warning") {
        if (message.text().includes("smaller than the viewport rect")) errors.push(message.text());
        console.log(message.text().slice(0, 240));
      }
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: width > 800 ? 900 : 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".hero-print")).toBeVisible();
    await page.screenshot({ path: info.outputPath("poster.png") });
    await expect(page.locator(".hero-stage"), errors.join("\n")).toHaveAttribute("data-live", "true", {
      timeout: 17000,
    });
    await page.waitForTimeout(700);
    await page.screenshot({ path: info.outputPath("scene.png") });
    const canvas = page.locator(".hero-scene canvas");
    const rect = (await canvas.boundingBox())!;
    // Anchor the comparison over the left-bank reflection, away from the figure.
    const water = {
      x: Math.ceil(rect.x + rect.width * .22),
      y: Math.ceil(rect.y + rect.height * .84),
      width: Math.floor(rect.width * .10),
      height: Math.floor(rect.height * .08),
    };
    const stillWater = await page.screenshot({ clip: water, scale: "css" });
    await page.waitForTimeout(180);
    expect(stillWater.equals(await page.screenshot({ clip: water, scale: "css" }))).toBe(false);
    await page.mouse.move(rect.x + rect.width * 0.89, rect.y + rect.height * 0.23);
    await page.waitForTimeout(900);
    const right = await canvas.screenshot({ path: info.outputPath("right.png"), scale: "css" });
    await page.mouse.move(rect.x + rect.width * 0.1, rect.y + rect.height * 0.82);
    await page.waitForTimeout(950);
    const left = await canvas.screenshot({ path: info.outputPath("left.png"), scale: "css" });
    // Restrict comparison to the upper statue so animated water cannot pass it.
    const statue = {
      left: Math.floor(rect.width * .47),
      top: Math.floor(rect.height * .14),
      width: Math.floor(rect.width * .06),
      height: Math.floor(rect.height * .40),
    };
    const detail = (frame: Buffer) => sharp(frame).extract(statue).raw().toBuffer();
    expect((await detail(right)).equals(await detail(left))).toBe(false);
    await page.getByRole("button", { name: "Pause scene motion" }).click();
    await page.waitForTimeout(250);
    const still = await canvas.screenshot();
    await page.waitForTimeout(400);
    expect(still.equals(await canvas.screenshot())).toBeTruthy();
    await expectHeadlineOcclusion(page);
    await page.getByRole("button", { name: "Play scene motion" }).click();
    await page.waitForTimeout(350);
    expect(still.equals(await canvas.screenshot())).toBeFalsy();
    expect(errors).toEqual([]);
  });
}

test("A disabled WebGL context leaves the static render and content visible", async ({ page }, info) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("propert.intro", "seen");
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  await expect(page.locator(".hero-print")).toBeVisible();
  expect(
    await page.locator(".hero-print").evaluate(async (el: HTMLImageElement) => {
      await el.decode();
      return el.naturalWidth >= el.clientWidth * 0.95;
    }),
  ).toBeTruthy();
  await expect(page.locator(".hero-scene canvas")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expectHeadlineOcclusion(page);
  await page.screenshot({ path: info.outputPath("fallback.png") });
});
