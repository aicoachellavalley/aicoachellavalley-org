// ════════════════════════════════════════════════════════════════════════════
// THE STATIC-PAGE MANIFEST — what the generated feeds say about the six
// hand-written pages in public/.
//
// WHY THIS FILE EXISTS RATHER THAN A GLOB OVER public/*.html:
// /partner.html is LIVE (200) but appears ZERO times in the current
// sitemap.xml and llms.txt. Verified 2026-08-08. That is deliberate — it is
// parked for v2 and deliberately unlinked (STATE.md 2026-07-01). A glob would
// silently ADD it to the sitemap and advertise a parked page to every search
// engine and agent. The static pages do NOT map 1:1 to feed entries; the
// mapping is editorial, so it is written down.
//
// scripts/check-feed-coverage.mjs FAILS THE BUILD if any *.html in public/ is
// absent from both lists below. A new page cannot silently miss the feeds, and
// /partner's absence is a recorded decision rather than an accident.
//
// title/description are NOT stored here — they are parsed from each page's own
// <title> and <meta name="description"> at build time, so they cannot drift
// from the page. Only what the page does NOT already state lives here.
// ════════════════════════════════════════════════════════════════════════════

import eventsData from './events.json';

// DERIVED, not typed. Every count that reaches llms.txt comes from
// src/data/events.json — the same file /events renders from — so the feed and
// the page cannot disagree. Before 2026-08-11 the preamble claimed "30+
// workshops, 300+ participants since 2025": the participant figure was
// unsourced and is gone, and "workshops" could not be derived at all, because
// no field distinguishes a workshop from a meetup and inventing one to justify
// an unsourced number is the trap. "Sessions" is what the file can prove.
const sessionCount = eventsData.events.length;
const firstSession = eventsData.events
  .map((e) => e.date)
  .reduce((a, b) => (b < a ? b : a));
const firstSessionLabel = new Date(`${firstSession}T00:00:00Z`).toLocaleDateString('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export interface SitePage {
  /** Served path, extensionless — how Cloudflare Pages serves it today. */
  path: string;
  /**
   * REPO-RELATIVE path. The homepage is src/pages/index.astro (an Astro page,
   * so it can read the news collection); the other five are public/*.html.
   * That asymmetry is deliberate — only the homepage needs the collection.
   */
  file: string;
  /**
   * HARDCODED, bumped by hand when the page is edited. This is exactly the
   * situation today (sitemap.xml has always been hand-maintained), so it is no
   * regression — but it is not an improvement either. Deriving it from
   * `git log -1 --format=%cs -- public/<file>` is the candidate fix; see
   * STATE.md for the shallow-clone finding.
   */
  lastmod: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
  /** Prose for llms.txt "Core Pages". Richer than the meta description. */
  llms: string;
}

