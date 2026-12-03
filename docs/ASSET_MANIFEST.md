# Asset manifest

Captured 3 December 2026 using isolated Chromium sessions controlled by Playwright. Desktop product screenshots use a 1440 × 1000 CSS viewport at 2×. Mobile captures use 390 × 844 at 2×. Desktop screenshots were resized to 1920 px wide, mobile shots retain 780 px width, and covers use a 1600 × 1000 crop. The 22 local WebP files under `public/projects/` total 1,857,858 bytes and were encoded at quality 85–87. The homepage loads the covers and the catalog records every retained image with alt text and dimensions.

## Featured projects

| File in `public/projects/` | Pixels | Source and capture state |
| --- | --- | --- |
| `cineink/cover.webp` | 1600 × 1000 | Crop from the public home capture. |
| `cineink/landing.webp` | 1920 × 1333 | [Public landing page](https://cineink.vercel.app/), with the product’s cached lighthouse art. |
| `cineink/studio.webp` | 1920 × 1333 | [Studio](https://cineink.vercel.app/studio?sample=sample-last-lighthouse) after the shipped sample loaded in a fresh browser. |
| `cineink/reader.webp` | 1920 × 1333 | [Comic reader](https://cineink.vercel.app/read) with The Last Lighthouse displayed. |
| `cineink/mobile.webp` | 780 × 1688 | Public landing on a narrow touch viewport. |
| `cineink/motion-frame.webp` | 1920 × 1080 | 00:18 from the project’s [public motion comic](https://cineink.vercel.app/media/flagship/the-last-lighthouse-1080p.mp4), extracted from the matching local file. Caption as pre-rendered product output. |
| `chainready/cover.webp` | 1600 × 1000 | Crop from the public home capture, with the landing page’s preview artwork. |
| `chainready/landing.webp` | 1920 × 1333 | [Public developer-preview landing](https://chainready.vercel.app/). |
| `chainready/scan.webp` | 1920 × 1333 | [Readiness scanner](https://chainready.vercel.app/scan) after analyzing a minimal synthetic read-only contract in the browser. |
| `chainready/verify.webp` | 1920 × 1333 | [Public verifier](https://chainready.vercel.app/verify) before loading a sealed report. |
| `chainready/mobile.webp` | 780 × 1688 | Public landing on a narrow touch viewport. |
| `chainready/demo-frame.webp` | 1920 × 1080 | 01:29 from the captioned `chainready-demo.mp4` in the project workspace. The publicly linked copy was unavailable during the release audit. |
| `reeklaim/cover.webp` | 1600 × 1000 | Crop from the public home capture, with the app’s illustrative landing artwork. |
| `reeklaim/landing.webp` | 1920 × 1333 | [Public prototype landing](https://reeklaim.vercel.app/). |
| `reeklaim/directory.webp` | 1920 × 1333 | [Public demo directory](https://reeklaim.vercel.app/demo/directory) with explicitly fictional listings. |
| `reeklaim/report.webp` | 1920 × 1333 | [Fictional found-camera listing](https://reeklaim.vercel.app/demo/directory/demo-camera) reached from the demo directory. |
| `reeklaim/mobile.webp` | 780 × 1688 | Public landing on a narrow touch viewport. |
| `reeklaim/demo-frame.webp` | 1920 × 1080 | 00:18 from the locally available `ReeKlaim-Hackathon-Demo-Preview-Captioned.mp4`. The older video is marked draft. The [organizer submission](https://build.qorechain.io/p/reeklaim) establishes the separate submission status. |

## Additional projects

| File in `public/projects/` | Pixels | Source and capture state |
| --- | --- | --- |
| `st-helena-customs/cover.webp` | 1600 × 1000 | [Public calculator](https://sh-customs-calculator.vercel.app/) opening view. |
| `st-helena-customs/example.webp` | 1920 × 1333 | Live calculator with a synthetic bag quantity and the resulting itemized estimate. |
| `confpay/cover.webp` | 1600 × 1000 | [Public ConfPay](https://confpay.vercel.app/) employer and worker entry points. |
| `decendrive/cover.webp` | 1600 × 1000 | [Public DecenDrive](https://decendrive-three.vercel.app/) wallet-gated entry page. |

## Usage notes

Preserve each product’s demo and sample disclosures with the corresponding screenshot. The CineInk images contain the product’s own rendered output. The video frames were extracted from existing project videos and the UI images were captured from the deployed interfaces. These files show anonymous, sample or empty states. Assets from the Framer reference previews remain outside the repository.
