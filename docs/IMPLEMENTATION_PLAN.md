# Implementation plan

## Current branch deliverables

`lib/projects.ts` is the typed source for the homepage shortlist and archive. Each record carries publication status, tier, a description, verified links, technologies, evidence and any local images with alt text and dimensions. Existing homepage anchors continue to work. The previous flagship projects are available in a collapsed archive, and the hero, about and metadata introduce the new selection.

## Editorial rebuild

1. Establish original design tokens and page primitives from [Design direction](DESIGN_DIRECTION.md). Reuse Next.js App Router, the existing theme integration and the verified content. Set up accessible typography, focus states, reduced motion and light and dark palettes first.
2. Rebuild `/` with the introduction, three flagship stories, selected-work grid, short about and contact sections. Keep the key project links usable with the keyboard and on narrow screens. Preserve the existing section anchors.
3. Add statically generated `/work/[slug]` pages from the typed project catalog. Start with CineInk, ChainReady and ReeKlaim. Give each its own description, case-study story and share image. Use `notFound()` for unknown slugs and omit optional sections when their evidence is unavailable.
4. Integrate the local WebP assets using `next/image`, explicit dimensions and accurate responsive sizes. Preload only the page’s actual largest above-the-fold image. Keep sample and testnet disclosures in the caption immediately beside the corresponding evidence.
5. Review the existing résumé and contact copy before release. Keep the supplied résumé and paths until approved replacements exist. Verify the contact endpoint without submitting a live message unless explicitly requested.
6. Before publishing, rerun install, types, lint and production build, test the routes and assets in both themes, validate links, and check the Vercel project’s actual deployment branch and settings. Keep review local until publication is requested.

## Acceptance checks for the editorial implementation

- At 360, 390, 768 and 1440 CSS px, there is no sideways scrolling. Card labels and metadata are legible, and common actions remain easy to reach.
- Home and case studies work with the keyboard, reduced motion and both themes. Use WCAG AA contrast targets and visible focus rings, and verify touch targets and layout at 200% zoom.
- Each flagship is linked from the homepage and its case study explains the problem, design decision, implementation and verifiable result. The asset manifest and the catalog resolve to the files actually shipped.
- Each public claim resolves to the listed evidence source. Demo access, wallet-gated features, cached output and archived work are described at their observed level. Use measured performance numbers only after measuring the portfolio.
- The production build uses the committed lockfile. The review checks cover title, canonical URL, share images, internal anchors and archive visibility. No external project repository changes are needed.
