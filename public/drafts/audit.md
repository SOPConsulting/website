# SOP website: AI-slop audit, copy deck and art direction

Scope: read-only audit of the website repository at commit `c356f09` (main, clean). Nothing in the repo was changed.
Method: source read of every file in the brief, plus a visual check of all 3 brand files, all 15 project images and all 4 team portraits. The site was **not** rendered in a browser for this pass, so the grades come from the source, not from live screenshots. Anything that depends on runtime state (for example whether `NEXT_PUBLIC_DRAFT=false` is set on Vercel) is marked as unverified.
Rubric: `design-review` checklist (10 categories, letter grades, High = −1 letter, Medium = −½), `design-shotgun` doctrine (omit, then omit again; no happy talk), `design-html` craft floor (no invented claims, no buzzwords, content visible by default, sentence-case).

---

## 1. Forensic AI-slop audit

### 1.1 Headline scores

| | Grade | Verdict |
|---|---|---|
| **Design Score** | **C** (borderline C−) | The fundamentals are sound: 17px body, 1.65 line height, 62ch measure, real focus rings, an accessible form, honest data model. Underneath sits a stack of borrowed "premium consultancy" decoration that does the talking the content should do. |
| **AI Slop Score** | **D** | A reader recognises the template within one scroll: black and gold "luxury" bands, a glowing hero orb on a blueprint grid, an animated chart of invented data, tracked-caps kickers with a dash on every section, giant ghost numerals, and prose that leans on "We don't X. We Y." |

### 1.2 Category breakdown

| Category (weight) | Grade | Driving findings |
|---|---|---|
| Visual hierarchy (15%) | C | H: the hero's animated `DecisionLine` chart competes with the H1 for the focal point. M: `data-index` ghost numerals. M: amber review boxes interrupt every card (draft mode). |
| Typography (15%) | C | H: tracked uppercase micro-labels on more than 12 element types. M: weight 200/300 Jost at 5.4rem reads faint on `#111316`. M: off-scale sizes (11.5, 12.5, 13.5, 14.5, 15.5px). Polish: no `text-wrap: balance`. Body text passes. |
| Spacing & layout (15%) | C | H: nine separate 1px-hairline box grids give content of unequal weight identical boxes. M: dozens of inline `style={{ marginTop: 18 }}` overrides, so the rhythm is hand-tuned per instance and has no system. |
| Color & contrast (10%) | C | M: faux-luxury ink and brass palette with alternating dark/ivory bands. M: the review amber `#b45309` sits next to brass `#c9a03a`, so a warning reads as brand colour. M: the footer uses the dark mark on near-black. |
| Interaction states (10%) | C | H: portraits are grayscale until hover, which on touch devices means always grayscale. M: `transition: all` on filters. Polish: image hover-zoom on every card. Focus rings are good. |
| Responsive (10%) | B | Nav collapses properly, grids stack, inputs use correct types. Founders row on the homepage uses fixed 180px flex items. |
| Content quality (10%) | D | H: em-dash cadence (47 across the source, most in visible copy). H: antithesis formula throughout. M: instruction blocks ("Useful to include"). M: draft notes shown on public pages. |
| AI slop (5%) | D | See 1.3. |
| Motion (5%) | D | H: `.js .reveal` hides content at opacity 0 until a client observer runs. M: a 3.4-second chart choreography. M: staggered reveal on nearly every block. |
| Performance feel (5%) | B | `next/image`, `display: swap` fonts, a small logo. The logo is `unoptimized` and the hero chart animates on load. |

Weighted: (2×15 + 2×15 + 2×15 + 2×10 + 2×10 + 3×10 + 1×10 + 1×5 + 1×5 + 3×5) / 100 = **1.95 → C**.

### 1.3 Slop patterns, with evidence

**A. Faux-luxury palette and banding** (blacklist: cookie-cutter section rhythm; tell: "dark because it's premium")
- `app/globals.css:6-15`: `--ink #111316`, `--brass #c9a03a`, `--brass-2 #e2b845`, `--ivory #f3eee5`. This is the stock "black and gold consultancy" kit. The comment on line 3 says it is "drawn from the logo", but the logo is graphite, sand and a saturated yellow on white (`public/brand/sop-logo.png`). It is a light mark, and nothing in it suggests near-black pages.
- `app/globals.css:97-98`: `.dark` and `.ivory` utilities drive the band rhythm. Homepage order (`app/page.tsx:22, 48, 82, 109, 147, 175, 229`): dark, paper, ivory, dark, paper, dark, ivory, then the dark footer. Every section is the same height class (`.section`, `globals.css:95`). The pattern repeats on About (`about/page.tsx:79, 92, 119, 141, 175, 198`) and Services.
- `app/globals.css:60`: brass `::selection`. `:129`: brass primary button. `:314`: `.hero h1 em` in gold. Gold is used for every kind of emphasis, so it marks nothing in particular.

**B. Hero glow orb and drafting grid** (detector: `[radial-halo]`, `[codex-grid-background]`)
- `app/globals.css:292-303`: `.hero::before` is a 64px blueprint grid faded with a radial mask.
- `app/globals.css:304-311`: `.hero::after` is a 900×900px radial brass glow, offset top-right. This is the "dark-mode spotlight" in its usual form.
- `app/globals.css:337`: the `.decision-line` panel adds a faint white gradient on top, so the hero has three decorative layers before any content.

