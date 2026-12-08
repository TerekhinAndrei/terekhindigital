# Editorial Policy — Terekhin Digital Media

_Last reviewed: 2026-12-08. Owner: H. Terekhin, Editor-in-Chief._

This document is the operational rulebook for every issue of Terekhin Digital Media. It governs the title's editorial character, the admission criteria for stories, the handling of house interests (rankcaster.ai), and the technical conditions required for Google News inclusion and external citation.

Any deviation from this policy requires sign-off from the Editor-in-Chief and a note on the public `/editorial/corrections` page when the deviation affects a published material.

---

## 1. Mission & Positioning

Terekhin Digital Media is an independent daily business title covering applied AI, MarTech and the venture economy. Its reader is a decision-maker in product, marketing or capital — not a general-interest audience.

The register is restrained analytical English in the tradition of The Economist and the Financial Times: third voice, numbers before adjectives, no word spent that was not earned.

**Reader contract.** For every event of consequence, within 24 hours we explain what happened, which numbers establish it, and what it changes in practice. Lead materials are 700–1 200 words; secondaries 350–500; briefs 110–250.

---

## 2. Topics & Rubrics

The publication covers three thematic columns and a short list of named recurring rubrics. Every material maps to exactly one column and to one rubric. Materials that fit neither are rejected or reshaped; the taxonomy below is the test of fit, not a suggestion.

### 2.1 Columns

**Column A — AI & LLMs** (target share 35%)

In scope: frontier model releases and benchmarks (OpenAI, Anthropic, Google DeepMind, Meta, Mistral, Chinese labs); agentic systems and tool-use in production; evaluation and alignment; inference economics and compute supply; AI research breakthroughs with named primary sources; AI policy and regulation (EU AI Act, US executive actions, UK AISI, Chinese export rules); enterprise deployment patterns.

Out of scope: consumer AI product reviews; social-media drama; unverified capability claims; speculative AGI timelines without a named expert source.

**Column B — MarTech & GEO** (target share 35%)

In scope: generative-engine optimisation (GEO/AEO) and AI search visibility; marketing attribution in an AI-referrer world; Google algorithm updates and antitrust; enterprise MarTech stack consolidation; CDP/CRM/analytics platform shifts; publisher economics in a zero-click environment; brand-mention measurement.

Out of scope: tactical SEO tips; social-media growth hacks; influencer marketing; ad-creative trend posts.

**Column C — Venture & Startups** (target share 25%)

In scope: funding rounds above $50M in AI/MarTech/infrastructure; IPO filings and S-1 analysis; strategic M&A above $500M; Y Combinator and peer-accelerator batch analysis; enterprise AI adoption curves; the compute-infrastructure build-out (Nscale, CoreWeave, Crusoe, Nordic data centres); AI-native startup models.

Out of scope: pre-seed rounds below $5M unless the company is strategically notable; consumer app launches; crypto; retail-investor speculation.

**Residual — Data & Analysis / Opinion / Events** (target share 5%)

The remaining slots carry proprietary data releases, signed opinion columns, and conference dispatches. These are the title's most distinctive outputs per word and the rolling share is enforced as a floor, not a ceiling.

### 2.2 Named Rubrics

Rubrics are recurring formats with a declared cadence, scope and length. Every material is tagged in the `Article` metadata with a `rubric` field; no material runs untagged.

