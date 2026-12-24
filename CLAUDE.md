# rajveer-research — project rules

Research homepage for Rajveer Singh Pall. Audience: ML faculty opening the site from
outreach emails for Fall 2027 MS applications. Brand vocabulary: research, publications,
research themes; never "portfolio" or "projects" (the "Engineering portfolio" contact
button was placed by the owner and stays).

## Commands

- `npm run dev` — dev server (http://localhost:4321)
- `npm run build` — static build to `dist/`
- `npm run preview` — serve built output (launch config `research-preview`, port 4322)
- `node scripts/build-og.mjs` — regenerate share images (`public/og.png`, `public/og/<slug>.png`), `apple-touch-icon.png` and `favicon.ico` (needs Node 22.18+ and Edge)

## Stack

Astro 7 (static) · GSAP 3.13 (ScrollTrigger/SplitText) · Lenis 1.3 · self-hosted fonts via
Fontsource (Newsreader Variable, Instrument Sans Variable, Fragment Mono) · sharp.
Design system: "Laboratory Paper" (`src/styles/tokens.css`), light only.

## Rules

1. No AI attribution anywhere (commits, code, content). Author: Rajveer Singh Pall.
2. Every number and status must trace to the paper's own current source file or the dossier
   (PATHS). Each paper in `src/data/research.ts` names its source in a comment. Status
   vocabulary: Published, Submitted, Under review, Preprint, In preparation. Never upgrade.
   Statuses follow the CV of 2026-12-15 (`C:\Users\Asus\Downloads\masters\CV_FINAL_2026-12-15\SOURCES.md`),
   which is newer than `D:\grad_school_applications\TRUTH.md`. Show only its six papers: P9, P14, P11, the
   Shift Alarm paper (file `p1_arxiv.pdf`, also called P-1), P5 and P2. Never list P06b (dropped Dec 2026), the
   old P1 (Who Bears the Burden), P3, P4, P6, P7, P8, P10, P12 or P13. P9's external AUC is 0.770 (corrected);
   0.717 appears only as "printed". P14 numbers come from `manuscript/rebuild/macros.tex`, never the October PDF.
3. Venues are named as on the CV. Never name a venue that rejected or is blind-reviewing a paper. Do not link private or anonymised repos
   (knowledgeshift, mental-health-fairness-nlp are private; ddos-xdomain-paper is public).
4. Never show the retracted federated-diabetes numbers (0.757 external AUC, "40% narrower gap",
   21.7% fairness gain) or the withdrawn P7/P8 papers. CPFE stays topic-only (no numbers, no links).
5. All colours, type, spacing and motion via `src/styles/tokens.css`. No raw hex in components.
6. Motion: transform/opacity only; `prefers-reduced-motion` must leave the page fully static,
   and scroll-gated tweens use `immediateRender: false`.
7. Zero dead ends and zero em dashes in visible copy; curly apostrophes. Grep `dist/` before
   calling a change done. Watch Astro whitespace: a line break between an element and text
   collapses, so write `{" "}` where a space must survive.
8. Verify UI at desktop and 375 px with a clean console before claiming done.
9. SEO: every page keeps a unique title (<= 60), description (70 to 160), canonical, one h1 and no heading
   skips. A renamed or removed paper URL needs a permanent redirect in `vercel.json`. After adding a
   paper, rerun `node scripts/build-og.mjs` so its share image exists. Each paper sets `seoTitle` (the words people
   search for, at most 60 characters) and `updated` (the sitemap lastmod: change it only when the page content changes).
   The home h1 carries the full name. `public/rajveer-singh-pall.jpg` is the Person image: keep the URL stable.
10. No LocalBusiness or other schema that does not describe the page: this is a personal research site.

## PATHS

- Content ground truth: `D:\RAJVEER_MASTER_APPLICATION_AI_HANDOFF.md` (the copy under Downloads is stale)
- Manuscripts: `C:\Users\Asus\Downloads\masters\FINAL_MANUSCRIPTS_2026-10-19\_APPLICATION_SHORTLIST\` (use the newest copy of each)
- Paper sources: `D:\Projects\leaderboard-orderings\manuscript\rebuild\` (P14), arXiv 2604.19298v3 and `D:\Projects\IndiaFinBench\paper\arxiv\` (P5),
  `D:\Projects\ddos_xdomain_paper\paper\` (P11), `D:\Projects\ddos_xdomain_paper\research-opportunities\p1\` (Shift Alarm)
- Old portfolio (reference only): `D:\Projects\my_portfolio`

## Identity links (verified)

- GitHub: https://github.com/Rajveer-code
- Hugging Face: https://huggingface.co/Rajveer-code
- ORCID: https://orcid.org/0009-0001-6762-6134
- LinkedIn: https://www.linkedin.com/in/rajveer-singh-pall/
- Scholar: https://scholar.google.com/citations?hl=en&user=47CvVCcAAAAJ
- Email: rajveerpall04@gmail.com

## Plan

Phase plans live in gitignored `PLAN_phase*.md` at repo root. `RESEARCH.md` records the original
design rationale. The abandoned full redesign is kept on branch `backup/leaderboard-redesign-2026-09-16`.
