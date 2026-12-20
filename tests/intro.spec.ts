import { expect, test } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`The signature T travels to the header at ${width}px and plays once`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-intro", "play");
    const letter = page.locator(".site-header .signature-t");
    await expect(letter).toBeVisible();
    await page.waitForFunction(() => {
      const t = document.querySelector(".site-header .signature-t")!;
      return Number(t.getAnimations()[0]?.currentTime) > 400;
    });
    await page.screenshot({ path: info.outputPath("intro.png") });
    await page.waitForFunction(() => {
      const t = document.querySelector(".site-header .signature-t")!;
      return Number(t.getAnimations()[0]?.currentTime) > 1380;
    });
    const centered = await letter.boundingBox();
    expect(centered).not.toBeNull();
    expect(centered!.x + centered!.width / 2).toBeCloseTo(width / 2, 0);
    expect(centered!.y + centered!.height / 2).toBeCloseTo(425, 0);
    await expect(page.locator(".intro")).toBeHidden();
    const end = await letter.boundingBox();
    const word = await page.locator(".site-header .brand-name").boundingBox();
    expect(end!.x + end!.width).toBeCloseTo(word!.x + word!.width, 0);
    await page.screenshot({ path: info.outputPath("home.png") });

    await page.reload();
    await expect(page.locator(".intro")).toBeHidden();
    await page.getByRole("button", { name: "Replay intro" }).click();
    await page.getByRole("button", { name: "Skip intro" }).click();
    await expect(page.locator(".intro")).toBeHidden();
    await expect(letter).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("Reduced motion opens directly on the homepage", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".intro")).toBeHidden();
  await expect(page.locator(".site-header .signature-t")).toBeVisible();
  await expect(page.locator("[data-replay]")).toBeHidden();
});
