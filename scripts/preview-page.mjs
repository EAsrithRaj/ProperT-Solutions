import { fileURLToPath } from "node:url";
import { join, resolve, sep } from "node:path";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const site = join(root, "out");
export const origin = "http://preview.localhost";

// Render only the local static export. Never resolve a URL against the public site.
export async function loadExport(page, { scripts = false } = {}) {
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    const relative = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
    const file = resolve(site, "." + relative);
    if (url.origin !== origin || !file.startsWith(site + sep)) return route.abort();
    const headers = scripts ? {} : { "Content-Security-Policy": "script-src 'none'" };
    await route.fulfill({ path: file, headers });
  });
}