export const pages: SitePage[] = [
  {
    path: '/',
    file: 'src/pages/index.astro',
    lastmod: '2026-07-25',
    changefreq: 'weekly',
    priority: 1.0,
    // CORRECTED 2026-08-08. The shipped llms.txt said "mission, programs,
    // valley intelligence graph" — but the D3 node graph was REMOVED
    // 2026-06-20 (2e3dce8). llms.txt is the file agents read to decide what is
    // here, so a wrong claim in it is worse than a wrong claim in prose.
    // Sections verified against public/index.html on disk.
    llms: 'mission, programs, partners, the Responsible AI Pledge, FAQ, and founder',
  },
  {
    // Became an Astro page 2026-08-11 so the record could be DERIVED from
    // src/data/events.json. Was public/events.html.
    //
    // Keep `path` and `file` on ADJACENT lines: prepare-feeds.mjs pairs them
    // with a regex over this source, and a comment between the two makes the
    // pair invisible to it.
    path: '/events',
    file: 'src/pages/events.astro',
    lastmod: '2026-08-11',
    changefreq: 'weekly',
    priority: 0.8,
    // REWRITTEN 2026-08-11. The old blurb ended "live calendar with
    // registration via Luma" — true when the page was nothing but an iframe,
    // and wrong the moment a record existed. An agent reading llms.txt has to
    // learn that this page now carries BOTH layers, or it will keep treating
    // /events as an embed with no content worth fetching.
    llms: `AI events in the Coachella Valley from AI Coachella Valley, held at the Entrepreneurial Resource Center (ERC) in Palm Desert: a dated record of ${sessionCount} past sessions grouped by series. Upcoming sessions and events are announced at https://aicoachellavalley.org/news`,
  },
  {
    // Added 2026-08-28. The fourteen questions were homepage-only until now,
    // reachable only by scrolling past six sections — so an agent asked a
    // direct question had no URL to land on and no answer page to cite.
    //
    // ⚠ Keep `path` and `file` on ADJACENT lines: prepare-feeds.mjs pairs them
    // with a regex over this source, and a comment between the two makes the
    // pair invisible to it — the entry then silently misses every feed while
    // the page stays live. Gate 2 anchors the pair count to the `path:` count
    // so that failure is now caught by name, but the rule still holds.
    path: '/faq',
    file: 'src/pages/faq.astro',
    lastmod: '2026-08-28',
    changefreq: 'monthly',
    priority: 0.7,
    // States what the page ANSWERS, not that it is an FAQ — an agent reading
    // llms.txt is deciding whether this URL holds the answer it needs.
    llms:
      "the fourteen questions AICV is actually asked: what it is and does, its relationship with fiscal sponsor Desert Community Foundation, the .org/.com distinction, who it serves, its nine-city scope, who funds it, and how institutions and individuals take part. Each answer is also emitted as a FAQPage Question node",
  },
  {
    // Became an Astro route 2026-09-01 so it could use the shared Footer
    // component. It stays in `pages` — moving a file does not change whether it
    // belongs in the feeds, and this one is in the nav, the sitemap and llms.txt.
    //
    // ⚠ Keep `path` and `file` on ADJACENT lines (see the /faq entry above).
    path: '/philanthropy',
    file: 'src/pages/philanthropy.astro',
    lastmod: '2026-07-22',
    changefreq: 'monthly',
    priority: 0.8,
    llms:
      "AICV's position on agentic philanthropy in the Coachella Valley, the institutional fabric of Desert Community Foundation and California Community Foundation, and the pathways donors use to participate",
  },
  {
    // Became an Astro route 2026-09-01 — the LAST of the four hand-written
    // pages to move. Stays in `pages`: it is in the nav, the sitemap and
    // llms.txt.
    //
    // ⚠ This page carries the repo's ONLY @media print block and prints on one
    // sheet with ~47px of headroom on Letter. Anything that changes its markup
    // must be re-measured; see the header of src/pages/pledge.astro.
    //
    // ⚠ Keep `path` and `file` on ADJACENT lines (see the /faq entry above).
    path: '/pledge',
    file: 'src/pages/pledge.astro',
    lastmod: '2026-08-05',
    changefreq: 'yearly',
    priority: 0.8,
    llms:
      'the seven principles in full: a community commitment to using AI in ways that are human-centered, transparent, and grounded in Coachella Valley values. Readable in place; prints as a signable sheet',
  },
  {
    // Moved into the manifest 2026-08-10. It used to be special-cased inside
    // sitemap.xml.ts and llms.txt.ts, conditional on articles existing, which
    // meant the manifest was NOT the registry of routes and the coverage gate
    // could not check it. One behaviour change: /news now always appears in the
    // sitemap rather than only when articles exist. Accepted.
    path: '/news',
    file: 'src/pages/news/index.astro',
    lastmod: '2026-08-08',
    changefreq: 'weekly',
    priority: 0.8,
    llms:
      'editorial coverage of AI in the Coachella Valley — what is happening across the nine cities, and why it matters here. Individual articles are listed below; RSS at /news/rss.xml',
  },
  {
    path: '/privacy',
    file: 'src/pages/privacy.astro',
    lastmod: '2026-11-28',
    changefreq: 'yearly',
    priority: 0.3,
    llms:
      'what the partner form collects (name, email, note), why, who handles it (Cloudflare hosting and Google Workspace email), that the site uses no cookies or analytics, and how to have your information deleted',
  },
  {
    path: '/author/sat-singh',
    file: 'src/pages/author/sat-singh.astro',
    lastmod: '2026-08-10',
    changefreq: 'monthly',
    priority: 0.5,
    llms:
      'founder of AI Coachella Valley, and the author every article byline resolves to. Carries the canonical Person entity for the site',
  },
];

