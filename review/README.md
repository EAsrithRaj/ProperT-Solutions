# Website review

[Open the offline review](index.html) to compare both recordings and browse nine full-length page captures. The [interactive website](http://127.0.0.1:4173/) runs on this Mac. See [setup instructions](../README.md) to restart it or configure public business details.

## Brand and scene

| View | Recording | Still |
| --- | --- | --- |
| Desktop, 1440 × 900 | [Play the desktop reveal](brand-and-hero-desktop.mp4) | [Header and hero](home-desktop.png) |
| Phone layout, 390 × 844 | [Play the phone reveal](brand-and-hero-mobile.mp4) | [Header and hero at double density](home-mobile.png) |

The silent clips are approximately 11 seconds each. They show the live page in Chrome from a new session, followed by a simulated pointer sweep. The mobile layout uses a simulated phone viewport on the Mac. The camera responds to movement. The statue stays still.

[Full homepage](home-full.jpg) · [About](pages/about.jpg) · [Properties](pages/properties.jpg) · [Residential](pages/residential.jpg) · [Services](pages/services.jpg) · [Solar solutions](pages/solar.jpg) · [Insights](pages/insights.jpg) · [Article](pages/journal.jpg) · [Owner enquiry](pages/owner.jpg) · [Contact](pages/contact.jpg)

## Local verification on 20 December 2026

The production build and TypeScript checks passed. The tests ran against the static export, using a local Cloudflare Pages emulator for Chrome and a local file server for Firefox and WebKit. All 31 Playwright checks passed in each engine, for 93 passes in total. The technology used to run tests is described in the [project README](../README.md#test-a-build).

- **Pages and navigation.** The crawl found 30 public pages, 129 distinct internal destinations and 246 image references at each of the 1440 and 390 pixel widths. Internal anchors, the missing-page screen, menus, page titles, canonical links, sitemap, crawler file and 30 separate sharing previews were checked. Additional layout checks covered widths from 320 to 1920 pixels. All 76 distinct responsive image files referenced by the export were retrieved through the local emulator and checked for their expected width.
- **Accessibility.** Automated axe scans reported no violations on the 30 pages at 375 and 1366 pixels, or in the additional live scene, menu and draft-review states. Keyboard focus, Escape, skip, reduced motion and the no-script phone view were exercised. This is not a manual screen-reader audit or accessibility certification.
- **Motion and resilience.** The tests checked the first T, its colour change and position, session playback, replay, interruption and animation failures. They also exercised camera changes, pause, resume, browser data saving, disabled WebGL, lost graphics contexts, an unreadable model and recovery on a return visit.
- **Enquiries.** Four paths were tested for validation, draft review, editing, copying, downloading and clearing. Test data did not appear in URLs, network requests or application storage. All category and service selections mapped to the expected choices. A separate build using reserved test-only destinations verified the four form links and the telephone and email links. No external submission was made.
- **Preview package.** The Finder launcher was tested with its browser-opening step disabled, both from a stopped server and with an existing preview. The two local videos were decoded and checked for joint playback, pause and restart in Chrome. The review files are outside the public export.

## Performance observations

The latest Lighthouse 13.9.1 mobile simulation on the local home page reported **99 performance, 100 accessibility, 100 best practices and 100 SEO**. It measured a 0.9 second first contentful paint, a 2.2 second largest contentful paint, 10 ms total blocking time and 0 cumulative layout shift. That run saw 510 KiB of initial resources. It ended before the deferred model request.

A separate Chrome run on an Apple M2 measured actual scene draws with the intro marked as seen. The model file is 2.59 MiB. The local server transferred approximately 2.10 MiB of compressed model data. Other scene code loads separately.

| Viewport | Scene ready | Interacting | Idle water | Offscreen | Longest observed main-thread task |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 892 ms | 59.7 fps | 29.9 fps | 0 fps | 140 ms |
| 390 × 844, simulated 3× screen | 901 ms | 59.4 fps | 19.9 fps | 0 fps | 133 ms |

The timing values describe one local run. Real networks, browser settings, battery modes and physical phone GPUs can change them. Ordinary production page and interaction tests had no console errors. React Three Fiber logs a Three.js clock deprecation warning. Firefox reports the release of the temporary context used to check WebGL support. A separate one-pixel viewport mismatch was corrected and checked across 12 screen widths.

## Before any publication

The phone number, email and form URLs are pending. Real submissions require public destinations. Confirm the service delivery wording, photo and illustration rights, canonical domain and policy text. Review the scene on physical iOS and Android devices. The [artwork guide](../artwork/README.md) records the original model’s limitations and the source of each illustration. No deployment or public sharing was performed.
