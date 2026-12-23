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
  { intent: "sell", url: "/list-your-property/", link: "Submit Property Enquiry", expected: "287.5 sq yd" },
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
    if (intent === "sell") {
      await expect(page).toHaveURL("/contact/?intent=sell");
      await expect(page.getByRole("link", { name: "Sell property", exact: true })).toHaveAttribute("aria-current", "page");
    }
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
      for (const option of ["Sale", "Rent", "Lease"]) await expect(form.getByRole("checkbox", { name: option, exact: true })).toBeVisible();
      await form.getByRole("checkbox", { name: "Sale", exact: true }).check();
      await form.getByRole("checkbox", { name: "Rent", exact: true }).check();
      await form.getByRole("checkbox", { name: "Lease", exact: true }).check();
      await page.getByLabel("Property type").selectOption("farmhouses");
      await page.getByLabel("Locality").fill("Nagole");
      await page.getByLabel("Approx. area").fill("287.5");
      await page.getByLabel("Unit").selectOption("sq yd");
    }
    await expect(form.locator("[required]")).toHaveCount(2);
    await form.getByRole("button", { name: "Review draft" }).click();
    await expect(form.getByLabel("Full Name")).toBeFocused();
    await form.getByLabel("Full Name").fill("  ");
    await form.getByLabel("Phone Number").fill("+91 (90000) 00000");
    await form.getByRole("button", { name: "Review draft" }).click();
    await expect(form.getByLabel("Full Name")).toBeFocused();
    await form.getByLabel("Full Name").fill("Test reader");
    await form.getByLabel("Phone Number").fill("  ");
    await form.getByRole("button", { name: "Review draft" }).click();
    await expect(form.getByLabel("Phone Number")).toBeFocused();
    await form.getByLabel("Phone Number").fill("+91 (90000) 00000");
    await form.getByLabel("Email address", { exact: true }).fill("invalid");
    await form.getByRole("button", { name: "Review draft" }).click();
    await expect(form.getByLabel("Email address", { exact: true })).toBeFocused();
    await form.getByLabel("Email address", { exact: true }).fill("");
    await form.locator("textarea").fill(marker);
    await form.getByRole("button", { name: "Review draft" }).click();
    const text = page.getByLabel("Enquiry draft");
    await expect(page.getByText("Nothing has been sent.")).toBeVisible();
    await checkDestination();
    const draft = await text.inputValue();
    expect(draft).toContain(marker);
    expect(draft).toContain(expected);
    expect(draft).toContain("Phone — +91 (90000) 00000");
    if (intent === "sell") expect(draft).toContain("Transaction types — Sale, Rent, Lease");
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
    await expect(form.getByLabel("Full Name")).toHaveValue("");
    await expect(form.getByLabel("Phone Number")).toHaveValue("");
    await form.getByLabel("Full Name").fill("Test reader");
    await form.getByLabel("Phone Number").fill("+44 20 1234 5678");
    await form.getByRole("button", { name: "Review draft" }).click();
    expect(await page.getByLabel("Enquiry draft").inputValue()).toContain("Phone — +44 20 1234 5678");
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

for (const width of [1440, 390]) {
  test(`Owner CTA and Contact tabs preserve enquiry selection at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/list-your-property/");
    await expect(page.locator("form")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Ready to discuss your property?" })).toBeVisible();
    await page.getByRole("link", { name: "Prepare owner enquiry" }).click();
    await page.getByRole("link", { name: "Submit Property Enquiry", exact: true }).click();
    await expect(page).toHaveURL("/contact/?intent=sell");

    const tabs = page.getByRole("navigation", { name: "Enquiry type" });
    const active = tabs.locator('[aria-current="page"]');
    await expect(active).toHaveText("Sell property");
    await expect(page.getByRole("checkbox", { name: "Lease" })).toBeVisible();
    await expect(page.locator(".enquiry-form")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);

    for (const [label, path] of [
      ["General enquiry", "/contact/"],
      ["Buy or invest", "/contact/?intent=buy"],
      ["Property services", "/contact/?intent=service"],
      ["Sell property", "/contact/?intent=sell"],
    ]) {
      await tabs.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(active).toHaveText(label);
      await expect(page.getByRole("form", { name: label })).toBeVisible();
    }
    await page.goBack();
    await expect(active).toHaveText("Property services");
    await page.goForward();
    await expect(active).toHaveText("Sell property");
    await page.reload();
    await expect(active).toHaveText("Sell property");
    await page.goto("/contact/?type=sell");
    await expect(active).toHaveText("Sell property");
    await expect(page.getByRole("checkbox", { name: "Rent" })).toBeVisible();
    await page.goto("/contact/");
    await expect(active).toHaveText("General enquiry");
  });
}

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
  await page.getByLabel("Full Name").fill("Test reader");
  await page.getByLabel("Phone Number").fill("90000 00000");
  await page.getByLabel("Email address", { exact: true }).fill("test@example.com");
  await page.getByLabel("Your question").fill("Question requiring a follow-up");
  await page.getByRole("button", { name: "Review draft" }).click();
  expect(await page.getByLabel("Enquiry draft").inputValue()).toContain("Email — test@example.com");
  await page.getByRole("button", { name: "Copy draft" }).click();
  await expect(page.getByRole("status")).toContainText("device’s Copy command");
  await expect(page.getByLabel("Enquiry draft")).toBeFocused();
});

test("Reopening or clearing a draft restores initial focus without stealing later focus", async ({
  page,
}) => {
  await page.goto("/contact/?intent=sell");
  const form = page.locator(".enquiry-form");
  const fillAndReview = async () => {
    await form.getByLabel("Full Name").fill("Test reader");
    await form.getByLabel("Phone Number").fill("+91 90000 00000");
    await form.getByRole("button", { name: "Review draft" }).click();
    await expect(page.getByRole("heading", { name: "Review your draft" })).toBeFocused();
  };

  await fillAndReview();
  await page.getByRole("button", { name: "Edit details" }).click();
  await expect(form.getByLabel("Full Name")).toBeFocused();

  await form.getByRole("button", { name: "Review draft" }).click();
  await expect(page.getByRole("heading", { name: "Review your draft" })).toBeFocused();
  await page.getByRole("button", { name: "Clear draft" }).click();
  await expect(form.getByLabel("Full Name")).toBeFocused();

  // Simulate moving to Phone Number on the exact commit that mounts the form back.
  await fillAndReview();
  await page.evaluate(() => {
    const panel = document.querySelector(".contact-panel") ?? document.body;
    const observer = new MutationObserver(() => {
      const phone = document.querySelector<HTMLInputElement>('input[type="tel"]');
      if (phone) {
        phone.focus();
        observer.disconnect();
      }
    });
    observer.observe(panel, { childList: true, subtree: true });
  });
  await page.getByRole("button", { name: "Clear draft" }).click();
  await expect(form.getByLabel("Phone Number")).toBeFocused();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await expect(form.getByLabel("Phone Number")).toBeFocused();
  await page.keyboard.type("+44 20 1234 5678");
  await expect(form.getByLabel("Full Name")).toHaveValue("");
  await expect(form.getByLabel("Phone Number")).toHaveValue("+44 20 1234 5678");
});