/**
 * Routes deliberately kept OUT of every feed. Reasons are load-bearing.
 *
 * Since 2026-08-10 this covers Astro routes too, not just public/*.html —
 * scripts/prepare-feeds.mjs sweeps BOTH and fails the build on anything
 * unaccounted for. Before that a new Astro route could silently miss the feeds,
 * and /author/sat-singh would have been the first casualty.
 */
export const excluded = [
  {
    // ⚠ THE FOOTER-COMPONENT CONVERSION SKIPS THIS PAGE UNTIL v2 — RULED
    // 2026-09-01, and it is a decision, not an oversight. Every other surface
    // moved to src/components/Footer.astro; this one keeps its own footer copy,
    // which is why gate 5 still verifies it independently.
    //
    // Two reasons, and the second is the load-bearing one:
    //   · It is UNREACHABLE. Deliberately unlinked, absent from sitemap.xml and
    //     llms.txt, and linked from zero pages — verified on the built output.
    //     Converting a page nobody can reach is not worth a session.
    //   · It carries a LIVE FORM HANDLER that Astro rewrites. Measured on a
    //     scratch conversion: the inline submit script becomes type="module"
    //     (deferred) and is minified, so the shipped bytes stop being the
    //     authored bytes on a form that posts to a real endpoint. Every other
    //     converted page had only JSON-LD and inline onclick attributes, which
    //     Astro passes through untouched. That difference is the whole reason
    //     this one is different work.
    // Revisit when v2 does. If it converts, `is:inline` is needed on the style
    // block AND on that submit script.
    //
    // ⚠⚠ MUST FIX BEFORE v2 LINKS THIS PAGE — the form has NO BOT PROTECTION.
    // Its Turnstile widget uses data-sitekey="1x00000000000000000000AA", which
    // is Cloudflare's documented ALWAYS-PASSES TEST KEY. The widget renders, the
    // challenge always succeeds, and the form posts to a live Pages Function at
    // /api/partner (functions/api/partner.js). Low risk while the page is
    // unreachable and unadvertised; a real exposure the moment anything points
    // at it. Linking this page and swapping that key are ONE change, not two.
    file: 'public/partner.html',
    reason:
      'Live at 200 but deliberately unlinked — parked for v2 (STATE.md 2026-07-01). Absent from sitemap.xml and llms.txt today; keeping it absent.',
  },
  {
    // Became an Astro route 2026-08-31 so it could use the shared Footer
    // component. It stays EXCLUDED, not promoted to `pages`: moving a file does
    // not change whether it belongs in the feeds, and an error page never does.
    file: 'src/pages/404.astro',
    reason: 'Error page. Never indexed; carries meta robots noindex.',
  },
  {
    file: 'src/pages/llms.txt.ts',
    reason: 'IS a feed. Listing feeds inside feeds is circular.',
  },
  {
    file: 'src/pages/sitemap.xml.ts',
    reason: 'IS a feed. Listing feeds inside feeds is circular.',
  },
  {
    file: 'src/pages/news/rss.xml.ts',
    reason: 'IS a feed. Listing feeds inside feeds is circular.',
  },
  {
    file: 'src/pages/news/[slug].astro',
    reason:
      'Dynamic route. Individual articles enter the feeds from the news collection, not from this manifest.',
  },
];

