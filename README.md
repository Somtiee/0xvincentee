# Vincent’s portfolio

The site presents AI creative tools, developer infrastructure, and full-stack projects. CineInk, ChainReady, and ReeKlaim are the featured case studies. SwapArc and BulkBlast appear in the project archive.

[Live portfolio](https://0xvincentee.vercel.app/) · [Source repository](https://github.com/somtiee/0xVincentee)

## Stack and local development

The portfolio uses Next.js App Router, React, TypeScript, plain CSS, locally hosted variable fonts, Lucide icons, and next-themes. Pages and case studies are generated at build time. Vercel Analytics is the site’s hosting integration.

Use Node.js 22 or a newer supported LTS version and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Before releasing, run the static checks and build the production server.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The production browser runner in [docs/qa/review.cjs](docs/qa/review.cjs) covers routes, viewport widths, themes, keyboard behavior, and accessibility. It expects Playwright and axe-core to be available to the runner. See [Design QA](docs/DESIGN_QA.md) for setup and evidence.

## Projects and assets

Edit [lib/projects.ts](lib/projects.ts) to update status, summaries, case studies, source links, and evidence. The flagship, selected, and archive tiers control where a project appears. Keep an existing slug when revising an entry so published links stay valid. For prototypes and previews, document the available demo flow and its limitations.

Product captures are optimized WebP files in `public/projects/<slug>/`. Record each image’s dimensions and alternative text in the catalog, and its provenance in [the asset manifest](docs/ASSET_MANIFEST.md). Fonts and their licenses live in `app/fonts/`. Browser QA screenshots and results live in `docs/qa/`, outside the web root.

## Deployment

The existing GitHub repository deploys through its Vercel integration. The production branch is `master`, and the production domain is `0xvincentee.vercel.app`. Use the existing project’s Next.js build settings. After the production branch advances, verify the linked deployment and check the live homepage, project pages, and contact links. [Release evidence](docs/RELEASE_REPORT.md)
