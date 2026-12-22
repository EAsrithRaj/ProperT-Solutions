import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import sitemap from "../src/app/sitemap";
import { siteUrl, mainLinks, address } from "../src/content/site";
import { categories } from "../src/content/properties";
import { services } from "../src/content/services";
import { articles } from "../src/content/insights";
import sharp from "sharp";

const paths = sitemap().map((item) => new URL(item.url).pathname);

function monitor(page: Page) {
  const messages: string[] = [];
  page.on("pageerror", (error) => messages.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") messages.push(`${page.url()} · ${message.text().slice(0, 400)}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) messages.push(`${response.status()} ${response.url()}`);
  });
  return messages;
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("The sitemap covers every public route and is advertised to crawlers", async ({ request }) => {
  const index = await request.get("/sitemap.xml");
  const entries = (await index.text()).match(/<loc>([^<]+)<\/loc>/g) || [];
  expect(entries).toHaveLength(29);
  for (const route of paths) expect(entries).toContain(`<loc>${siteUrl}${route}</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain(siteUrl + "/sitemap.xml");
});

test("All shared links include a distinct, readable preview in the exported site", async ({ request }) => {
  const seen = new Set<string>();
  for (const path of paths) {
    const markup = await (await request.get(path)).text();
    const tag = markup.match(/<meta property="og:image" content="([^"]+)"/);
    expect(tag, path).toBeTruthy();
    const url = new URL(tag![1]);
    expect(url.origin).toBe(siteUrl);
    expect(seen.has(url.pathname), path).toBe(false);
    seen.add(url.pathname);
    expect(markup).toContain(`name="twitter:image" content="${url.href}"`);
    expect(markup).toContain('property="og:image:alt"');
    const file = await request.get(url.pathname);
    expect(file.status(), path).toBe(200);
    expect(await sharp(await file.body()).metadata()).toMatchObject({
      format: "jpeg",
      width: 1200,
      height: 630,
    });
  }
});

for (const width of [1440, 390]) {
  test(`Every page renders at ${width}px with images, metadata and reachable links`, async ({ page }) => {
    test.setTimeout(160_000);
    const messages = monitor(page);
    const incoming = new Set<string>();
    const titles = new Set<string>();
    const ids = new Map<string, string[]>();
    const links = new Set<string>();
    let pictures = 0;
    await page.setViewportSize({ width, height: width > 800 ? 900 : 844 });
    for (const path of paths) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      await expect(page.locator("h1"), path).toHaveCount(1);
      await expect(page.locator("main h1")).toBeVisible();
      const title = await page.title();
      expect(title, path).toContain("ProperTsolutions");
      expect(titles.has(title), title).toBe(false);
      titles.add(title);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical!).pathname.replace(/\/$/, ""), path).toBe(path.replace(/\/$/, ""));
      await expect(page.locator('meta[name="description"]')).toHaveCount(1);
      if (path === "/contact/") await expect(page.locator(".contact-composer")).toBeVisible();
      const state = await page.evaluate(async () => {
        await document.fonts.ready;
        const images = Array.from(document.images);
        // Request each visible or lazy source independently, without altering hydrated markup.
        const badImages: string[] = [];
        await Promise.all(
          images.map(async (image) => {
            const probe = new Image();
            probe.src = image.currentSrc || image.src;
            try {
              await probe.decode();
            } catch {
              badImages.push(probe.src);
            }
            if (!probe.naturalWidth || !image.hasAttribute("alt")) badImages.push(probe.src);
          }),
        );
        const bounds = Array.from(document.querySelectorAll("h1,h2,h3,p,button,a,input,select,textarea"))
          .filter((element) => {
            const r = element.getBoundingClientRect();
            return r.width && (r.right > innerWidth + 2 || r.left < -2);
          })
          .map((el) => el.outerHTML.slice(0, 120));
        return {
          width: document.documentElement.scrollWidth,
          images: images.length,
          badImages,
          bounds,
          ids: Array.from(document.querySelectorAll("[id]"), (el) => el.id),
          links: Array.from(document.links, (a) => a.getAttribute("href")),
        };
      });
      pictures += state.images;
      expect.soft(state.width, path).toBe(width);
      expect.soft(state.bounds, path).toEqual([]);
      expect.soft(state.badImages, path).toEqual([]);
      ids.set(path, state.ids);
      for (const href of state.links) {
        expect(href, path).toBeTruthy();
        const url = new URL(href!, page.url());
        if (url.origin !== new URL(page.url()).origin) {
          expect(["https:", "tel:", "mailto:"]).toContain(url.protocol);
          continue;
        }
        incoming.add(url.pathname);
        links.add(url.pathname + url.search + url.hash);
      }
    }
    for (const link of links) {
      const { pathname, hash } = new URL(link, siteUrl);
      expect(paths, link).toContain(pathname);
      if (hash) expect(ids.get(pathname), link).toContain(hash.slice(1));
    }
    expect(paths.filter((path) => !incoming.has(path))).toEqual([]);
    expect(messages).toEqual([]);
    console.log(
      `Checked ${paths.length} pages, ${links.size} internal destinations and ${pictures} image references at ${width}px`,
    );
  });
}

test("All layouts fit narrow screens, tablets and intermediate desktop widths", async ({ page }) => {
  test.setTimeout(150_000);
  const broken: string[] = [];
  for (const path of paths) {
    await page.goto(path);
    if (path === "/contact/") await expect(page.locator(".contact-composer")).toBeVisible();
    for (const width of [320, 360, 768, 801, 900, 1024, 1080, 1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const report = await page.evaluate(async () => {
        await document.fonts.ready;
        if (document.documentElement.scrollWidth > window.innerWidth + 1) return "horizontal scroll";
        for (const el of document.querySelectorAll<HTMLElement>(
          "h1,h2,h3,h4,.button,.index-link,.service-details summary,.main-nav a,.label, .brand-link",
        )) {
          if (!el.offsetWidth) continue;
          const r = el.getBoundingClientRect();
          if (r.x < -1 || r.right > innerWidth + 1) return el.outerHTML.slice(0, 90);
          if (el.scrollWidth > el.clientWidth + 5 && getComputedStyle(el).display !== "inline")
            return "internal overflow " + el.outerHTML.slice(0, 90);
        }
      });
      if (report) broken.push(`${path} ${width} ${report}`);
    }
  }
  expect(broken).toEqual([]);
});

test("Desktop navigation and interactive property and service links", async ({ page }) => {
  const messages = monitor(page);
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Main", exact: true });
  for (const { title, href } of [
    ...mainLinks.slice(1),
    { title: "Contact Us", href: "/contact/" },
    mainLinks[0],
  ]) {
    await navigation.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(href);
    await expect(navigation.locator('[aria-current="page"]')).toHaveText(title);
    await expect(page.locator("h1")).toBeVisible();
  }
  await page.locator(".hero-base a").click();
  await expect(page.locator("#businesses")).toBeInViewport();
  for (const { name, slug } of categories) {
    const item = page.locator(".category-menu").getByRole("link", { name, exact: true });
    await item.hover();
    await expect(item).toHaveAttribute("data-current", "true");
    await expect(page.locator(".showcase-photo")).toHaveAttribute("href", `/properties/${slug}/`);
  }
  for (const [group, header] of (await page.locator(".service-details summary").all()).entries()) {
    if (await header.evaluate((el) => !el.parentElement?.hasAttribute("open"))) await header.click();
    await expect(page.locator(".service-details[open]")).toHaveCount(1);
    await expect(page.locator(".service-details[open] a")).toHaveCount(services.filter((item) => item.group === group).length);
    await expect(page.getByText("Builder & Developer Connections", { exact: true })).toHaveCount(0);
  }
  await page.getByRole("link", { name: "Explore all services" }).click();
  await expect(page).toHaveURL("/services/");
  await expect(page.locator(".service-group .index-link")).toHaveCount(services.length);
  await expect(page.getByText("Builder & Developer Connections", { exact: true })).toHaveCount(0);
  await page.locator(".service-jumps a").last().click();
  await expect(page.locator("#group-3")).toBeInViewport();
  await page.locator(".footer-base").getByText("Back to top").click();
  await expect(navigation).toBeInViewport();
  expect(messages).toEqual([]);
});

test("The compact menu supports touch, close, Escape, keyboard focus and every main route", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 375, height: 812 },
    isMobile: browser.browserType().name() !== "firefox",
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const messages = monitor(page);
  await page.goto("/");
  const menu = page.locator(".menu-toggle");
  const navigation = page.locator("#main-nav");
  await menu.tap();
  await expect(navigation).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(navigation).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.tap();
  await page.getByRole("button", { name: "Close" }).tap();
  await expect(navigation).toBeHidden();
  for (const { title, href } of [
    ...mainLinks.slice(1),
    { title: "Contact Us", href: "/contact/" },
    mainLinks[0],
  ]) {
    await menu.tap();
    await navigation.getByRole("link", { name: title, exact: true }).tap();
    await expect(page).toHaveURL(href);
    await expect(navigation).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  expect(messages).toEqual([]);
  await context.close();
});

test("Journal contents, print styles, contact address and local 404", async ({ page }) => {
  await page.goto("/insights/");
  await expect(page.locator(".story-link")).toHaveCount(articles.length);
  await page.locator(".story-link").first().click();
  await expect(page.locator("article")).toBeVisible();
  await page.locator(".article-layout nav a").nth(1).click();
  await expect(page.locator("#part-2 h2")).toBeInViewport();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".article-text")).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await page.goto("/contact/");
  for (const line of address) await expect(page.locator(".office address")).toContainText(line);
  const map = await page.locator(".office a").first().getAttribute("href");
  expect(new URL(map!).searchParams.get("query")).toBe(address.join(" "));
  const response = await page.goto("/no-such-page/");
  expect(response?.status()).toBe(404);
  await expect(page.locator(".missing-page")).toBeVisible();
  await page.getByRole("link", { name: "Back home" }).click();
  await expect(page).toHaveURL("/");
});

for (const width of [1366, 375]) {
  test(`Accessibility audit for every public page at ${width}px`, async ({ page }) => {
    test.setTimeout(190_000);
    await page.setViewportSize({ width, height: 850 });
    const findings = new Map<string, string[]>();
    for (const route of paths) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      if (route === "/contact/") await expect(page.locator(".enquiry-form")).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).analyze();
      for (const issue of violations) {
        const key =
          issue.id +
          " " +
          issue.nodes[0].target.join(" ") +
          " " +
          issue.nodes[0].failureSummary?.slice(0, 190);
        findings.set(key, [...(findings.get(key) || []), route]);
      }
    }
    expect(Object.fromEntries(findings)).toEqual({});
  });
}

test("Property guides have equal card and image sizes across the responsive grid", async ({ page }) => {
  for (const width of [1440, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/properties/");
    const cards = page.locator(".category-collection .collection-link");
    await expect(cards).toHaveCount(5);
    const rectangles = await cards.evaluateAll((elements) => elements.map((element) => {
      const card = element.getBoundingClientRect();
      const image = element.querySelector(".picture")!.getBoundingClientRect();
      return { width: card.width, height: card.height, imageWidth: image.width, imageHeight: image.height, left: card.left, right: card.right };
    }));
    for (const rectangle of rectangles) {
      for (const key of ["width", "height", "imageWidth", "imageHeight"] as const) {
        expect(Math.abs(rectangle[key] - rectangles[0][key]), `${width} ${key}`).toBeLessThan(1);
      }
    }
    const last = rectangles.at(-1)!;
    if (width >= 601 && width <= 1079) {
      expect(last.left + last.right).toBeCloseTo(width, 0);
    }
    if (width > 1079) {
      expect(rectangles[3].left + last.right).toBeCloseTo(width, 0);
    }
  }
});
