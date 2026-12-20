import { test, expect } from "@playwright/test";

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
    await page.mouse.move(rect.x + rect.width * 0.89, rect.y + rect.height * 0.23);
    await page.waitForTimeout(900);
    await page.screenshot({ path: info.outputPath("right.png") });
    await page.mouse.move(rect.x + rect.width * 0.1, rect.y + rect.height * 0.82);
    await page.waitForTimeout(950);
    await page.screenshot({ path: info.outputPath("left.png") });
    await page.getByRole("button", { name: "Pause scene motion" }).click();
    await page.waitForTimeout(250);
    const still = await canvas.screenshot();
    await page.waitForTimeout(400);
    expect(still.equals(await canvas.screenshot())).toBeTruthy();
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
  await page.screenshot({ path: info.outputPath("fallback.png") });
});
