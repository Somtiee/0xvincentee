# Design direction

Build an editorial developer portfolio around Vincent’s projects. Give a hiring reader an immediate role and three things to explore: a browser production studio, a developer release tool and a lost-property workflow. Use real interfaces as the visual center of the site.

## Framer references

I rendered the actual home and sample case study previews in Chromium at 1440 × 1000 and 390 × 844 CSS pixels and reviewed the layout and computed typography. In Margen, switching modes changed the canvas from white to near-black and left the grid controls in view. The reference captures are research material.

| Preview | Observed | Direction for Vincent |
| --- | --- | --- |
| [Nora](https://nora-template.framer.website/) | Warm paper-like canvas, centered split-line Instrument Serif display, orange italic emphasis, discrete Geist navigation, generous breathing room. A cluster of project previews sits under the first action. On phone, the navigation contracts and the first preview reads as a single image. | Primary reference for cadence and hierarchy. Keep a warm canvas and generous spaces between sections. Use a left-aligned intro and a single lead project image with supporting projects below. |
| [Margen](https://margen.framer.ai/) | Gambarino display and Inter Display body, a dense image-led desktop grid with small captions, and a single column at 390 px. The compact theme and grid controls sit around the headline and navigation. | Pair an expressive serif with a compact sans-serif. Give both themes the same information hierarchy and enough contrast around independently colored project art. Use viewport-based columns for the initial release. |
| [Casebook](https://casebook-template.framer.website/) | Switzer typography, a strong left-aligned opening and a filterable work grid. The mobile layout keeps the introduction and selected work before gallery and about content, with single-column thumbnails. Its case-study template gives the lead image its own space and follows it with project context and image chapters. | Put the engineering decision beside the corresponding image. Use inline source links and a short outcome whose wording matches the evidence. |
| [Freelance Developer](https://kind-message-340165.framer.app/) | Space Grotesk with JetBrains Mono metadata, dark lighting, a desktop scene with interactive project staging and a commit timeline. The 390 px view moves the CTA up and stacks the staged interface with the case links. | Carry over the clarity of developer metadata, such as the platform and what the demo runs. Keep project navigation as conventional text and image links. |

[Nora listing](https://www.framer.com/marketplace/templates/nora/) · [Margen listing](https://www.framer.com/marketplace/templates/margen/) · [Casebook listing](https://www.framer.com/marketplace/templates/casebook/) · [Freelance Developer listing](https://www.framer.com/marketplace/templates/freelance-developer/)

## Original visual system

- **Type.** Prototype Newsreader for the display face, Geist for reading and navigation, and IBM Plex Mono for short technical metadata. Set the main title between roughly 46 and 110 px with a fluid scale, editorial headings at 32–64 px, reading text at 16–18 px, and supporting labels at 13–14 px.
- **Color.** Start from warm stone `#F5F1E8`, ink `#1E211D`, muted ink `#55594F` and pine `#285B48`. For dark, try warm charcoal `#171B18`, surface `#212722`, warm white `#F4EFE5`, muted text `#BBC4B6` and sage `#99C7AB`. Check contrast across both palettes before locking the tokens.
- **Layout.** Use an approximately 1240 px maximum canvas, 64 px desktop and 20 px phone gutters, and a reading measure of 58–68 characters. Plan 96–128 px between major desktop sections and 56–72 px on phones. Use fine dividers and deliberate whitespace around figures. Flat screenshot frames give project visuals room to work.
- **Theme.** Start with the system preference and persist an explicit choice. Keep both themes complete and use their own semantic tokens for text, borders, links and focus. Keep project screenshot colors faithful to the captured apps.
- **Motion.** Brief hover and focus transitions are enough. Keep navigation, text and evidence immediately available, including under reduced motion. Establish a strong static first viewport before adding any decoration.

## Homepage and case studies

On the home page, lead with “Vincent” and “Full-stack engineer,” followed by a single sentence about the type of work and links to projects and contact. Give CineInk a wide hero figure and short caption. Pair the next two flagships in a generous desktop layout, stacked on mobile. The additional work grid gives each project a visible status and a direct path to the demo or source. A short about section, résumé, contact and optional archive complete the page.

Each flagship case study opens with the project promise, status and primary links, then a full-bleed-within-grid screenshot. Use a consistent reading order of problem, key design decisions, implementation, evidence and next project. Give any relevant mobile image a natural narrow column and caption.

| Flagship | Central decision | Real proof to show |
| --- | --- | --- |
| CineInk | Preserve author controls through story, panel, voice and motion stages. | The sampled studio and reader, with a caption distinguishing editable browser features from pre-rendered output. |
| ChainReady | Make a readiness report reproducible and inspectable in a release workflow. | Scanner and verification UI, with the sample and integrity limitations visible. |
| ReeKlaim | Give a finder a short path to report an item while limiting what the public can see. | Demo directory or report detail and the organizer submission. Label fictional data and Diana testnet evidence. |

Use the project's name, maturity, task and evidence as the content of each card. Show a screenshot or a link to the live application wherever it helps the reader inspect the work.