| Rubric | Column | Cadence | Format | Length | Purpose |
|---|---|---|---|---|---|
| **Frontier Watch** | A | daily when news warrants | news report | 350–500 | Frontier-model releases, benchmarks, safety research |
| **Agentic Enterprise** | A | 2× per week | reported feature | 700–1 200 | Multi-step agents in production, with a named buyer |
| **AI Policy Desk** | A | weekly | news report | 350–500 | Regulation, litigation, government procurement |
| **Compute & Capital** | A ∩ C | weekly | news report | 350–500 | Data-centre build-out, GPU supply, AI infrastructure deals |
| **GEO Signal** | B | daily when news warrants | news report | 350–500 | AI-search visibility, citation economics, publisher impact |
| **Stack Rationalisation** | B | weekly | reported feature | 700–1 200 | Enterprise MarTech consolidation, named CMO/CMTO sources |
| **Attribution Desk** | B | 2× per month | analytical | 500–800 | Marketing attribution under AI-referrer traffic |
| **Google Watch** | B | at each core update | news report | 350–500 | Algorithm updates, antitrust, Search policy |
| **Round Report** | C | daily when news warrants | brief | 110–250 | Funding rounds, with lead investor and ARR multiple |
| **S-1 Teardown** | C | at each filing | analytical | 700–1 200 | IPO prospectus analysis, concentration-risk focus |
| **Cohort Memo** | C | monthly | analytical | 500–800 | YC batches, corporate-accelerator cohorts, thematic reads |
| **Data Desk** | Residual | 1–2× per month | proprietary data | 700–1 200 | House research releases — the citation engine |
| **Weekly Signal** | Residual | weekly | signed opinion | 800–1 000 | Editor's analytical column, replaces one secondary |
| **Dispatch** | Residual | at each event | reported feature | 500–800 | Conference coverage with named sources on the floor |
| **Corrections** | Standing | as needed | — | — | Public ledger, see §6 |

### 2.3 Allocation Rules

- Every issue carries at least one rubric from each of columns A, B and C.
- `Data Desk` runs at most twice per month, and no more than once in the same calendar week — this is the ceiling for proprietary RankCaster data releases.
- `Weekly Signal` runs once per week in place of one secondary and is bylined by the Editor-in-Chief or a named guest contributor.
- `Round Report` briefs do not exceed three in a single issue; a fourth round goes to the next day's issue.
- Rubrics are tracked in the rolling 28-day window: if any Column A/B/C rubric has not published in 14 days, the editorial lead flags it in the weekly retrospective.

### 2.4 What the Publication Does Not Cover

The exclusions are as load-bearing as the inclusions, because they define the title's character.

- Consumer gadget reviews and lifestyle tech.
- Crypto, Web3, token economies.
- Clickbait AI capability claims without primary-source grounding.
- Personality coverage, executive drama, Twitter/X spats.
- Press-release rewrites without added reporting.
- Sponsored content (the publication does not run advertising at launch; if it does later, it will carry explicit `sponsored` tagging and its own disclosure line, and will never share the Data Desk rubric).

---

## 3. Issue Architecture

Every issue is composed of eight materials in a fixed shape, with two scheduled exceptions.

| Slot | Count | Size | Target length |
|---|---|---|---|
| Lead | 1 | `xl` | 700–1 200 words |
| Secondary | 2 | `md` | 350–500 words |
| Briefs | 5 | `xs` / `sm` | 110–250 words |

**Column balance (rolling quarter):** AI/LLMs 35% · MarTech/GEO 35% · Venture/Startups 25% · Data & Analysis + Opinion 5%.

**Weekly Signal.** Once per week, a single `lg` analytical column replaces one secondary. This is authored analysis, not news aggregation, and is the column the publication currently under-produces.

**Special edition.** For a Category-A event — a frontier model release, an M&A above $5B, a material regulatory shift — the eight-slot shape is suspended and the issue is rebuilt around the event.

---

## 4. Cadence

Publication runs five issues per week, Monday to Friday, in the 06:00–07:00 UTC window. Weekends carry a lighter Weekend Digest (3 briefs plus a reading recommendation), which still satisfies the Google News freshness signal.

Gaps longer than 48 hours are never acceptable: if the news cycle is empty, the slot is filled by the Signal column or by a Data Desk release. The previous practice of five-day gaps (as between Issues 205 and 206) is discontinued.

---

## 5. Originality & Citability

This is the single most important section. It is the minimum standard both for Google News admission and for external citation by journalists and analysts.

1. **Primary-source rule.** Every Lead and Secondary must contain at least one of: a proprietary calculation, a direct quote from a named speaker, or a link to a primary document (S-1, press release, pre-print, court filing). A rewrite of TechCrunch without added value does not run.
2. **One claim, one check.** Every quantitative statement is backed by a source — a link or footnote. Estimates are stated as intervals ("$3–4 billion" rather than "around $3.5 billion").
3. **Three-number rule.** A Lead must carry at least three quantitative facts in body text. Numbers are what gets cited.
4. **Minimum lengths.** Lead ≥ 700 words, Secondary ≥ 350, Brief ≥ 110. Below these thresholds, material is at risk from Google's thin-content classifier.
5. **Attribution in teaser.** If the key fact in a teaser is drawn from a third party, that third party is named in the teaser itself. This defends against the charge of headline-theft and raises the material's standing with the originating outlet.