**C. Decorative fake diagrams** (tells: "generated SVG doodles in place of art direction", "sparklines filling space where content should be", `[shape-assembled-illustration]`)
- `components/DecisionLine.tsx:14-18, 88-107`: the homepage hero visual. The bars (10 / 40+ / 50+) come from the deck, but the gold "Cost committed (indicative)" curve on line 90 is an invented Bézier with no source. Lines 6-7 admit it is "qualitative". A chart that looks like data but isn't data is the most damaging slop on the site, because SOP sells cost discipline. The draw animation (`globals.css:356-361`) takes 0.4s + 2.6s, and the end dot fades in at 2.6s (`DecisionLine.tsx:96`).
- `components/Graphics.tsx:81-129`: `Orbit` puts six stakeholders on a dashed circle with gold spokes to a black disc labelled "S·O·P / ONE AUTHORITY" (line 126). It's a hub-and-spoke diagram that a bulleted sentence would say better (`about/page.tsx:113`).
- `components/Graphics.tsx:42-61`: `PendingElevation` is a wireframe building made of 72 generated window rectangles (lines 49-53) on a 40px grid (`globals.css:465-479`). It renders as the **first project card on the homepage**, because Westin Nagpur has no photo (`ProjectCards.tsx:54`, `content/projects.ts:45-59`). The flagship project is shown as clip art.
- `components/Graphics.tsx:3-39`: three 72px line-glyph "icons" above each Advisory situation (`services/page.tsx:140`). This is the icon-tile-above-every-heading pattern (`[icon-tile-stack]`).
- `about/page.tsx:39-40, 50-52, 64-65, 159`: progress "meters" at 20%, 75% and 100% under each design stage. The percentages are invented, so these are fake progress bars.

**D. Kicker spam** (detectors: `[kicker-above-heading]`, `[hero-eyebrow-chip]`)
- `app/globals.css:78-90`: `.eyebrow` is 12px Jost at 0.24em tracking, uppercase, brass, with a 28px rule drawn by `::before` (line 89).
- 25 instances across 6 pages: 7 on Home, 5 on About, 5 on Services, 3 on Projects, 3 on Contact, and 2 on Team (one of them mapped over three tiers, so 4 rendered). Every H1 and H2 on the site has one. "Who we work with" (`page.tsx:52`) restates the H2 under it.
- The same tracked-caps treatment repeats on buttons (`:121-122`), nav (`:189-190`), tags (`:448-449`), fact labels (`:460`), filters (`:484`), form labels (`:662`), situation badges, report cadences, stage keys and pillars (`:626`, at 0.3em). Everything is set in quiet caps, so the caps no longer signal anything.

**E. Giant ghost numerals** (polish: `[numbered-section-labels]`)
- `app/globals.css:319-330`: `.page-hero::after { content: attr(data-index) }` draws an 8 to 18rem weight-200 numeral at 5% opacity. It's used on About "01" (`about/page.tsx:79`), Services "02" (`services/page.tsx:109`), Team "03" (`team/page.tsx:47`), Projects "04" (`projects/page.tsx:17`) and Contact "05" (`contact/page.tsx:15`). A website's pages are not a numbered sequence, so the numbers carry no meaning.
- The same device appears as "01" and "02" on the service panels (`page.tsx:117, 130`; `globals.css:416`, 64px), "01 · Advisory" (`services/page.tsx:118-119, 129, 157`), and the 3.4 to 4.8rem stage numerals (`globals.css:616`).

**F. Portrait gimmicks** (polish: `[image-hover-transform]`; interaction High)
- `app/globals.css:544-545`: `filter: grayscale(1)` that turns to colour on `.person:hover`. On phones there is no hover, so the founders stay gray permanently, including on the homepage's dark band (`page.tsx:186-198`).
- `app/globals.css:546-547`: a 3px brass bar wipes in under the portrait on hover.
- The real portraits share a warm taupe studio backdrop and good skin tones (see section 3). Grayscale throws away the one warm, human asset the site has.

**G. Scroll-reveal opacity trap** (craft floor: "content is visible by default")
- `app/layout.tsx:28` adds `.js` to `<html>` from an inline script **before** hydration. `app/globals.css:708` then sets `.js .reveal { opacity: 0; transform: translateY(18px) }`. Content only appears when the client `IntersectionObserver` in `components/Reveal.tsx:21-31` adds `.in`.
- If the JS bundle is slow, blocked or fails, or if a link-preview or screenshot bot captures the page, the audience strip, featured projects, every team card (`team/page.tsx:16`, the whole `PersonCard` is a `Reveal`), every Advisory situation and every decision stage render **blank**. The `Reveal` docstring at line 5 says "Content stays visible without JS", which is false once the inline script has run.
- Staggered delays (`page.tsx:67, 72, 161`; `about/page.tsx:156`; `services/page.tsx:139`) put the same entrance on every section, which the rubric names as a tell.

**H. Draft banner and amber review boxes on public pages**
- `app/layout.tsx:32-36`: a full-width amber `.draft-banner` (`globals.css:276-284`) above the header on every page.
- `components/ReviewNote.tsx` with `.review-note` (`globals.css:258-274`) draws dashed amber boxes inside project cards (`ProjectCards.tsx:68, 103`), each team card (`team/page.tsx:33`), the portfolio header (`projects/page.tsx:53-59`, three bullets) and twice on Contact (`contact/page.tsx:41-45, 61-66`). One of the Contact notes tells the public that "Delivery requires RESEND_API_KEY…".
- `content/site.ts:39`: `isDraft = NEXT_PUBLIC_DRAFT !== "false"`, so draft mode is **on by default**. Unless the Vercel production environment sets the variable to `false`, every visitor sees this. *Unverified: I could not read the Vercel env.* Given the X criticism, assume people saw it.
- The amber review colour sits next to the brass, so the notes look like part of the brand.

**I. AI prose tells** (detectors: `[aphoristic-cadence]`, `[em-dash-overuse]`, `[theater-slop-phrase]`)
- **Antithesis formula ("Not X. Y." and "We don't X. We Y."):**
  - `app/page.tsx:86` "We don't produce the design or build the hotel. We make sure the right things get decided."
  - `app/page.tsx:88` "Projects rarely underperform for lack of creativity. They fail when…"
  - `services/page.tsx:220` "Not just a PMC."
  - `about/page.tsx:146` "We govern decisions, not just drawings."
  - `about/page.tsx:84` "…not a traditional PMC."
  - `about/page.tsx:19` "an integrated path, not a sequence of hand-offs."
  - `about/page.tsx:107-109`: three "We don't…" cards in a row.
  - `page.tsx:182` and `team/page.tsx:52`: "hands-on, not delegated".
  - `about/page.tsx:15` "so approvals are driven rather than chased"; `about/page.tsx:31` "part of the plan rather than a reaction".
