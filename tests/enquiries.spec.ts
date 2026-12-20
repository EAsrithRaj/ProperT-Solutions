import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { contact } from "../src/content/contact";
import { categories } from "../src/content/properties";
import { services } from "../src/content/services";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  // Exercise the clipboard path without replacing the user's clipboard.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(text: string) {
          Object.assign(window, { copiedDraft: text });
        },
      },
    });
  });
});

const cases = [
  { intent: "buy", url: "/properties/open-plots/", link: "Enquire about open plots", expected: "Open Plots" },
  {
    intent: "service",
    url: "/services/property-advisory/",
    link: "Enquire about this service",
    expected: "Property Advisory",
  },
  { intent: "sell", url: "/list-your-property/", link: "Prepare owner enquiry", expected: "287.5 sq yd" },
  { intent: "general", url: "/contact/", link: "", expected: "General enquiry" },
] as const;

for (const { intent, url, link, expected } of cases) {
  test(`${intent} draft stays on device through review, copy, download, edit and clear`, async ({ page }) => {
    const leaks: string[] = [];
    const errors: string[] = [];
    const marker = "EnquiryExample-PRIVATE-67";
    page.on("request", (r) => {
      if (r.url().includes(marker) || r.postData()?.includes(marker)) leaks.push(r.url());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text().slice(0, 240));
    });
    if (intent === "service" || intent === "sell") await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(url);
    if (link) await page.getByRole("link", { name: link, exact: true }).click();
    const form = page.locator(".enquiry-form");
    await expect(form).toBeVisible();
    async function checkDestination() {
      const destination = contact.forms[intent];
      if (destination) {
        const link = page.getByRole("link", { name: "Open enquiry form" });
        await expect(link).toHaveAttribute("href", destination);
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
        await expect(link).toHaveAttribute("target", "_blank");
      } else {
        await expect(page.getByText("Enquiry form link pending")).toBeVisible();
        await expect(page.getByRole("link", { name: "Open enquiry form" })).toHaveCount(0);
      }
    }
    await checkDestination();
    if (contact.phone)
      await expect(page.locator('.office a[href^="tel:"]')).toHaveAttribute(
        "href",
        "tel:" + contact.phone.replace(/[^\d+]/g, ""),
      );
    else await expect(page.getByText("Number pending")).toBeVisible();
    if (contact.email)
      await expect(page.locator('.office a[href^="mailto:"]')).toHaveAttribute(
        "href",
        "mailto:" + contact.email,
      );
    else await expect(page.getByText("Address pending")).toBeVisible();
    if (intent === "sell") {
      await page.getByRole("button", { name: "Review draft" }).click();
      await expect(page.locator("select:invalid")).toHaveCount(1);
      await page.getByLabel("Property type").selectOption("farmhouses");
      await page.getByLabel("Locality").fill("Nagole");
      await page.getByLabel("Approx. area").fill("287.5");
      await page.getByLabel("Unit").selectOption("sq yd");
    }
    if (intent === "general") {
      await form.locator("textarea").fill("  ");
      await form.getByRole("button", { name: "Review draft" }).click();
      await expect(form.locator("textarea:invalid")).toHaveCount(1);
    }
    await form.locator("textarea").fill(marker);
    await form.getByLabel("Your name").fill("Test reader");
    await form.getByRole("button", { name: "Review draft" }).click();
    const text = page.getByLabel("Enquiry draft");
    await expect(page.getByText("Nothing has been sent.")).toBeVisible();
    await checkDestination();
    const draft = await text.inputValue();
    expect(draft).toContain(marker);
    expect(draft).toContain(expected);
    await page.getByRole("button", { name: "Copy draft" }).click();
    await expect(page.getByRole("status")).toHaveText("Draft copied to your clipboard.");
    expect(await page.evaluate(() => Reflect.get(window, "copiedDraft"))).toEqual(draft);
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download text" }).click();
    const saved = await download;
    expect(saved.suggestedFilename()).toBe(`propert-${intent}-enquiry.txt`);
    expect(await readFile(await saved.path(), "utf8")).toEqual(draft);
    await page.getByRole("button", { name: "Edit details" }).click();
    await expect(form.locator("textarea")).toHaveValue(marker);
    await form.getByRole("button", { name: "Review draft" }).click();
    await page.getByRole("button", { name: "Clear draft" }).click();
    await expect(form.locator("textarea")).toHaveValue("");
    await expect(form.getByLabel("Your name")).toHaveValue("");
    expect(
      await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, document.cookie])),
    ).not.toContain(marker);
    expect(page.url()).not.toContain(marker);
    expect(leaks).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("Every category and service maps to a valid enquiry choice", async ({ page }) => {
  for (const [intent, key, items] of [
    ["buy", "category", categories],
    ["service", "service", services],
  ] as const) {
    for (const { slug } of items) {
      await page.goto(`/contact/?intent=${intent}&${key}=${slug}`);
      await expect(page.locator(".field-grid select").first()).toHaveValue(slug);
    }
  }
});

test("Unrecognised URL selections are ignored and a blocked clipboard has a manual fallback", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: async () => {
        throw new Error("unavailable");
      },
    });
  });
  await page.goto("/contact/?intent=other&service=invalid");
  await page.getByLabel("Your question").fill("Question requiring a follow-up");
  await page.getByRole("button", { name: "Review draft" }).click();
  await page.getByRole("button", { name: "Copy draft" }).click();
  await expect(page.getByRole("status")).toContainText("device’s Copy command");
  await expect(page.getByLabel("Enquiry draft")).toBeFocused();
});
