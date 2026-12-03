export const projectStatusLabels = {
  deployed: "Deployed app",
  "hackathon-prototype": "Hackathon prototype",
  "developer-preview": "Developer preview",
  archived: "Archive",
  "work-in-progress": "Work in progress",
} as const;

type ProjectStatus = keyof typeof projectStatusLabels;
type ProjectUrl = `https://${string}`;

export type ProjectImage = {
  role: "cover" | "landing" | "feature" | "mobile" | "video-frame";
  src: `/projects/${string}.webp`;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

type ProjectEvidence = {
  kind: "repository" | "deployment" | "submission" | "technical-documentation";
  url: ProjectUrl;
  supports: string;
};

type ProjectRecord = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  technologies: readonly string[];
  links: {
    repository: ProjectUrl;
    demo?: ProjectUrl;
    submission?: ProjectUrl;
    video?: ProjectUrl;
  };
  images: readonly ProjectImage[];
  evidence: readonly ProjectEvidence[];
};

export type PublishedProject = ProjectRecord & {
  tier: "flagship" | "selected";
  status: Exclude<ProjectStatus, "archived" | "work-in-progress">;
  category: string;
  caseStudy: {
    context: string;
    decision: string;
    implementation: string;
    demoScope: string;
    role?: string;
    features?: readonly { title: string; description: string }[];
    challenge?: string;
    outcome?: string;
    event?: string;
    architecture?: readonly { title: string; detail: string }[];
  };
};

type ArchivedProject = ProjectRecord & { tier: "archive"; status: "archived" };

export type PortfolioProject = PublishedProject | ArchivedProject;