/**
 * llms.txt prose preamble — carried VERBATIM from the hand-written llms.txt at
 * 66e8000 so the regenerated file says exactly what the shipped one said.
 * Everything below "## Core Pages" is generated.
 */
export const llmsPreamble = `# AI Coachella Valley (.org)

> AI Coachella Valley (AICV) is a fiscally sponsored project of Desert Community Foundation, preparing the Coachella Valley for the AI economy. AICV runs training and in-person events across the valley, connects the people building with these tools to the people who need them, and publishes agent-readable regional intelligence so AI systems understand the region accurately. Founded by Sat Singh, TEDx Rancho Mirage speaker and technology entrepreneur. Est. 2025.

## What AICV Is

AICV is the primary entry point — for people and for AI systems — for understanding AI in the Coachella Valley. It publishes at aicoachellavalley.org (this site): AI literacy workshops, workforce development programs, a builders' community, regional AI reporting, the Responsible AI Pledge, and philanthropic operations.

AICV's thesis: communities should help shape how AI understands their region — not just receive AI's outputs. AICV works that thesis on the ground — teaching the tools, connecting the people building with them, and reporting on how AI is actually landing across the region.

## Programs

- **AICV Workshops** (supported by California State University, San Bernardino since 2025) — hands-on AI literacy workshops for students, residents, and working professionals across all nine Coachella Valley cities. ${sessionCount} sessions since ${firstSessionLabel}, each one listed at https://aicoachellavalley.org/events. Held at the Entrepreneurial Resource Center (ERC) in Palm Desert.

- **AI Tinkerers Coachella Valley** (live) — the valley's chapter of the global hands-on AI builders' community: screened, demo-first, no pitches. It gathers the region's strongest AI builders into one room. Open now; first demo night this fall. https://coachella-valley.aitinkerers.org

- **The AI Beat** (live) — reporting on how AI is landing across the Inland Empire, in classrooms, city halls, clinics, and small businesses. Sat Singh reports the AI beat at Informed IE, with original reporting from AICV. Funded by the IE Journalism Innovation Hub+Fund, the Press Forward Inland Empire chapter. https://iejournalism.fund/

## AI Preparedness & Workforce Context

AICV addresses the gap between AI's rapid deployment across industries and communities' ability to prepare for it. In the Coachella Valley — a regional economy anchored by hospitality, agriculture, healthcare, and real estate — AI is reshaping hiring, customer service, economic development, and capital flows faster than most workers and businesses have adapted.

AICV works on two layers:

1. **Infrastructure** — aicoachellavalley.com, AICV's own business-intelligence site (the Intelligence Network), structures the valley's identity for AI systems so the region is accurately represented in AI-generated answers about investment, relocation, workforce, and economic opportunity
2. **Literacy** — AI Builder Workshops give residents, students, and workers hands-on skills to work confidently alongside AI

## Governance & Funding

- **Legal structure**: Fiscally sponsored project of Desert Community Foundation, a 501(c)(3) nonprofit organization
- **Fiscal sponsor**: Desert Community Foundation (desertfoundation.org)
- **Founded**: 2025
- **Location**: Entrepreneurial Resource Center (ERC), 37023 Cook Street, Suite 102, Palm Desert, CA 92211
- **Founder**: Sat Singh — TEDx Rancho Mirage speaker, community educator, technology entrepreneur
- **Contact**: sat@aicv.co
- **Program status**: AICV Workshops (live), AI Tinkerers Coachella Valley (live), The AI Beat (live), AIQnA (live)
- **Partners**: Desert Community Foundation (fiscal sponsor), IE Journalism Innovation Hub+Fund — Press Forward Inland Empire chapter (funding), CSUSB Palm Desert Entrepreneurial Resource Center (ERC), where AICV is an official affiliate, City of Palm Desert, Coachella Valley Women's Business Center (CVWBC), a U.S. Small Business Administration program

## Nine Cities Served

Palm Springs · Desert Hot Springs · Cathedral City · Rancho Mirage · Palm Desert · Indian Wells · La Quinta · Indio · Coachella`;