---

## 6. House-Interest Policy (rankcaster.ai)

rankcaster.ai is the publication's majority shareholder and a company covered by the publication. The reader is owed unusual clarity on how this is handled.

1. **The 1-of-8 rule.** No issue carries more than one material in which RankCaster is the primary subject (its own research, product, customer case). The only exception is a hard-news event about the company (funding round, launch, partnership), capped at two per quarter.
2. **Lead gating.** RankCaster appears as the Lead subject only when the news is a proprietary study of at least 1 000 observations with declared methodology. Issue 206 (8 058 observations) is the template; a comparative scorecard like Issue 208 is a borderline case and sits more naturally as a Secondary.
3. **Equal-handshake rule.** In any comparative material — scorecards, rankings, category reviews — RankCaster is listed in alphabetical or methodological order, assessed against the same criteria as every competitor, and its weaknesses are stated explicitly. No comparative material concludes with RankCaster winning on every axis.
4. **Disclosure line.** Any material in which RankCaster is the subject or the source of numbers carries a one-line disclosure at the foot of the first paragraph: *"Data: RankCaster AI, publisher of this title."* This does not weaken citability; for professional journalists it strengthens it.
5. **PR through data, not mentions.** The subtle-PR mechanic is the Data Desk release — a methodologically disclosed market cut (GEO/AEO rates, citation thresholds, mention-share redistributions) that external outlets quote. The brand is lifted by third-party citation, not by in-house name-dropping.
6. **Forbidden practice.**
   - Seed linkbuilding to rankcaster.ai inside briefs.
   - Marketing register ("leading platform", "industry-first") in body text.
   - Comparative material in which RankCaster wins across every criterion.
   - Burying the disclosure line, or placing it in the footer alone.

The ceiling for the quarter: materials in which RankCaster is the subject ≤ **12%** of the total count.

---

## 7. Sourcing Standard

- **Named** — name and position stated.
- **Sourced-anonymous** — role, company, and the specific reason anonymity was granted.
- **Document** — link to the primary filing or release.

"Industry insiders" and similar untraceable formulations do not run.

**Author pages.** Every byline resolves to a public author page at `/authors/<slug>`, carrying a biography, portrait, LinkedIn link, and the author's archive. This is a precondition for Google Publisher Center acceptance. Where a pen name is used, the public page must carry the note "Pen name of …" with the real editor named.

**Conflict-of-interest line.** Where RankCaster is an investor, partner or customer of the covered company, that fact is disclosed at the foot of the first paragraph.

**Corrections.** Corrections are appended to the material in place, dated, with the substance of the correction stated. History is not rewritten. The index at `/editorial/corrections` lists every correction made.

---

## 8. What Makes a Material Citable

External journalists cite us when we deliver one of four things. The weekly retrospective checks that at least two materials in the week satisfy at least one of them.

1. **A number that is nowhere else** — proprietary study, proprietary survey, proprietary aggregation.
2. **A named source with a quote** that is hard for the next journalist to obtain.
3. **A frame or a term** that is cheaper to quote than to rephrase ("the RankCaster threshold", "the compute-cost crossover").
4. **A timeline or scorecard** that is cheaper to cite than to reconstruct.

---

## 9. Technical Floor (Google News) and AI Assistance

These are the conditions for Publisher Center admission and Top Stories eligibility. They are enforced in the pre-publication checklist.

- `NewsArticle` JSON-LD on every material, with `datePublished`, `dateModified`, `author` (resolving to the author page), `publisher`, `headline` ≤ 110 characters.
- `/sitemaps/news.xml` listing every material published in the last 48 hours.
- Canonical URLs are stable, slugs do not change, and renames carry a 301 redirect.
- Public pages exist for: About, Editorial Standards (this document), Ownership & Funding, Masthead, Contact, Corrections, **AI Use** (`/editorial/ai-use`).