- **Aphoristic slogans:** "The right decisions, at the right time." (`page.tsx:27`), "Advisory to decide. Development management to deliver." (`page.tsx:113`), "Led by a founder. Every time." (`team/page.tsx:50`), "Two services. One question at their heart…" (`services/page.tsx:112`), "Five areas of knowledge, applied as one." (`about/page.tsx:123`), "Now in development." (`page.tsx:152`).
- **Em-dash density:** 47 em-dashes across page, component and content files (a few are in code comments). Home 11, Services 7, About 6, EnquiryForm 4, `content/projects.ts` 10, layout title 2. Two of them bracket a single aside: `page.tsx:31`, "— including the difficult ones —".
- **Puffery in bios:** "a rare dual vantage point", "a seasoned project and design manager" (`content/team.ts:26`).

**J. Box grids for everything** (tell: "a grid of cards with the same shape… content of unequal weight given equal boxes")
- The 1px-gap hairline grid (`gap: 1px; background: var(--line)`) is used nine times: `.service-pair` :404, `.project-grid` :496, `.phases` :564, `.situations` :586, `.reports` :603, `.stages` :612, `.pillars` :624, `.not-list` :628, `.contact-cards` :651.
- `.pillars` (:624-626) puts four single words ("Time", "Cost", "Quality", "Scope") into four 28px-padded centred boxes tracked at 0.3em. Four words get the visual weight of four features.

**K. Smaller tells**
- Coloured left borders on content blocks (`[border-accent-on-rounded]` family): `.person .cred` :554, `.situation .q` :591, `.form-status` :684.
- A "live" status dot with a glowing halo (`[pulsing-dot]` family): `.tag.live::before` :456.
- A stat row of three big numbers with small labels (`globals.css:519-527`, `page.tsx:205-216`). The figures come from the deck, so they are not invented, but the presentation is the template's.
- A pull quote with gold curly quotes attributed to "SOP" (`about/page.tsx:192-193`, `globals.css:637-648`): the company quoting itself.
- A frosted sticky header with `backdrop-filter: blur(14px)` (`globals.css:161-163`).
- `transition: all` on the filter buttons (`globals.css:490`).
- The footer puts `sop-mark.png` (graphite and gold, for light backgrounds) on `--ink` (`Footer.tsx:11`). The graphite bars disappear. `public/brand/sop-mark-white.png` exists and isn't used.
- The title template uses an em-dash: `"%s — SOP"` (`layout.tsx:15`).

### 1.4 Top 5 causes of the "AI slop" read (fix these first)

1. **Invented-data hero chart and clip-art placeholders.** `components/DecisionLine.tsx:88-107` (an unsourced "cost committed" curve, animated) and `components/Graphics.tsx:42-61`, where `PendingElevation` is the first project a visitor sees, via `ProjectCards.tsx:54`. Fake visuals stand where real ones should be.
2. **Faux-luxury black and gold kit with a glow orb and blueprint grid.** `app/globals.css:6-15, 97-98, 292-311`. A logo with white-ground colours was turned into a near-black theme the brand never asked for.
3. **Draft scaffolding shipped to the public.** `app/layout.tsx:32-36`, `components/ReviewNote.tsx`, `content/site.ts:39` (draft is the default). Amber dashed boxes and an internal setup note are visible to clients.
4. **Kicker and ghost-numeral system on every heading.** `app/globals.css:78-90` (25 eyebrows with a 28px dash) and `:319-330` (ghost numerals 01 to 05). Plus tracked caps on more than 12 other elements.
5. **Antithesis and em-dash prose.** `app/page.tsx:86-88, 113`, `about/page.tsx:84, 107-109, 146`, `services/page.tsx:112, 220`, `team/page.tsx:50-52`. "We don't X. We Y." delivered in slogan cadence.

Runner-up: `.js .reveal` (`globals.css:708`, `layout.tsx:28`), which can blank whole pages, and grayscale portraits (`globals.css:544-545`).

### 1.5 What to keep

- `content/*.ts` is a good, disciplined fact source: no invented areas, costs or dates, and explicit exclusion of prior-firm projects (`projects.ts:8-13`). Keep it as the single source of truth.
- `components/EnquiryForm.tsx`: inline validation, `aria-invalid` and `aria-describedby`, a honeypot, focus moved to status, and a double-submit guard. Keep the logic and rewrite the strings (section 2.6).
- Body type settings, focus-visible rings (`globals.css:133-136`), skip link, `aria-current` in nav, reduced-motion handling.
- The JW Marriott Dharamshala drawing treatment: `object-fit: contain` on a light matte (`globals.css:432-433`) is already right.

---

## 2. Copy deck (all 6 pages)

Rules applied: every fact below appears in `content/*.ts` or the current page source. Nothing is added: no areas, room counts, costs, dates, guarantees or bios. No em-dashes, no "Not X. Y." constructions, sentence-case headings, no kickers above headings. Ranges are written as "10 to 12". Open questions the client still has to answer are listed in 2.8; they belong on the internal `/review` page, never on public pages.

Measured length (crude word counts: JSX text and strings for the current site; on-page copy only for the deck, with labels and notes excluded):

| Page | Current | Deck | Change |
|---|---|---|---|
| Home | ~602 | ~416 | −31% |
| About | ~689 | ~567 | −18% |
| Services | ~703 | ~553 | −21% |

The ~40% target holds for the prose: ledes, intros and explanations were roughly halved, and Home no longer repeats the detail that About and Services carry. It does not hold page-wide for About and Services. Most of what remains there is verified fact lists: 14 decision-stage items, 16 workstream and construction items, and the report contents. Cutting those to reach 40% would mean deleting facts, which the brief rules out. If the page still feels long in the build, the remedy is layout (two-column lists, collapsed workstream detail), not deletion. Team, Projects and Contact are mostly fact data; there the savings come from removing bio puffery and moving the instruction blocks and review notes off the pages.

### 2.0 Global

