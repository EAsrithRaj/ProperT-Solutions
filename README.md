# ProperTsolutions

**Beyond Properties. Towards Possibilities.**

A local, static website for a Hyderabad real estate business. The home page opens with the Telangana reveal, followed by an interactive model of Hussain Sagar. The site includes 29 public pages and a custom missing-page screen. The property pages are illustrated guides. There is no live inventory.

## Open the site

On this Mac, double-click **[Open ProperTsolutions.command](Open%20ProperTsolutions.command)** in Finder. It opens [the local preview](http://127.0.0.1:4173/) in your browser and reuses a matching server if one is already running. The launcher uses the most recent build. It does not install software or publish anything.

To start a fresh copy, open a terminal in this folder. The project uses Node.js 22.13 or newer and pnpm 11.25.0. It was tested with Node 24.14.0.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm preview
```

Open [127.0.0.1:4173](http://127.0.0.1:4173/). Keep the terminal open while reviewing. Press Control+C to stop the server. The `out` directory contains the static site. Opening the HTML files directly from Finder will bypass normal site routing.

For editing, run `pnpm dev` and open [127.0.0.1:3000](http://127.0.0.1:3000/). Changes appear there as you save. Repeat `pnpm build` to update the production preview. Both servers listen only on this computer. The exported artwork, responsive images and fonts are included. You can run the website without Blender, API keys or an external account.

The development server skips Turbopack’s disk cache because a stale entry caused a crash on restart. Production build caching stays enabled.

## Review the experience

- [Home](http://127.0.0.1:4173/) plays a 2-second introduction on the first direct visit to the home page in a tab. Use **Skip intro** or Escape to exit. A link to a specific section skips the introduction.
- Move the pointer across the hero or drag horizontally on the lake. The Buddha turns slightly while the pedestal stays fixed. Use the circular control to pause the scene. Reduced motion and supported browser data-saving preferences use the static render. Reduced motion also disables intro playback.
- [About](http://127.0.0.1:4173/about/) explains the orange T and the company’s approach. [Properties](http://127.0.0.1:4173/properties/) covers homes, commercial space, plots, agricultural land and farmhouses. [Services](http://127.0.0.1:4173/services/) links to eight individual service pages.
- [Insights](http://127.0.0.1:4173/insights/) includes six original, printable articles. [Contact Us](http://127.0.0.1:4173/contact/) hosts all four enquiry forms. [List Your Property](http://127.0.0.1:4173/list-your-property/) provides owner guidance and links to the Sell Property enquiry on Contact Us. The footer links to the privacy policy, terms and disclaimer.
- The [hybrid hero review](review/hybrid-hero/README.md) includes desktop and mobile screenshots, performance measurements and the files changed. The [earlier site review](review/index.html) contains recordings and full-page captures from the original layout. The [artwork notes](artwork/README.md) explain the logo, 3D model, image sources and export process.

## Connect contact details when available

Phone, email and the four form destinations start blank. The office address is the one supplied for Bandlaguda, Nagole. Directions open a Google Maps search for that address.

To add approved public details, copy [.env.example](.env.example) to `.env.local` in this folder. Fill in only the values you have. Restart the development server or rebuild the static site after an edit. These values are **public in the exported files**.

| Setting | What to provide |
| --- | --- |
| `NEXT_PUBLIC_CONTACT_PHONE` | Published business number including the country code |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public business email address |
| `NEXT_PUBLIC_FORM_BUY` | Public buyer or investor form |
| `NEXT_PUBLIC_FORM_SELL` | Public owner submission form |
| `NEXT_PUBLIC_FORM_SERVICE` | Public service enquiry form |
| `NEXT_PUBLIC_FORM_GENERAL` | Public general enquiry form |

Use an HTTPS link intended for respondents. Check its audience in a signed-out browser. Keep editing links, private response spreadsheets, passwords, keys and customer information out of this project. A blank setting leaves its visible placeholder in place.

Visitors can review, edit, copy, download or clear a draft. The site keeps the draft in the current page’s memory. Changing enquiry types or leaving the page can discard it. Only the chosen category or service can appear in a preselected link. A configured form opens separately and requires the visitor to enter or paste their information and submit it there. This site does not transmit the draft or display a submission receipt. An external form’s owner controls its collection, storage and access permissions.

The sole application storage setting is `propert.intro` in session storage. There is no Sheets connection, property database, dashboard, CRM, tracking script, customer file upload or subscription dependency.

## Find and maintain the code

| Location | Responsibility |
| --- | --- |
| [src/app](src/app) | App Router pages, layout, route styles, static sitemap and crawler instructions |
| [src/content](src/content) | Navigation, address, public configuration, guides, service descriptions and journal copy |
| [src/components/Brand.tsx](src/components/Brand.tsx) and [BrandIntro.tsx](src/components/BrandIntro.tsx) | Official glyph outlines, horizontal lockup and reveal sequence |
| [src/components/hero](src/components/hero) | Deferred Three.js and React Three Fiber scene, reflection shader, camera and fallback |
| [src/components/enquiries](src/components/enquiries) | Intent choices, local draft validation and handoff to an optional form |
| [public](public) | Public artwork, size variants, 3D model, share previews and licences |
| [artwork](artwork) | Editable Blender scene and scripts that produce the public assets |
| [tests](tests) and [scripts](scripts) | Browser checks, scene measurements and link preview generation |

The app uses Next.js 16, React 19, TypeScript and Tailwind CSS 4. The site generates the category, service and article routes from typed content at build time. Keep slugs unique and stable. Update the page count in the sitemap test when adding routes. A future approved listing provider can supply public records through a separate data module while the guide pages stay independent. Keep private submissions and enquiries outside the public content modules.

After updating an image, run `pnpm prepare:images`. It creates local size variants and an image-width manifest for the static Next.js image loader. To refresh the 1200 × 630 share previews after changing the logo, headings or images, run the following with Google Chrome installed.

```sh
pnpm build
pnpm prepare:previews
pnpm build
```

The middle step reads the exported pages locally and saves one JPEG per route under `public/share`. The final build includes those files. Regular builds reuse the supplied previews.

## Test a build

With `pnpm preview` running, open another terminal here. The default browser is installed Google Chrome. The test command defaults to the development server unless `SITE_URL` is set.

```sh
pnpm typecheck
SITE_URL=http://127.0.0.1:4173 pnpm test
pnpm measure
```

For the other browser engines, install the Playwright browsers once.

```sh
pnpm exec playwright install webkit firefox
PW_BROWSER=webkit SITE_URL=http://127.0.0.1:4173 pnpm test
PW_BROWSER=firefox SITE_URL=http://127.0.0.1:4173 pnpm test
```

The checks cover the reveal, animation failures, 3D motion and fallback, site navigation, mobile layouts, page metadata, linked images, enquiry privacy and automated accessibility scans. Some tests need a machine with WebGL 2. The measurement script counts frames that actually draw the scene. Its small-screen mode emulates a phone using the computer’s GPU. It cannot establish performance on a physical handset.

## Static hosting

The build uses [Next.js static export](https://nextjs.org/docs/app/guides/static-exports) with trailing slashes. A future static host would use `pnpm build` and serve only `out/` from the site root. Each page has its own HTML file. No server actions, live database reads, incremental regeneration or hosted image optimisation are required. A content or public configuration change requires a fresh build. A private real-time integration would need a separate trusted service.

The site was checked locally in the [Cloudflare Pages emulator](https://developers.cloudflare.com/pages/functions/local-development/). This command is optional and does not publish the site.

```sh
CI=true WRANGLER_SEND_METRICS=false pnpm dlx wrangler@4.176.0 pages dev out --ip 127.0.0.1 --port 8788 --no-install-skills
```

Cloudflare’s [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) list 500 builds per month on Free, one concurrent build, a 20-minute timeout, 20,000 files per site and 25 MiB per asset. This export has 304 files and the largest is 2.59 MiB. Run Blender separately from hosting builds. No cloud deployment, domain configuration or account setup was performed.

## Outstanding business decisions and limits

1. Supply the public contact details and respondent links before enabling real submissions. Check the destination, privacy notice and who can see each response.
2. Confirm the service delivery descriptions. The copy treats property advisory and registration assistance as direct support. It presents specialist work as facilitated. The experience statement refers to senior professionals, based on the business brief.
3. Review the illustrative assets and the public-use rights of the earlier project’s files. There are no real listings, quoted prices, registration numbers, investment promises, client endorsements or team biographies on the site.
4. Confirm the canonical address `https://www.propertsolutions.in` from the supplied logo. If needed, change `siteUrl` in [site.ts](src/content/site.ts) and regenerate previews. Review the sample articles and legal pages against actual business practices and any future forms before publication.
5. The Hyderabad model is an original interpretation. The skyline and distances are composed for the hero. Check the live scene on representative Android and iOS hardware before a public launch. A current React Three Fiber dependency emits a Three.js clock deprecation warning when starting a canvas. The tested production site can render and pause normally.