### 9.1 AI-Assisted Production

The publication uses AI assistance in drafting, research and layout. Google's own guidance on `Automatically-generated content` permits AI-assisted material when it is helpful, original, and does not deceive the reader about authorship. The following rules operationalise that permission.

- **Disclosure field.** Every `Article` carries an `ai_assisted: true | false` field. When `true`, the article renders a one-line disclosure in the footer: *"This article was drafted with AI assistance under the editorial oversight of the named author. See `/editorial/ai-use`."*
- **Named human accountability.** Every `ai_assisted: true` material still carries a real byline. The byline is the person who is accountable for the material — not a fiction. Pen names are permitted only when the pen name's public author page states the real editor it refers to.
- **Editor-of-record approval.** No `ai_assisted: true` material ships without being approved by the Editor-in-Chief or a named deputy editor. Approval may be in batch at the issue level, recorded in the commit message (`Reviewed-by:` trailer); it does not have to be line-by-line.
- **Verification obligation.** Every quantitative claim, named person and named company in an `ai_assisted: true` material is verified against the primary source before approval. The verification is the editor's responsibility, not the model's.
- **Public AI-use page.** `/editorial/ai-use` states, in plain language: what AI models are used; which parts of the workflow (drafting, research, image selection, headline iteration) they are used for; what the human editor verifies before publication; and how the reader can flag an error.
- **No fabrication, ever.** AI assistance does not authorise invented quotes, people, companies or numbers. A material that cannot be verified against a primary source is dropped, regardless of how well it reads.

### 9.2 Byline Transparency

Where a byline is a pen name, the corresponding `/authors/<slug>` page states the real editor the pen name refers to and the AI-assistance policy under which the material was produced. This preserves the literary convenience of a stable byline while meeting Google Publisher Center's requirement that readers can identify who stands behind the material.

---

## 10. Metrics (90-day review)

- Admission to Google News Publisher Center within 60 days.
- At least 10 external citations or backlinks per month on materials of `md` size or larger.
- Share of direct traffic ≥ 25% within six months (the loyalty signal).
- Share of materials with RankCaster as subject ≤ 12% of the quarter's volume.
- At least three citations per quarter in top-tier industry newsletters (Stratechery, Platformer, The Rundown, Lenny's or equivalents).

---

## 11. Pre-Publication Checklist

Every issue is checked against the following before it is pushed to production. Failures block the publish.

1. Eight slots filled (1 lead · 2 secondary · 5 briefs), or special-edition note recorded in the commit message.
2. Every material carries a declared `category`, `rubric` and `author`, and the author resolves to a public page.
3. Each of columns A, B and C is represented by at least one material in the issue.
4. Lead ≥ 700 words and carries ≥ 3 quantitative facts; Secondary ≥ 350; Brief ≥ 110.
5. Column mix inside the rolling four-week window is within ±5 points of the target (35 / 35 / 25 / 5).
6. Rubric caps hold: `Data Desk` ≤ 2 per month and ≤ 1 per calendar week; `Round Report` ≤ 3 per issue; `Weekly Signal` exactly once per week.
7. RankCaster-as-subject count for the quarter is ≤ 12%, and no RankCaster-subject material appears without the disclosure line.
8. Every number in Lead and Secondary resolves to a primary source (link or footnote).
9. At least one material in the issue addresses a current Google Trend inside the publication's topic set.
10. Technical floor passes: JSON-LD valid, news sitemap updated, canonical URL stable, `publishedAt` in the correct UTC window.

An automated version of this checklist is wired as `scripts/check-issue.mjs` (see Section 11) and runs as a pre-commit hook.

---

## 12. Automation Hook

The checklist above is enforced in CI by `scripts/check-issue.mjs`. The script reads `src/lib/seed.ts` (and, in future, any `issues/*.ts` modules), validates the most recent issue against the policy, and exits non-zero on violations. It is wired to the `prebuild` step and to `.husky/pre-commit` so that an issue that breaks the policy cannot be shipped silently.

Policy changes that relax any clause above require a signed commit by the Editor-in-Chief and a note on `/editorial/corrections`.