- **Site name:** Strategic Oversight Partners (SOP)
- **Descriptor (header and footer):** Development Management Consultants for Hospitality Projects
- **Nav:** About · Services · Team · Projects · Contact Us
- **Title template:** `%s | SOP`. Default: `Strategic Oversight Partners (SOP) | Hospitality development management`
- **Default meta description:** SOP is a hospitality development manager and advisor. We guide hotel owners and landowners through the decisions that set a project's cost, time and delivery.
- **Footer:** the mark, "Strategic Oversight Partners", the descriptor, nav, then "Speak to a founder" with both founders' email and phone. Base line: "© 2026 Strategic Oversight Partners". Drop the repeated "Hospitality advisory & development management" line.

### 2.1 Home

Home summarises and links. The detail for each fact lives once, on About or Services, so the homepage doesn't repeat it.

**Hero**
- H1 (recommended): **We help hotel owners make the decisions that set cost, programme and quality.**
- H1 (alternate, if "the right decisions, at the right time" is SOP's established line from the deck): **The right decisions at the right time.**
- Lede: Those decisions are largely taken before construction starts. SOP guides owners and landowners through them, from the first brief to handover.
- Primary button: **Discuss your project** → /contact
- Secondary text link: See our services → /services
- Visual: the JW Marriott Dharamshala section drawing (see 3.2). Caption: *JW Marriott Dharamshala, in design. SOP is Development Manager.*

**Who we work with**
- H2: Who we work with
- Intro: A hotel involves 10 to 12 specialist consultants, strict brand standards and significant capital. Owners rarely have one authority aligning it all with their commercial goals. SOP is that authority.
- **Landowners considering a hotel.** What the site could hold, what it is likely to cost and how long it is likely to take, before you commit.
- **First-time hotel owners.** A clear sequence of decisions, experienced advice at each one, and governance across every consultant and contractor.
- **Owners of partly built or operating hotels.** What it takes to finish a stalled project, or to reposition, rebrand or prepare a hotel for an operator.

**Expertise**
- H2: Five areas of hospitality expertise
- Intro: Hotel projects usually go wrong in the gaps: consultants who don't coordinate, brand standards read too late, designs that outrun the budget or can't be built.
- Inline list: Hospitality requirements · Development · Construction · Cost · Programme and sequencing
- Link: How we work → /about

**Services**
- H2: Two services
- **Advisory.** Feasibility studies for undeveloped land, partly built projects and existing hotels, so you know what a development or change involves before you commit. Link: Advisory → /services#advisory
- **Development Management.** Project management combined with hospitality-specific decision-making: led by SOP through pre-construction, audited through construction. Link: Development Management → /services#development-management

**Current projects**
- H2: Current projects
- Lede: SOP is Development Manager on Westin Nagpur, under construction, and on JW Marriott Dharamshala, in design.
- Link: All 16 projects → /projects *(derive the count from `projects.length`)*

**Founders**
- H2: Every engagement is led by a founder
- Body: Anisha or Manish Sachdeva is Project Director on every SOP engagement, supported by senior specialists in MEP engineering, cost and procurement, and design management.
- Experience, set as one sentence and not a big-number row: The founders' experience covers 20+ years in hospitality combined, ₹1,600 Cr+ in total project mandates, and 25+ projects across new builds, renovations and conversions for international and domestic brands.
- Credentials, as a small inline list: PMP® Project Management Professional · PMOCP PMO Certified Practitioner · FIDIC contracts trained
- Link: Meet the team → /team

**Closing**
- H2: Have land, a half-built hotel or an asset to reposition? Tell us where it stands.
- Button: **Discuss your project** → /contact

### 2.2 About

- Meta description: SOP is a development manager for hospitality projects, working between owners, operators, designers, cost consultants and contractors.
- H1: **A development manager for hospitality projects**
- Lede: Strategic Oversight Partners combines structured project management and delivery oversight with hospitality knowledge of design, cost, procurement, timelines and execution strategy. The role is broader than a traditional PMC.

**Where SOP sits**
- H2: Where SOP sits
- Body: SOP works between owners, operators, designers, cost consultants, contractors and specialist consultants. We interpret the owner's intent, challenge assumptions and turn the vision into clear design parameters. Then we govern how each consultant works to them, keeping design intent, constructability and cost aligned before the design is frozen.
- Small heading: What stays with others
- Body: Design stays with your architects and designers; SOP governs it. Means, methods and site safety stay with the contractor. SOP does not certify bills. It keeps cost aligned with the approved budget.
- *(Replace the Orbit diagram with nothing, or with the six parties set as a plain typographic list.)*

**Expertise**
- H2: Five areas of expertise
- Lede: A room layout changes shafts, shafts change structure, and structure changes cost and programme. We catch those knock-on effects before they cause rework.
1. **Hospitality requirements.** A hotel answers to its owner, its operator and its brand. We read their standards early and build every operator approval into the programme, from architecture and interior concepts to back-of-house equipment sign-offs.
2. **Project development.** Brief development, consultant appointments, a coordination framework and structured design reviews, keeping design in line with business objectives, operator requirements and budget.
3. **Construction.** A local on-ground team gives the owner site control. SOP reviews programme, sequence, resourcing, logistics, shop drawings and prototypes, and flags delays, non-compliances and risks early.
4. **Cost.** A budgetary cost plan, schematic validation, BOQs, a pre-tender estimate, value engineering where needed, and overrun monitoring after award. Each design decision is tested against the approved CAPEX and the asset's lifecycle value.
5. **Project management, programme planning and sequencing.** One master schedule for design, procurement and construction. Long-lead procurement is worked back from the construction programme, the critical path is tracked, and risks are identified early.

**Decision stages**
- H2: Decisions to lock at each design stage
- Lede: Cross-discipline decisions left open get remade later, causing rework, cost overrun and delay. SOP identifies, sequences and closes them stage by stage with every specialist consultant.
- **Concept stage: 10 key decisions**
  - Massing and block location on site
  - Area statement compared with FSI / FCS
  - Vehicular and guest circulation concept
  - Design direction: look and feel approval
- **Schematic stage: 40+ key decisions**
  - Back-of-house clear heights and circulation
  - Plant room sizing and MEP circulation
  - Traffic analysis and lift matrix
  - Room matrix and guest toilet layout
  - Structural framing and grid
- **Design development: 50+ key decisions**
  - Masonry plans and fire ratings of doors and walls
  - Shaft sizes, MEP cut-outs, TOS / FFL
  - Wall sections, lintel and sill levels
  - Foundation size and retaining wall cut-outs
  - Waterproofing and expansion joint details
- Note: Coordinated across architecture, structure, MEP, interior design, landscape, façade, and fire and life safety. Each decision is logged, owned and tracked to closure in a live decision register.
- *(Drop the 20 / 75 / 100% meters. The numbers 10, 40+ and 50+ carry the point on their own.)*

**What we manage**
- H2: What we manage on every project
- Body: Time, cost, quality and scope, managed risk-first. Delays and bottlenecks are found early, mitigation is built into the programme, and owners get regular reports on design, cost, schedule, risk and key decisions.
- Optional closing line, set as body text with no quote marks or attribution: Once vision, design, cost and planning are aligned, execution becomes predictable.
- Links: How clients engage SOP → /services · Meet the team → /team

### 2.3 Services

- Meta description: Advisory, to understand what a hotel development or change would involve. Development Management, to guide the development as a whole.
- H1: **Advisory and Development Management**
- Lede: Advisory shows what a development or change would involve before you commit. Development Management guides the whole development once you do.
- Jump links (no numbering): Advisory · Development Management

**Advisory** (`#advisory`)
- H2: Advisory
- Lede: Feasibility studies covering early-stage design and cost. Especially useful when a brand conversion is being considered.
- **Undeveloped land.** *What could this site become?* Potential hotel scale · likely development cost · likely timeline.
- **Partly built project.** *What would it take to finish?* What completion requires · its design and cost implications.
- **Existing hotel.** *What would a change of brand, category or operator require?* Repositioning or rebranding · a change of category · preparing for a hotel operator.

**Development Management** (`#development-management`)
- H2: Development Management
- Lede: Broader than construction project management. It combines project management with hospitality-specific decisions on construction, cost, programme and sequencing.

*Pre-construction*
- H3: Pre-construction: SOP leads and owns
- Body: Key design, cost and procurement decisions are made here, before any works contract is signed. SOP's in-house team runs four workstreams.
  - **Design management:** brief and consultant appointment, coordination framework, design reviews and approvals, operator and brand technical interface.
  - **Cost management:** stage by stage with design. Budgetary cost plan, schematic validation, BOQs and pre-tender estimate, value engineering where required.
  - **Tender management:** strategy and packaging, documents and BOQs, technical evaluation and bid alignment, contractor recommendation and award support.
  - **Programme management:** the master schedule for design, procurement and construction, long-lead procurement worked back from the construction programme, critical path and early risk identification.

*Construction*
- H3: Construction: SOP audits, guides and governs
- Body: A local on-ground team gives the owner direct site control. SOP acts as the owner's technical auditor, with fortnightly reviews.
  - **Programme and sequencing:** construction programme and sequence, with work carried out by Line of Balance.
  - **Resourcing and logistics:** manpower deployment and site logistics, reviewed against the programme.
  - **Shop drawings and prototypes:** approval status, prototypes signed off with designers, and intervention on production and installation quality where needed.
  - **Risk and compliance:** early warning on delays, non-compliances and risks, within a structured approach to construction.
- Note: Day-to-day execution, means, methods and site safety remain with the appointed contractor.

*Across both phases*
- **Cost:** stage-wise control to tender award, then overrun monitoring.
- **Programme:** one master schedule, owned in pre-construction and audited in construction.

**Development management and the PMC role**
- H2: Development management and the PMC role
- Lede: A PMC coordinates and supervises. SOP adds operator standards, engineering systems, procurement strategy and cost alignment in one accountable role.
- Table, "What the owner gets":
  - Timelines: decisions at the right stage, less rework
  - Cost: stronger control, less scope creep
  - Stakeholders: governed coordination across every party
  - Process: structured and quality-driven, from concept to handover

**Reporting**
- H2: Reporting, in SOP's own formats
  - **Design report, fortnightly.** Agendas, RFIs, change requests and sign-offs, open technical issues and document status, by discipline.
  - **Monthly report.** Executive summary, design, statutory approvals, tenders, procurement, schedule, cost dashboard, construction milestones, risk register, key decisions, site photographs.
  - **Master project schedule, continuous.** Gantt-level tracking from design to fit-out, with resourcing.
  - **Decision register, every coordination meeting.** Key decisions logged, owned and tracked to closure.
- Button: **Discuss your project** → /contact · Text link: See our projects → /projects

### 2.4 Team

- Meta description: SOP engagements are led by the founders, with senior specialists in MEP engineering, cost and procurement, and design management.
- H1: **Team**
- Lede: Anisha or Manish Sachdeva leads every SOP engagement as Project Director. Senior specialists oversee MEP engineering, and cost and procurement, on every project.

Order is fixed: **Manish, Anisha, Somnath, Rajinder, Devendra.** Plain group labels: "Founders", "Senior advisors", "Design management".

**Manish Sachdeva**
Co-Founder · Hospitality Design and Cost Strategy
29+ years across design strategy, pre-construction and asset advisory.
Manish has been both a hospitality asset owner and a project and design manager. He directed the full renovation and repositioning of a 5-acre urban resort, from concept to a profitable operational launch, and led the repositioning, rebranding and financial turnaround of a loss-making property. His career includes Archetype Group and Vatika Group.

**Anisha Sachdeva**
Co-Founder · Design Management and Project Strategy
PMP-certified · FIDIC trained · 25+ years' experience, 17 of them in hospitality development.
Anisha specialises in process formulation, design governance, cost control and procurement strategy. She is Independent Strategic Advisor to DS Group across its hospitality portfolio, managing design and cost, and established SOP as an approved Technical Services Partner for Hilton Garden Inn projects. She previously led the Ascentis-360 vertical as Business Head, across multiple projects and advisories worth ₹1,500 Cr.

**Somnath Chakravarty**
Senior Advisor · MEP Engineering
40+ years in electro-mechanical engineering for high-end hospitality projects.
Somnath spent 28 years with Indian Hotels Company Ltd (Taj) as General Manager, Technical, then 10 years heading the Technical Department at Ascentis, a construction consultancy. He specialises in MEP systems from design through commissioning, and in project lifecycle management from schematics to handover. At SOP he oversees MEP coordination and technical compliance on every project.

**Rajinder Malhotra**
Senior Advisor · Cost and Procurement
38+ years in cost planning, tendering, procurement and financial closure.
Rajinder has expertise in FIDIC and GCC contracts across hotels, residential, commercial and large-format projects. He delivered the CWG Village (₹1,100 Cr, 29 towers, 1,148 apartments) at 95% financial closure. His experience includes JW Marriott, Hyatt Place Gurgaon, Novotel Kolkata, Westin Rishikesh and Regenta Hyderabad. At SOP he oversees cost planning, procurement and QS on every project.

**Devendra**
Head of Design Management
Devendra heads Design Management at SOP.

> **Note on Devendra (internal, never shown on the page):** surname, confirmed title, biography and photograph have not been supplied. Show him as a text-only entry under "Design management": name, role, one line, with no portrait tile, no initials monogram and no "photo to follow" label. When the details arrive, promote the entry to the same card layout as the other four. Do not invent a surname or expand the bio.

- Closing: Speak directly with a founder. Button: **Contact SOP** → /contact

### 2.5 Projects

- Meta description: SOP's hospitality engagements, including Westin Nagpur and JW Marriott Dharamshala.
- H1: **Projects**
- Lede: New builds, expansions, renovations and conversions, where SOP is Development Manager or leads design management and cost control.

**Current priority projects**

| Project | Status | SOP role | Copy |
|---|---|---|---|
| **Westin Nagpur**, Nagpur | Under construction | Development Manager, full development management | SOP is Development Manager for Westin Nagpur, guiding the development as a whole through construction. |
| **JW Marriott Dharamshala**, Dharamshala | Design ongoing | Development Management | A hillside hotel in design. The site section shows the building stepping down the slope from the drop-off level. Owner: Confidential. Architect: VIA Design, New Delhi. Interiors: to be appointed. |

**All engagements** (14)
- H2: All engagements
- Lede: Including SOP's role as consultant to DS Group across its hospitality portfolio.
- DS Group scope string: *Design management and cost control; tender and procurement support; design supervision during construction.*

| # | Project | Location | Status | SOP role | Owner | Architect | Interiors |
|---|---|---|---|---|---|---|---|
| 1 | Radisson Blu | Kolkata | Construction ongoing | DS Group scope | DS Group, Noida | AEON, New Delhi | Reza Kabul Architects |
| 2 | Radisson Blu (expansion) | Guwahati | Expansion ongoing | DS Group scope | DS Group, Noida | RK Associates, New Delhi | Reza Kabul Architects |
| 3 | Radisson Individuals | Nainital | Renovation ongoing | DS Group scope | DS Group, Noida | Tekton Architects, New Delhi | Tekton Architects, New Delhi |
| 4 | Radisson Individuals, rooms | Jim Corbett | Renovation ongoing | DS Group scope | DS Group, Noida | Tekton Architects, New Delhi | Tekton Architects, New Delhi |
| 5 | Radisson Individuals, spa | Jim Corbett | Renovation ongoing | DS Group scope | DS Group, Noida | Tekton Architects, New Delhi | Tekton Architects, New Delhi |
| 6 | Radisson Individuals, restaurant | Jim Corbett | Renovation ongoing | DS Group scope | DS Group, Noida | Tekton Architects, New Delhi | Tekton Architects, New Delhi |
| 7 | Retail-cum-hotel complex | Nagrota | Design ongoing | Development Management | Confidential | DYAR Architects, Dharamshala | DYAR Architects, Dharamshala |
| 8 | Taj Gateway | Mohali | Design ongoing | Design management and cost control | DB Precision, Chandigarh | Habitat Architects, Ludhiana | House of Elm, Mumbai |
| 9 | 10 Boulevard | Gurgaon | Construction ongoing | Development Management | Moppers & Tiara, Gurgaon | City Scape, New Delhi | Nexus Architects (façade and interiors) |
| 10 | Downtown Resort | Dharuhera | Completed | Development Management | K. R. Motels, Gurgaon | Nexus Architects, New Delhi | Nexus Architects, New Delhi |
| 11 | Open-Tap Bars | Gurgaon | Completed | Development Management | Open Tap Group, Gurgaon | Nexus Architects, New Delhi | Nexus Architects, New Delhi |
| 12 | Marriott | Bangalore | Renovation design ongoing | Design management and cost control; design supervision during construction for ADD | Chalet Hotels, Mumbai | n/a | KWIC |
| 13 | Westin | Hyderabad | Renovation design ongoing | Design management and cost control; design supervision during construction for ADD | Chalet Hotels, Mumbai | n/a | P-49, Bangkok |
| 14 | Hyatt Centric | Kathmandu | Completed | Development Management | City Hotel, Kathmandu | ASA, New Delhi | MMAC, Dubai |

("Guwahati (expansion)" restates the existing "Expansion ongoing" status. "n/a" means no architect was supplied; leave the field out, and don't print "n/a".)

- Footnote: Projects handled by SOP's principals in earlier roles at other firms are not listed.
- Text link: Discuss your project → /contact
- Filters: keep them, but label them in sentence case ("All", "Development management", "Design management and cost control", "Ongoing", "Completed"), with counts in tabular numerals.

### 2.6 Contact Us

- Meta description: Speak to SOP's founders about your hotel site, project or existing asset.
- H1: **Contact us**
- Lede: Tell us about the land you're considering, the project under way or the hotel you want to reposition. A founder will reply.
- No office address anywhere on the site.

**Speak to a founder** (every value clickable)
- **Manish Sachdeva**, Co-Founder · [manish@sopconsulting.in](mailto:manish@sopconsulting.in) · [+91 98112 71823](tel:+919811271823)
- **Anisha Sachdeva**, Co-Founder · [anisha@sopconsulting.in](mailto:anisha@sopconsulting.in) · [+91 98101 00243](tel:+919810100243)

**Enquiry form**
- H2: Send an enquiry
- Fields, all required, keeping the existing order and validation in `lib/enquiry`:
  - **Name** (`type=text`, `autocomplete=name`)
  - **Phone** (`type=tel`, `autocomplete=tel`)
  - **Email** (`type=email`, `autocomplete=email`)
  - **Your project or enquiry** (textarea)
- Helper text above the textarea, replacing the "Useful to include" list: *Useful to mention: where the site or hotel is, its stage (land, design, partly built or operating), any brand or operator in discussion, and the decision you're facing.*
- Placeholder: The site or hotel, where it is, and the question you're facing.
- Button: **Send enquiry** · while sending: **Sending…**
- Note under the button: All fields are required. We use your details only to reply to your enquiry.
- Success (no exclamation mark): **Your enquiry has been sent.** A member of the SOP team will be in touch. [Send another enquiry]
- Error, not configured: Online enquiries aren't connected yet, so your message was not sent. Please email or call us directly. *(then the two founder emails)*
- Error, generic: Your message could not be sent. Please try again, or email or call us directly.
- Error, network: We couldn't reach the server. Check your connection and try again, or email us directly.

### 2.7 Words and constructions to keep out

- Formulas: "Not X. Y.", "We don't X. We Y.", "X, not just Y", "rather than", "hands-on, not delegated", "Every time.", "One question at their heart".
- Words: elevate, seamless, unlock, empower, streamline, holistic, bespoke, world-class, rare, seasoned, end-to-end, journey, partner of choice.
- Punctuation: em-dashes, both in copy and in the `%s — SOP` title template; exclamation marks in system messages.
- Devices: section numbers (01, 02), self-attributed pull quotes, and kicker labels that restate the heading under them.

### 2.8 Open facts (internal `/review` page only, never on public pages)

1. Devendra: surname, confirmed title, biography, photograph.
2. Founders' phone pairing: the deck lists the numbers in email order, so the pairing is assumed. Confirm.
3. Somnath and Rajinder: "Senior Advisor" (deck) or "senior associate" (brief).
4. "ADD" in the Marriott Bangalore and Westin Hyderabad scopes: meaning, for public use.
5. Downtown Resort, Open-Tap Bars, Hyatt Centric: confirm these were SOP engagements and not principals' prior roles. If unconfirmed, remove them.
6. Owners, architects and interior designers: permission to name them.
7. Image rights for every project image, especially brand marketing photos (Westin Hyderabad, Marriott Bangalore) and possibly AI-generated images (10 Boulevard, Nagrota; see 3.1).
8. Project areas with units: none supplied. Show none until they are.
9. Figures to reconcile: homepage "20+ years combined hospitality experience" against individual bios (Manish 29+, Anisha 25+ with 17 in hospitality); "₹1,600 Cr+ total project mandates" (founders) against "₹1,500 Cr" (Anisha at Ascentis-360). The copy above keeps each figure exactly as sourced and does not merge them.
10. Production env: confirm `NEXT_PUBLIC_DRAFT=false` on Vercel production.

---

## 3. Asset suitability and art direction

### 3.1 Project images (15 files, all 1800px wide)

| File | Size, ratio | What it is | Quality | Best use |
|---|---|---|---|---|
| `jw-marriott-dharamshala.jpg` | 1800×937, 1.92:1 | VIA Design site section with level markers 1420 to 1465 | Crisp linework, light ground | **Hero visual / featured.** Always `contain` (3.2). |
| `jim-corbett-restaurant.jpg` | 1800×1446, 1.24:1 | Restaurant render: timber roof, brick-inlay floor, glazing to lawn | Strong, bright, natural palette | **Full-bleed band or large feature.** The best-composed image in the set. |
| `jim-corbett-spa.jpg` | 1800×1383, 1.30:1 | Dusk render of spa entrance: timber fins, lit steps | Strong, moody, dark | Full-bleed band, light text over the dark left half. Large card. |
| `downtown-resort-dharuhera.jpg` | 1800×1200, 3:2 | **Photograph**, symmetrical guest room, parquet | Good, slightly soft (upscaled) | Large card or half-width feature. A completed project, so it's real proof once confirmed (2.8 #5). |
| `westin-hyderabad.jpg` | 1800×1010, 1.78:1 | **Photograph**, lobby with black stone and timber lanterns | High quality, dark | Large card. Avoid using it as the site hero: SOP's role is renovation design, and a brand marketing shot in the hero would suggest SOP built it. Rights to confirm. |
| `open-tap-bars-gurgaon.jpg` | 1800×1200, 3:2 | **Photograph**, bar interior, copper lights | Good, warm, slightly soft | Card. |
| `marriott-bangalore.jpg` | 1800×1200, 3:2 | **Photograph**, buffet with chefs, yellow cove light | Saturated yellow; looks like brand marketing | Card only. Rights to confirm. |
| `radisson-blu-kolkata.jpg` | 1800×1176, 1.53:1 | Exterior render with Radisson Blu signage | Decent; purple signage and flowers fight a warm palette | Card. |
| `jim-corbett-rooms.jpg` | 1800×1394, 1.29:1 | Guest room render, pitched ceiling | Good; thin light edge on the left and top | Card. Crop about 1% from the left and top edges. |
| `radisson-individuals-nainital.jpg` | 1800×1191, 1.51:1 | Spa reception render, warm onyx wall | Good, warm | Card. |
| `hyatt-centric-kathmandu.jpg` | 1800×1022, 1.76:1 | Guest room render with mural | Dated; **TV screen rendered blank white** | Card, small. |
| `radisson-blu-guwahati.jpg` | 1800×900, 2:1 | Aerial exterior render | Dated, low detail, vignetted | Card only. A centred 4:3 crop keeps the tower. |
| `taj-gateway-mohali.jpg` | 1800×1028, 1.75:1 | Tower exterior render on flat blue sky | Dated, flat | Card only, small. |
| `10-boulevard-gurgaon.jpg` | 1800×1170, 1.54:1 | Exterior render, planted terraces | **Gemini ✦ watermark in the bottom-right corner, so it is AI-generated.** | Ask SOP for the architect's render. If it has to stay, crop at least 8% off the bottom-right and keep it card-sized. On a site already called "AI slop", an AI watermark is a gift to critics. |
| `nagrota-retail-hotel.jpg` | 1800×1094, 1.65:1 | Retail street "render" with walking figures | **Looks AI-generated**: garbled shop signage, soft figures | Card, small. Confirm where it came from. Prefer a drawing from DYAR Architects. |

Treatment rules:
- **Full colour everywhere.** Remove `filter: saturate(0.88)` (`globals.css:501`) and the hover zoom (`:431, :434, :502`). The images are the content and shouldn't need movement to earn attention.
- **Cards:** 4:3 or 3:2 `cover`, `object-position: center`, no hover transform. Caption under the image: name, city, status.
- **One full-bleed moment per page at most.** Home: none; the Dharamshala drawing does the work. Projects: Jim Corbett restaurant as a wide band between the priority pair and the portfolio. Services: optionally Jim Corbett spa beside the Construction phase.
- Don't overlay gradients, gold tints or text on renders that carry brand signage (Kolkata, Nainital).
- Mark renders as renders. Each image already has `kind` in `content/projects.ts`; a quiet "Rendering" or "Photograph" caption keeps the portfolio honest.

### 3.2 JW Marriott Dharamshala drawing

- `object-fit: contain`, **never `cover`**. The level markers on the right edge (1465 down to 1420, with target symbols) and the "VIA DESIGN / Dharamshala Hotel" label at bottom left are the drawing's credibility, and a cover crop cuts them.
- Set it on a flat light matte close to the drawing's own ground: an off-white like `#f4f2ed` with no grid, gradient or border glow. Padding about 3 to 4% (the current `globals.css:433` uses 4%, which is fine).
- Use a container ratio close to the native 1.92:1. A 16:9 box with matte above and below also works. On mobile, let it scale to full width and don't crop.
- The bottom of the file has a faint gray strip about 8px tall. Trim it in the asset, not in CSS.
- Never place it on the dark ink background. The section linework and tan ground go muddy there.
- Credit line: *Section drawing: VIA Design, New Delhi.*

### 3.3 Team portraits

| File | Size | Backdrop | Notes |
|---|---|---|---|
| `manish-sachdeva.jpg` | 696×736 | cool taupe-gray | Hair close to the top edge, so don't crop from the top. |
| `anisha-sachdeva.jpg` | 662×746 | cool taupe | Softest file, with visible JPEG artefacts. Show at 300px or smaller (600px at 2x). Ask for a higher-resolution original. |
| `somnath-chakravarty.jpg` | 702×730 | cool taupe | Clean. |
| `rajinder-malhotra.jpg` | 696×738 | **warmer peach/sand** | Visibly warmer than the other three. Match it in the asset (a small white-balance shift toward the shared taupe), not with a CSS filter. |

- All four were shot against a warm studio taupe and look best **in full colour**. Remove `grayscale(1)` and the hover reveal (`globals.css:544-547`).
- Frame at 4:5 with `object-position: 50% 15%` so heads keep headroom. Use one size for all four (about 260 to 300px wide on desktop) so no portrait is promoted.
- Set the portrait container's background to the shared taupe (sample it from Somnath's file, roughly `#b9b0a5`). Edges then disappear on load, and the gray `#c9c2b5` placeholder (`globals.css:541`) stops flashing.
- Place portraits on a light page background. The taupe goes muddy on `#111316`. If the homepage keeps a founders strip, put it on paper or ivory.

### 3.4 Missing assets

**Westin Nagpur (no image yet)**
- Remove `PendingElevation` entirely (`components/Graphics.tsx:42-61`, `.pending-visual` at `globals.css:465-479`), and remove its use in `ProjectCards.tsx:54, 82`.
- Make the card text-led: the same card dimensions as Dharamshala, a flat paper or ivory panel, the project name set large ("Westin Nagpur"), then "Nagpur · Under construction · Development Manager", then the one-line description. Do not add a "photograph to follow" label, a grid, a sketch or a monogram. A clean type panel reads as a deliberate choice.
- Alternative: lead the priority pair with the Dharamshala drawing at full width and put Westin Nagpur under it as a text row. That avoids an empty image slot.
- When a site photograph arrives, give it the same `cover` 3:2 frame as the other photographs.

**Devendra (no portrait, no surname)**
- Don't use an initials tile (`team/page.tsx:21-23`, `globals.css:548-552`). An 88px "D" in a beige gradient reads as a broken image.
- List him as a text entry under "Design management": name, role, one line. Four portraits sit above, so the text entry reads as a smaller listing, not an omission.

**Internal review notes**
- No amber box, dashed border or "For review" label on any public route. Move every `ReviewNote` item and the draft banner to the internal `/review` page (it already 404s when `isDraft` is false, `review/page.tsx:51`), and set `NEXT_PUBLIC_DRAFT=false` in production.
- If a reviewer preview build needs inline flags, show them only behind the login and in a neutral style that cannot be mistaken for brand colour, never in the brass/amber family.

### 3.5 Brand marks

- `sop-logo.png` (310×250, alpha) is a light-ground lockup: graphite bars, sand bars and saturated yellow bars, with "S·O·P" in a serif. Use it on paper or white only. At the current 54px header height it is legible but soft on high-DPI screens. Ask for an SVG.
- `sop-mark.png` (250×180, alpha) is the same mark without the wordmark, for light grounds.
- `sop-mark-white.png` exists for dark grounds and is unused. The footer (`Footer.tsx:11`) puts the dark mark on `--ink`, where the graphite bars vanish. Swap it in, or move the footer to a light ground.
- Take colour from the mark, at its own weights: graphite for text, sand for rules and fills, and the yellow used sparingly, for example on the primary button only. The yellow is the logo's colour, so it shouldn't double as a glow, a selection highlight, a quote mark or a status dot.
