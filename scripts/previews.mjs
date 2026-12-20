// Generate social previews from the exported pages. All browser requests stay local.
import { chromium } from "@playwright/test";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { loadExport, origin, root, site } from "./preview-page.mjs";

const destination = join(root, "public", "share");
const sitemap = await readFile(join(site, "sitemap.xml"), "utf-8");
const pages = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (m) => new URL(m[1]));
await mkdir(destination, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await loadExport(page);
  const files = new Set();
  for (const { pathname, hostname } of pages) {
    await page.goto(origin + pathname, { timeout: 10000 });
    const filename = await page.evaluate(
      ({ pathname, hostname }) => {
        const logo = document.querySelector(".site-header .brand");
        const picture = document.querySelector("main img.about-lake, main img[src*='/images/']");
        const original = picture
          ?.getAttribute("src")
          ?.replace("/small/", "/")
          .replace(/\.\d+\.webp$/, ".webp");
        const section = pathname.split("/")[1];
        const image = section === "services" && !original ? "/images/plans.webp" : section ? original : null;
        const label =
          {
            properties: "Property guide",
            services: "Property services",
            insights: "The journal",
            "list-your-property": "For owners",
            contact: "Hyderabad office",
            about: "Our story",
          }[section] || (section ? "ProperTsolutions" : "Integrated real estate solutions");
        const title = document.querySelector("h1");
        if (section === "contact") title.textContent = "Contact us.";
        const share = new URL(document.querySelector('meta[property="og:image"]').content);
        const titleBlock = document.createElement("section");
        const line = document.createElement("p");
        line.className = "eyebrow label";
        line.textContent = label;
        titleBlock.append(line, title);
        const domain = document.createElement("p");
        domain.className = "domain";
        domain.textContent = hostname;
        const art = new Image();
        art.src = image || "/scene/hyderabad.webp";
        art.className = image ? "editorial" : "landmark";
        const caption = document.createElement("p");
        caption.textContent = "Illustrative example";
        caption.className = "caption";
        const frame = document.createElement("div");
        frame.className = image ? "copy" : "copy wide";
        frame.append(logo, titleBlock, domain);
        document.body.replaceChildren(frame, art);
        if (image && section !== "about") document.body.append(caption);
        return share.pathname.split("/").pop();
      },
      { pathname, hostname },
    );
    if (!/^[a-z0-9-]+\.jpg$/.test(filename) || files.has(filename))
      throw Error("Invalid social image name " + filename);
    files.add(filename);
    await page.addStyleTag({
      content: `
      body { width:1200px; height:630px; background:var(--warm); }
      .copy { width:682px; height:630px; padding:55px 55px 52px 62px; display:flex;flex-direction:column;justify-content:space-between; }
      .copy .brand { width:235px; }
      .copy h1 { margin:25px 0 0;font-size:94px;line-height:1.015;text-wrap:balance; }
      .copy.wide h1 { font-size:71px; }
      .copy.wide {width:626px;padding-right:39px;}
      .copy .eyebrow {font-size:14px;}
      .copy .domain { font:600 19px var(--font-manrope),sans-serif;letter-spacing:.025em; }
      .editorial { position:absolute;right:0;top:0;width:518px;height:630px;object-fit:cover; }
      .landmark { position:absolute;right:14px;top:50%;transform:translateY(-50%);width:582px;filter:drop-shadow(0 17px 10px #46352426); }
      body > .caption { position:absolute;right:20px;bottom:20px;color:white;background:#20201ed9;font:550 15px var(--font-manrope),sans-serif;padding:8px 12px; }
    `,
    });
    await page.evaluate(async () => {
      for (const img of document.images) img.loading = "eager";
      await Promise.all(Array.from(document.images, (img) => img.decode()));
      await document.fonts.ready;
      const h = document.querySelector("h1");
      let size = parseInt(getComputedStyle(h).fontSize, 10);
      while (h.scrollWidth > h.clientWidth + 1 || h.clientHeight > 265) {
        if (size <= 52) throw Error("Preview heading does not fit " + h.textContent);
        size -= 2;
        h.style.fontSize = size + "px";
      }
    });
    await page.screenshot({ path: join(destination, filename), type: "jpeg", quality: 89 });
  }
  console.log(`Prepared ${files.size} share previews. Run pnpm build to include them in out/.`);
} finally {
  await browser.close();
}
