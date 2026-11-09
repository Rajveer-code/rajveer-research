# Rajveer Singh Pall · AI Research

The research homepage of an AI researcher asking one question across machine
learning evaluation: **do reported results mean what they claim?** Seven papers (one
published, two submitted or under review, one preprint, three in preparation) are
framed as one program, with the leaderboard-orderings audit as the flagship result.

Live: https://rajveer-research.vercel.app

## Homepage

Hero (name and portrait, the seven papers as a table of contents, current status and latest news) → three findings → research vision →
**flagship: which MATH-Hard leaderboard orderings survive a human reader**, with
its discovery figure and method flow → research trajectory → research map (nine themes; a readable list on
phones) → publications with a status filter → research infrastructure → output
counters → open questions → news → about and contact.

## Paper pages: one reading order

Every paper uses the same template (`src/pages/research/[slug].astro`), and a
section appears only when the paper has content for it:

1. Header: breadcrumbs, status, title, authors, one-line discovery, public links
2. The discovery in one figure: a bespoke SVG per paper (`HeroFigure.astro`)
3. The paper in five minutes
4. The research question
5. How it works: method prose and a step flow
6. Experimental results: data figures, key numbers, stated limitations
7. Figures from the paper, optimized at build time
8. What this changes
9. Resources and citation, including what is not public yet and why
10. Related research, ranked by shared themes
11. Previous and next paper in reading order

## Content integrity

- `src/data/research.ts` is the single source of truth. Each paper names its source
  file in a comment, and every number traces to that source or the application
  dossier.
- Status vocabulary is strict and never upgraded: Published, Submitted, Under
  review, Preprint, In preparation. Statuses follow the application record
  (`TRUTH.md` and later dated records), and only the seven papers on the application
  shortlist are shown. Private or anonymised repositories are not linked.
- Scholar citation tags are emitted only for published work and public preprints.

## Search and sharing

- Every page has a unique title, a 70 to 160 character description, a self-referencing
  canonical URL, one h1 and an unbroken heading outline. Paper titles use the words people
  search for (`seoTitle`), and the home h1 carries the full name.
- Structured data (one JSON-LD graph per page): Person and WebSite everywhere,
  ProfilePage on the home page, ScholarlyArticle and BreadcrumbList on paper pages,
  CollectionPage on /research/.
- `sitemap.xml` (with real per-page `lastmod`) and `llms.txt` are generated from the paper data at build time;
  `robots.txt` allows all crawlers and points to the sitemap.
- Every paper has its own 1200x630 share image (`public/og/<slug>.png`).
- `vercel.json` sets security headers and sends slashless URLs and retired or renamed paper URLs to the canonical
  URL with a permanent (308) redirect. Renaming a slug needs a new redirect there.

## Motion and accessibility

GSAP ScrollTrigger with masked kinetic type, Lenis smooth scroll, a site-wide
ambient data field and Astro view transitions. Reveals use
`immediateRender: false` so content is never left hidden, and everything is off
under `prefers-reduced-motion`; readers without JavaScript see all content. Filters
announce their result count, and a skip link leads to the
content.

## Stack

- [Astro 7](https://astro.build): static output, content-driven
- [GSAP 3.13](https://gsap.com): ScrollTrigger, SplitText
- [Lenis 1.3](https://github.com/darkroomengineering/lenis): smooth scroll via `gsap.ticker`
- Self-hosted fonts (Fontsource): Newsreader, Instrument Sans, Fragment Mono
- `sharp`: build-time image optimization, Open Graph image and touch icon

## Develop

```sh
npm install
npm run dev                          # http://localhost:4321
npm run build                        # static build to dist/
npm run preview                      # serve the built output
node scripts/build-og.mjs            # regenerate share images, apple-touch-icon.png and favicon.ico
```

Deploys on Vercel from `main` (framework preset: Astro, output `dist/`). The
sitemap and llms.txt are generated from the paper data at build time.

## Structure

- `src/data/research.ts`: publications, discovery captions, timeline, research
  infrastructure, output counters, news, identity
- `src/components/`: homepage sections (Hero, Highlights, Flagship,
  ResearchMap, Publications, OpenScience, News, Contact, …) and paper-page parts
  (HeroFigure, FigureBars, MethodFlow, PaperFigures)
- `src/pages/research/[slug].astro`: the shared paper template (7 papers)
- `src/pages/research/index.astro`: the publications page with status filters
- `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`: generated crawl files
- `src/data/seo.ts`: canonical URLs, descriptions and schema identifiers
- `vercel.json`: trailing-slash canonicalisation and permanent redirects
- `src/assets/figures/<slug>/`: real publication figures
- `src/styles/tokens.css`: design tokens ("Laboratory Paper": colour, type, spacing, motion)
- `src/scripts/motion.ts`: GSAP and Lenis wiring, reduced-motion safe
- `RESEARCH.md`: original design and technology rationale

Sole author: Rajveer Singh Pall.