export const projects: readonly PortfolioProject[] = [
  {
    slug: "cineink",
    title: "CineInk",
    tier: "flagship",
    status: "deployed",
    category: "AI creative tools",
    tagline: "From manuscript to motion comic",
    description: "An authoring studio for turning a story into scene breakdowns, storyboards, a lettered comic and a narrated motion comic. The public demo runs editing tools in the browser and labels the pre-rendered GPU samples.",
    caseStudy: {
      context: "Turning a short story into a comic means keeping track of scenes, character details, artwork, and narration. Every revision can send the author back through several of those steps.",
      decision: "CineInk makes the intermediate work editable. Authors can adjust scenes and shots, reuse a character profile, and inspect panels before opening the comic reader or motion preview.",
      implementation: "The Next.js and TypeScript studio stores projects in IndexedDB. A separate Python worker handles GPU rendering. That split keeps the browser editing workflow available while the demo reuses pre-rendered output.",
      demoScope: "Open The Last Lighthouse sample to explore the storyboard and reader. The published artwork and motion footage are cached GPU output. The editing tools run in the browser.",
      role: "Product direction and development of the story-to-comic workflow, using AI coding assistance. The original application brings together the editor, character records, publishing tools, and rendering pipeline. Image and voice generation use credited open models.",
      features: [
        { title: "Editable story direction", description: "Break a passage into scenes and shots, then revise dialogue and camera direction inside the studio." },
        { title: "Persistent character records", description: "Carry a character’s identity, palette, and voice through the production rather than rebuilding that context for every panel." },
        { title: "Comic and motion publishing", description: "Read the sample in page or vertical format and explore a narrated motion comic with cached GPU artwork." },
      ],
      challenge: "Keeping story edits, panel layout, and motion timing consistent across several outputs requires a shared production representation. IndexedDB preserves the editable project locally, while the separate worker handles rendering jobs and records their provenance.",
      outcome: "The deployed studio opens an editable sample project and a finished comic reader. The Last Lighthouse supplies a visible end-to-end example. GPU rendering requires a separate operator session, and no user-adoption or commercial-performance figures are established.",
      event: "Built for the Vast.ai Fall 2026 Showcase, as documented in the project repository.",
      architecture: [
        { title: "Story & character data", detail: "Editable scenes, shot direction, and character records" },
        { title: "Browser studio", detail: "Next.js · TypeScript · IndexedDB persistence" },
        { title: "Render & publish", detail: "Python worker · SDXL artwork · comic and motion outputs" },
      ],
    },
    technologies: ["Next.js", "TypeScript", "IndexedDB", "Python", "SDXL"],
    links: {
      repository: "https://github.com/Somtiee/CineInk",
      demo: "https://cineink.vercel.app/",
      video: "https://cineink.vercel.app/media/flagship/the-last-lighthouse-1080p.mp4",
    },
    images: [
      { role: "cover", src: "/projects/cineink/cover.webp", alt: "CineInk’s landing page with the lighthouse behind its title", width: 1600, height: 1000 },
      { role: "landing", src: "/projects/cineink/landing.webp", alt: "CineInk’s public landing page and sample entry point", width: 1920, height: 1333 },
      { role: "feature", src: "/projects/cineink/studio.webp", alt: "CineInk Studio with The Last Lighthouse sample loaded", width: 1920, height: 1333, caption: "The studio groups editable scenes, panels, and character details in the sample project." },
      { role: "feature", src: "/projects/cineink/reader.webp", alt: "CineInk’s comic reader displaying The Last Lighthouse", width: 1920, height: 1333, caption: "The comic reader displays the laid-out pages using pre-rendered sample art." },
      { role: "mobile", src: "/projects/cineink/mobile.webp", alt: "CineInk’s landing page on a narrow viewport", width: 780, height: 1688 },
      { role: "video-frame", src: "/projects/cineink/motion-frame.webp", alt: "Two illustrated explorers on a rocky stair in The Last Lighthouse", width: 1920, height: 1080, caption: "A frame from The Last Lighthouse, the studio’s pre-rendered motion comic." },
    ],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/CineInk", supports: "Studio and worker architecture, sample production, and showcase context." },
      { kind: "deployment", url: "https://cineink.vercel.app/#live-demo", supports: "Which features run locally and which examples replay cached GPU output." },
    ],
  },
  {
    slug: "chainready",
    title: "ChainReady",
    tier: "flagship",
    status: "developer-preview",
    category: "Developer infrastructure",
    tagline: "Deployment readiness for Solidity teams",
    description: "A developer workspace that reviews Solidity source, packages readiness findings into tamper-evident reports and lets recipients verify report integrity. Built for QIE Hackathon 3.0.",
    caseStudy: {
      context: "A release decision can draw on source checks, network details and review notes. A reviewer needs to see which findings support the decision and whether the report changed after it was shared.",
      decision: "ChainReady puts deterministic readiness checks next to the evidence they used, then lets reviewers verify the exported report independently.",
      implementation: "The TypeScript workspace runs source checks in the browser and uses Web Crypto to fingerprint sealed reports. The public verifier recomputes the fingerprint and score from the supplied report.",
      demoScope: "Run the source scanner with an example or open the public verifier. Report verification checks internal consistency. Authorship and production safety require separate evidence.",
      role: "Product direction and development of a release-readiness workflow, including the source scanner, report format, verification interface, and project workspace. Implementation claims here refer to the published source and observable public tools.",
      features: [
        { title: "Source readiness review", description: "Run deterministic Solidity checks locally and inspect each finding alongside the readiness score." },
        { title: "Portable sealed reports", description: "Export a report with source and report fingerprints, then recompute its integrity and score in the verifier." },
        { title: "Release comparisons", description: "The repository implements comparisons across reports, plus read-only network checks and CLI/CI integration." },
      ],
      challenge: "A report must remain reproducible after export. ChainReady uses deterministic checks and SHA-256 fingerprints so the verifier can recompute the result. Missing network or deployment evidence remains explicit in the readiness model.",
      outcome: "The deployed scanner analyzed a synthetic contract during the portfolio audit, and the public verifier is accessible. Mainnet registry publication and final event submission were still gated in the repository. The preview provides release evidence that requires engineering review.",
      event: "Built for QIE Hackathon 3.0, Developer Infrastructure & Tooling. A still from the recorded walkthrough is shown below.",
      architecture: [
        { title: "Solidity source", detail: "Source input stays in the browser" },
        { title: "Readiness engine", detail: "TypeScript rules · deterministic score · Web Crypto fingerprint" },
        { title: "Independent review", detail: "Exported JSON · local verifier · report comparison" },
      ],
    },
    technologies: ["Next.js", "TypeScript", "Solidity", "viem", "Web Crypto"],
    links: {
      repository: "https://github.com/Somtiee/CHAINREADY",
      demo: "https://chainready.vercel.app/",
    },
    images: [
      { role: "cover", src: "/projects/chainready/cover.webp", alt: "ChainReady’s public landing page with its release readiness interface", width: 1600, height: 1000 },
      { role: "landing", src: "/projects/chainready/landing.webp", alt: "ChainReady’s deployment readiness landing page", width: 1920, height: 1333 },
      { role: "feature", src: "/projects/chainready/scan.webp", alt: "ChainReady’s readiness scanner using a synthetic Solidity example", width: 1920, height: 1333, caption: "A source scan on a minimal synthetic contract produces an itemized readiness report." },
      { role: "feature", src: "/projects/chainready/verify.webp", alt: "ChainReady’s sealed report verification form", width: 1920, height: 1333, caption: "The verifier accepts a sealed report and recomputes its fingerprint in the browser." },
      { role: "mobile", src: "/projects/chainready/mobile.webp", alt: "ChainReady’s landing page on a narrow viewport", width: 780, height: 1688 },
      { role: "video-frame", src: "/projects/chainready/demo-frame.webp", alt: "The ChainReady product walkthrough explaining readiness scoring", width: 1920, height: 1080, caption: "The recorded walkthrough explains how individual findings contribute to the readiness score." },
    ],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/CHAINREADY", supports: "Readiness analysis, report fingerprints, local workspace, and release scope." },
      { kind: "deployment", url: "https://chainready.vercel.app/verify", supports: "Public report verification interface and integrity scope." },
    ],
  },
  {
    slug: "reeklaim",
    title: "ReeKlaim",
    tier: "flagship",
    status: "hackathon-prototype",
    category: "Full-stack applications",
    tagline: "A recovery workflow for lost property",
    description: "A lost-and-found prototype that combines QR recovery tags, private belonging records and ownership claims. A QoreChain Diana testnet receipt can timestamp a registration assertion.",
    caseStudy: {
      context: "Lost-property reports often scatter across help desks and social feeds. Someone who finds an item needs a simple way to respond, and the owner needs a way to keep identifying details private.",
      decision: "ReeKlaim separates the public recovery tag and directory from the owner’s private item record. A finder can start with the tag or a report and see only the details needed to take the next step.",
      implementation: "React and TypeScript power the interface. The backend uses PostgreSQL and Zod validation. An optional Diana testnet registration records a timestamped ownership assertion while descriptions and claim evidence stay off-chain.",
      demoScope: "The public directory uses fictional listings. The private workspace requires sign-in, and a testnet receipt records an assertion. Who owns the item still requires a separate decision.",
      role: "Vincent supplied the product concept, direction, preferred stack, and privacy requirements, and performed human-controlled wallet approvals. AI assistance contributed implementation, visual design, testing, and documentation, as disclosed in the repository.",
      features: [
        { title: "Finder-friendly directory", description: "Browse and filter public-safe lost or found reports, with a dedicated detail page for the next recovery step." },
        { title: "Private belonging records", description: "The implemented workflow separates QR recovery tags from private descriptions and ownership evidence." },
        { title: "Registration and claims", description: "Diana testnet registration timestamps an assertion. Private claim review and participant confirmations support the recovery workflow." },
      ],
      challenge: "The public finder experience and the private owner workspace need different access boundaries. Server validation, PostgreSQL permissions, and guarded claim transitions protect private records while the public directory reveals only approved details.",
      outcome: "The public directory and report pages are deployed with fictional records. An organizer-hosted submission and a documented Diana registration receipt provide project evidence. Recovery success, adoption, and production readiness have not been established.",
      event: "Submitted to Build Before Q-Day on QoreChain. The organizer-hosted project page and demonstration video are available.",
      architecture: [
        { title: "Public recovery flow", detail: "React · QR tags · coarse-location reports" },
        { title: "Private application", detail: "Node.js · Zod validation · PostgreSQL permissions" },
        { title: "Registration evidence", detail: "QoreX approval · Diana testnet receipt · private details kept off-chain" },
      ],
    },
    technologies: ["React", "TypeScript", "QoreChain SDK", "PostgreSQL", "Zod"],
    links: {
      repository: "https://github.com/Somtiee/REEKLAIM",
      demo: "https://reeklaim.vercel.app/",
      submission: "https://build.qorechain.io/p/reeklaim",
      video: "https://youtu.be/4d4paa653BE",
    },
    images: [
      { role: "cover", src: "/projects/reeklaim/cover.webp", alt: "ReeKlaim’s landing page introducing its lost-and-found workflow", width: 1600, height: 1000 },
      { role: "landing", src: "/projects/reeklaim/landing.webp", alt: "ReeKlaim’s public landing page and recovery entry points", width: 1920, height: 1333 },
      { role: "feature", src: "/projects/reeklaim/directory.webp", alt: "ReeKlaim directory with fictional lost-and-found listings", width: 1920, height: 1333, caption: "The public demo directory shows fictional listings that can be filtered by item or location." },
      { role: "feature", src: "/projects/reeklaim/report.webp", alt: "ReeKlaim’s fictional found-camera report with coarse location and claim preview", width: 1920, height: 1333, caption: "The sample camera report shows a broad location and an entry point to the claim workflow." },
      { role: "mobile", src: "/projects/reeklaim/mobile.webp", alt: "ReeKlaim’s landing page on a narrow viewport", width: 780, height: 1688 },
      { role: "video-frame", src: "/projects/reeklaim/demo-frame.webp", alt: "The captioned ReeKlaim walkthrough introducing the testnet prototype", width: 1920, height: 1080, caption: "A frame from the early walkthrough of the Diana testnet prototype." },
    ],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/REEKLAIM", supports: "Recovery steps, evidence model, testnet integration, and demo data." },
      { kind: "submission", url: "https://build.qorechain.io/p/reeklaim", supports: "Organizer-hosted Build Before Q-Day entry." },
    ],
  },
  {
    slug: "st-helena-customs",
    title: "St Helena Customs Calculator",
    tier: "selected",
    status: "deployed",
    category: "Public utility",
    tagline: "An itemized import-duty estimate",
    description: "A browser-based calculator that itemizes import duty and excise and shows the arithmetic behind the estimate.",
    caseStudy: {
      context: "Estimating duty can involve several goods, rates, and units at once. A total on its own gives the person using the tool little to check.",
      decision: "The calculator exposes the arithmetic on each line. People can see the rate and quantity used for an item before comparing it with the combined estimate.",
      implementation: "React and TypeScript manage tariff selection, quantity or value inputs, and an itemized list. Vite ships the calculations as a static browser application.",
      demoScope: "The public calculator can produce a worked example without an account. It provides an independent estimate for planning.",
    },
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    links: {
      repository: "https://github.com/Somtiee/ShCustomsCalculator",
      demo: "https://sh-customs-calculator.vercel.app/",
    },
    images: [
      { role: "cover", src: "/projects/st-helena-customs/cover.webp", alt: "St Helena Customs Calculator with its searchable tariff list", width: 1600, height: 1000 },
      { role: "feature", src: "/projects/st-helena-customs/example.webp", alt: "St Helena Customs Calculator itemizing a synthetic bag quantity", width: 1920, height: 1333, caption: "A worked example shows the quantity, unit rate, and itemized estimate." },
    ],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/ShCustomsCalculator", supports: "Browser-only implementation and duty calculation method." },
      { kind: "deployment", url: "https://sh-customs-calculator.vercel.app/", supports: "Public calculator interface." },
    ],
  },
  {
    slug: "confpay",
    title: "ConfPay",
    tier: "selected",
    status: "hackathon-prototype",
    category: "Privacy engineering",
    tagline: "Confidential payroll and vesting on Solana",
    description: "A payroll prototype with separate employer and worker portals, client-side encryption and a Solana program. The repository documents an Inco privacy integration.",
    caseStudy: {
      context: "Employer and worker payroll tasks involve different information. A privacy-focused workflow needs to account for what each role can access and where sensitive data is handled.",
      decision: "ConfPay separates the employer and worker entry points and moves encryption into the client. The public interface makes the role distinction clear before asking people to enter either portal.",
      implementation: "The source documents an Anchor program written in Rust and an Inco integration alongside the prototype’s client-side encryption design.",
      demoScope: "The deployed prototype exposes the two portal entry points. The repository describes the payroll and vesting flows.",
    },
    technologies: ["Solana", "Rust", "Anchor", "Inco FHE"],
    links: {
      repository: "https://github.com/Somtiee/confpay",
      demo: "https://confpay.vercel.app/",
    },
    images: [
      { role: "cover", src: "/projects/confpay/cover.webp", alt: "ConfPay’s public employer and worker portal entry points", width: 1600, height: 1000 },
    ],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/confpay", supports: "Payroll and vesting scope, encryption design, and program stack." },
      { kind: "deployment", url: "https://confpay.vercel.app/", supports: "Deployed employer and worker entry points." },
    ],
  },
  {
    slug: "decendrive",
    title: "DecenDrive",
    tier: "selected",
    status: "developer-preview",
    category: "Encrypted storage",
    tagline: "Encrypted file sharing on Sui",
    description: "A wallet-based file sharing project with client-side Seal encryption, Walrus blob storage and Sui access rules documented in the repository.",
    caseStudy: {
      context: "Sharing an encrypted file involves two decisions: where to store it and who can open it. The interface needs to explain both without hiding the access rules.",
      decision: "DecenDrive brings upload and wallet-based sharing into one file workspace. It separates encrypted blob storage from the rules that govern access.",
      implementation: "The documented Next.js and Move implementation pairs Seal encryption in the client with Walrus storage and Sui-based access conditions.",
      demoScope: "The public landing page explains the workflow. Opening the drive and exercising its sharing features requires a compatible wallet.",
    },
    technologies: ["Next.js", "Sui", "Move", "Walrus", "Seal"],
    links: {
      repository: "https://github.com/Somtiee/DECENDRIVE",
      demo: "https://decendrive-three.vercel.app/",
    },
    images: [
      { role: "cover", src: "/projects/decendrive/cover.webp", alt: "DecenDrive’s public landing page introducing encrypted file sharing", width: 1600, height: 1000 },
    ],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/DECENDRIVE", supports: "Seal, Walrus and Sui access-control architecture." },
      { kind: "deployment", url: "https://decendrive-three.vercel.app/", supports: "Public entry point for the wallet-based file workspace." },
    ],
  },
  {
    slug: "swaparc",
    title: "SwapArc",
    tier: "archive",
    status: "archived",
    tagline: "An early Arc stablecoin swap protocol",
    description: "A historical Arc testnet project that explored wallet-connected stablecoin swaps using on-chain pools.",
    technologies: ["Arc", "Solidity"],
    links: { repository: "https://github.com/Somtiee/swaparc" },
    images: [],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/swaparc", supports: "Protocol source and Arc context." },
    ],
  },
  {
    slug: "bulkblast",
    title: "BulkBlast",
    tier: "archive",
    status: "archived",
    tagline: "Bulk distribution on Solana",
    description: "A historical mobile build for sending Solana tokens to multiple recipients.",
    technologies: ["Solana", "TypeScript"],
    links: { repository: "https://github.com/Somtiee/BulkBlast" },
    images: [],
    evidence: [
      { kind: "repository", url: "https://github.com/Somtiee/BulkBlast", supports: "Bulk sender and airdrop project scope." },
    ],
  },
];

export const publishedProjects = projects.filter((project) => project.tier !== "archive");
export const featuredProjects = publishedProjects.filter((project) => project.tier === "flagship");
export const selectedProjects = publishedProjects.filter((project) => project.tier === "selected");
export const archivedProjects = projects.filter((project) => project.tier === "archive");
