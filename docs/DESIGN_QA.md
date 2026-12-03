# Design and engineering QA

Reviewed 3 December 2026 on the local portfolio rebuild branch.

## Changes from the reviewed build

| Finding | Implemented change |
| --- | --- |
| Flagship pages gave little detail about contributions or engineering tradeoffs. | Added explicit contribution statements, three implemented feature summaries, engineering challenges, observed outcomes, and event context in the typed project catalog. |
| Product ownership could be confused with sole implementation authorship. | CineInk credits AI coding assistance and open models. ReeKlaim describes Vincent's direction and approvals alongside the implementation assistance disclosed in its repository. |
| Functional screenshots were too small in paired desktop galleries. | Case study galleries now render each screenshot at full content width with a caption and its original aspect ratio. |
| The lead card cropped part of the product interface. | Restored the cover's 16:10 proportion at every breakpoint. |
| Keyboard focus on a project title was visually small compared with its clickable image. | Added a focus outline around the complete clickable project area. |
| At 768 pixels, the contact section's narrow second column split the email address awkwardly. | Stack the contact section through the tablet breakpoint and allow the email link a comfortable reading width. |
| Search and sharing configuration lacked robots and structured data. | Added robots, a branded social preview, public Person data, and CreativeWork records for project pages. Existing canonical URLs, sitemap, favicon, and wordmark are preserved. |
| ChainReady had a captured demo frame without a video destination. | Linked the repository's recorded product walkthrough. |
| The old résumé promoted active SwapArc work and an exclusively Web3 identity. | Reviewed the original raster résumé. It stays under assets/legacy, outside the public web root, with no public résumé link. |

## Evidence and scope

Before captures are in [qa/before](qa/before). Final captures are in [qa/after](qa/after). Full-height captures at 375, 390, 768, 1440, and 1920 pixels cover the homepage and three flagships in both themes. The remaining public routes are included in the browser matrix.

The reusable browser runner is [qa/review.cjs](qa/review.cjs). It launches the production server on localhost port 3182 and shuts it down after the run. Build the portfolio before invoking it. PLAYWRIGHT_MODULE and AXE_PATH locate temporary Playwright and axe-core installations. PORTFOLIO_CHROME optionally selects a Chromium executable. Machine-readable results are saved to [qa/results.json](qa/results.json).

The matrix covers 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, and 1920 CSS pixels in light and dark themes. It checks all public page routes and both unknown-page paths for correct response status, heading structure, horizontal overflow, heading clipping, image proportions, touch target height, contact links, metadata, and structured data.

Interaction checks exercise mobile navigation, Escape focus return, route navigation, persisted theme choice, and the keyboard skip link. Reduced-motion checks confirm native scrolling without smooth-scroll animation. Accessibility scans cover the homepage, work index, flagships, About, and archive in both themes.

Product claims draw on the previously completed public audit and the readable project documentation. The review adds no adoption, performance, award, or user-feedback claims. Testnet registrations and fictional fixtures retain their evidence boundaries.

## Validation

The production build includes static homepage, work, About, archive, sharing, robots, sitemap, and six generated case study routes. Lint and TypeScript checks run against the actual workspace.

An initial browser sweep was interrupted by local server/network availability and a missing temporary accessibility tool. The runner now owns its server process, saves results incrementally, and uses the restored accessibility package. The final run is the source for the results below.

The review uses Chromium on Windows. Touch-capable contexts, desktop layouts, keyboard operation, and reduced-motion behavior are exercised. Platform mail-app configuration is outside the browser test. Every email CTA is a direct mailto link.

| Check | Recorded evidence |
| --- | --- |
| Responsive routes | Passed all 264 combinations, covering 12 routes at 11 widths in two themes |
| Representative captures | 48 final screenshots, including 40 full-height homepage and flagship captures |
| Accessibility | Zero violations in 14 axe-core scans across seven pages in both themes |
| Keyboard and navigation | Skip link, mobile menu, Escape focus return, route changes, and persisted theme choice |
| Search and sharing | Robots, sitemap, and the original PNG social preview returned HTTP 200 |
| Legacy résumé | The former public résumé URL returned HTTP 404 |
| Production build | Passed after the tablet contact correction, including lint and type validation |
| Browser errors | Zero page errors in the completed matrix |

Representative final evidence includes the [375-pixel homepage](qa/after/home-375-light.jpg), [390-pixel CineInk case study](qa/after/work-cineink-390-light.jpg), [tablet homepage](qa/after/home-768-dark.jpg), [desktop ReeKlaim case study](qa/after/work-reeklaim-1440-dark.jpg), and [wide homepage](qa/after/home-1920-light.jpg).

The final run completed against the clean production build. Saved checkpoints allowed the runner to resume after a stalled browser image decode. RESUME_QA=1 reuses passed checks from the current results file and is appropriate only when the tested build is unchanged. Image decoding now has a bounded wait so a stalled browser cannot leave the run pending indefinitely.
