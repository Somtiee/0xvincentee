# Portfolio release report

Release audit on 3 December 2026. The existing GitHub repository and Vercel project are the release targets.

- [Production portfolio](https://0xvincentee.vercel.app/)
- [GitHub repository](https://github.com/somtiee/0xVincentee)
- Production branch `master`
- Featured projects include CineInk, ChainReady, and ReeKlaim.
- Archive includes SwapArc and BulkBlast.

## Release gates

The remote default branch and previous Vercel Production deployment both resolved to the same baseline Git commit. A fetch showed the working branch and `origin/master` at the same starting point. The existing Git credential manager passed a dry run. The installed Vercel CLI had no saved session, so deployment verification uses GitHub’s Vercel deployment status and live browser checks.

Project status and capture provenance come from the project repositories, public demos, and [asset manifest](ASSET_MANIFEST.md). The release link pass returned HTTP 200 for all six project demos and eight repository URLs. ChainReady’s former GitHub submission directory and demo video returned HTTP 404. The case study retains the walkthrough still and labels the video unavailable. The deployed scanner and verify page responded successfully.

The release removes unused public images, inactive contact form code, generated build and lint logs, and CSS and animation packages that the redesigned site no longer uses. The outdated résumé stays outside the public web root and is excluded from release files.

The [design QA report](DESIGN_QA.md) records 264 Chromium route and viewport combinations at 320–1920 CSS pixels and 14 accessibility scans in both themes. All passed. The release passed a clean install, ESLint, TypeScript, and a production build. The [release browser run](qa/release/local-functional.json) passed all ten pages at both 390 and 1440 pixels, tested every project card, checked internal links and anchors, exercised the mobile menu and theme preference, and recorded zero console or page errors. All three former résumé URLs returned HTTP 404.

The final full npm audit returned zero dependency advisories. The staged tree was checked for common secret patterns, environment files, credential files, and generated build output. The 22 files under `public/` are all referenced by the current project catalog.

The performance pass stopped eager route prefetching from project cards and removed the body-font preload to reduce competition with the first render. Analytics loads on Vercel, where its script endpoint is available.

## Lighthouse

Lighthouse 13.7 measured the homepage from a local production server using its simulated mobile and desktop profiles. These are lab measurements.

| Profile | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Mobile](qa/release/lighthouse-mobile.json) | 86 | 100 | 100 | 100 | 2.69 s | 418 ms | 0.000 |
| [Desktop](qa/release/lighthouse-desktop.json) | 99 | 100 | 100 | 100 | 0.39 s | 98 ms | 0.000 |

Mobile performance rose from 66 in the initial valid mobile run to 86 in the release build. It remains below the target of 95. Mobile largest contentful paint and main-thread blocking are the main contributors to that gap.

## Evidence

- [Responsive screenshots](qa/after)
- [Mobile homepage at 390 px](qa/after/home-390-light.jpg)
- [Desktop homepage at 1440 px](qa/after/home-1440-dark.jpg)
- [Responsive browser results](qa/results.json)

## Production deployment

GitHub accepted the fast-forward push of [the redesign commit](https://github.com/somtiee/0xVincentee/commit/0325d5f4ca674154dcf4f1f97c0586e63436e215) to `master`. The existing Vercel integration recorded Production deployment `8268526759` as successful for that commit. The existing production domain returned HTTP 200 and served the redesigned headline, CineInk case-study URL, and contact link. [Deployment status evidence](qa/release/vercel-deployment.json)

Chromium passed all 20 page checks on the production domain at 390 and 1440 pixels and recorded zero console or page errors. The run checked the project's navigation, mobile menu, persisted theme selection, internal links and anchors, image loading, and direct email links. Missing pages and all three former résumé URLs returned 404. Robots, sitemap, and the social preview returned 200. [Production browser evidence](qa/release/production-functional.json)

[Live mobile homepage capture](qa/release/production-home-390.jpg) · [Live desktop homepage capture](qa/release/production-home-1440.jpg) · [Live mobile CineInk capture](qa/release/production-cineink-390.jpg)
