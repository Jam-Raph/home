# Current progress — jr-home

**Last updated:** 30 December 2026
**Branch:** `main`. PR #6 (the repositioning) was merged on GitHub; the two follow-up commits
(`fd1c225`, `b3680e3`) were merged to `main` directly as `123a9e9` on 6 Aug at the founders'
instruction. Commit 6 (Cambridge organiser link) was likewise pushed straight to `main` on 9 Aug at
the founders' instruction. Commit 7 (SMU LIT Hackathon 2026 award) was built on 11 Sep but sat
uncommitted until 16 Sep, when it was pushed straight to `main` at the founders' instruction.
Commit 8 (Business Insider feature) was pushed straight to `main` on 18 Dec, likewise.
**State:** everything through Commit 8 is committed and on `main`. Commit 9 (the "Featured on" section)
is on branch `worktree-featured-on-section` as a draft PR, awaiting the founders' review.

---

## Where the project is

The site has been moved off the old Pillar/AI-Integration pitch and onto the three productised paths:
**Workshop → Advisory → Build**. The structural work, the copy pass (Advisory/Build definition,
security page rewrite, em-dash removal), the Jamison credential correction and the Cambridge Hack the
Law 2026 award are all committed and merged to `main`.

Read `architecture.md` for how the site is put together and `pricing.md` for what the copy is allowed
to claim.

---

## Timeline

### Commit 1 — `03a6913` reposition landing page (5 Aug)

- Pillar removed entirely: `/form-filler`, `public/demos/`, `pillar-home.png`, `supreme-court.png`,
  `two-box.tsx`, and a stray `Pillar.md`. All eight Pillar FAQs replaced with workshop ones.
- EY removed from the client logo row and llms.txt.
- New sections: `#architects` (the moat) and `#in-practice` (one letter of engagement, end to end).
- `SoftwareApplication` JSON-LD node became a `Service` node. Fixed the Organization `logo`, which
  pointed at `logos/pillar-logo.png` — a file that has never existed.
- Sorcha Boyce's quote removed (it read as product feedback on Pillar); Liediana off the team grid.

### Commit 2 — `776c967` split Advisory and Build, rework the moat (6 Aug)

- Advisory consult corrected from 45 minutes to **1 hour**, everywhere it appeared.
- `#advisory-build` split into `#advisory` and `#build`, each with its own header, four points, and
  CTA. Anchors updated in navbar, footer, offerings cards, scroll spy and `SectionTracker`.
- Moat reframed to **Claude Certified Architects (CCA-F) and lawyers on one team**, adding the SMU
  Legal Innovation & Tech 2025 win and 2024 runner-up.
- **Every Claude Partner Network claim removed** — two on the page, one in JSON-LD, six in llms.txt.
- Hero subline reverted to "Seamless AI integration for law firms and professional services".
- Oon & Bazul removed from the logo row and the llms.txt client list.
- Security & Privacy **section** removed from the home page (the `/security` page stayed).
- CTA banner given `mt-24` so it no longer butts against the FAQ.

### Commit 3 — `5cd3e2b` copy pass: define Advisory and Build, reframe /security, drop em dashes (6 Aug)

1. **"put it on an invoice" trimmed** from the AI-fluency line, page and llms.txt.
2. **`/security` reframed for custom software.** Now: SOC 2 compliant infrastructure and industry best
   practices, deployment agreed at scoping. Four blocks — deployment and ownership, authentication and
   access, data handling, audit and human sign-off. **Deliberately deleted** (unverifiable for bespoke
   builds): penetration testing, vulnerability assessments, automated backups and point-in-time
   recovery, 24/7 monitoring, incident-response SLAs, per-tenant isolation, Supabase bucket and RLS
   specifics. Kept, because confirmed true: SSO/RBAC/MFA and audit logging with human sign-off.
3. **Moat point 4** became "We have built and deployed real solutions" (bespoke AI software created
   *and maintained* in production), replacing "We build on the real tools".
4. **Advisory** now reads as one process everywhere: free 1-hour consult to learn the firm → interviews
   with the people who actually run the workflow → where AI applies → product requirements sheet.
   Delivery is the firm's existing Claude plan, via skills and orientation, on a milestone model.
5. **Build** starts where Cowork and Claude Code stop: same discovery, other models, a backend, custom
   MCP servers; milestone model, maintained afterwards.
6. **All 131 em dashes removed** from site source, rewritten to colons, commas, full stops or
   parentheses per sentence. Eyebrow separators became `&middot;`. En dashes in the llms.txt price
   ranges were left alone.

### Commit 4 — `33244c1` add the kt documentation skill (6 Aug)

- The five KT docs (`architecture`, `current_progress`, `todo`, `pricing`, `marketing`) moved into
  `.claude/skills/kt/`, invocable as `/kt`.

### Commit 5 — `fd1c225` Jamison credential correction + Cambridge award (6 Aug)

- **Jamison is not a lawyer** (still studying law at SMU), so every claim that said or implied
  otherwise was corrected to "law background". The `#architects` heading went from "and lawyers" to
  "with a law background"; "we come from legal practice" became "we come from a law background" in
  the moat subline and the law-firm FAQ (page, JSON-LD and llms.txt, kept byte-identical); the
  llms.txt team entry now says "currently studying at SMU Law".
- Left alone because they claim nothing about the team's credentials: "not a lawyer briefing a
  vendor", "SMU Law and ex-GovTech engineering on one team", "Law and engineering on one team".
- Rule added to `pricing.md` §3 (may claim "law background"; never "lawyer(s)" or "legal practice"),
  and `marketing.md` §2 leg two updated to match.
- Verified: `npm run build` clean; FAQ ↔ JSON-LD parity holds; greps clean for `lawyers` and
  `legal practice` in site source.

Also in `fd1c225`, the Cambridge award:

- **Clifford Chance track win added to the awards grid** (`team-banner.tsx`), third card, after the
  SMU LIT 2025 win: title "Cambridge Hack the Law 2026 (Clifford Chance track)", place "Winner",
  LinkedIn post linked. **No prize money**, so `prize: ""` (the card's prize span renders empty).
- Photo: founders' original (3072×4608 portrait, 8.3 MB) cropped to a 4:3 window over the faces
  (offset 300px from the top) and resampled to 2000×1500 at ~587 KB as
  `public/awards/cambridge-hack-the-law-2026.jpg`. A straight centre `object-cover` crop would have
  cut the standing teammates' heads off; the pre-crop is deliberate.
- llms.txt credentials line sharpened from "Clifford Chance Challenge, Cambridge: hackathon winner"
  to the full event name, track, and "No cash prize" so an agent cannot invent a figure.
- The "won as the same team" moat sentence was **not** extended to Cambridge (see `pricing.md` §3).
- Backlog: the Clifford Chance todo item closed; the stale "commit the copy pass" item rewritten to
  cover the actual working tree.

---

## Commit 6 — Cambridge organiser link, visible award links, JSON-LD awards (9 Aug)

Founders supplied the official organiser page, <https://hackthelaw-cambridge.com/hackathon-2026/>,
and asked for it on the site and **visible**. Fetched and verified before use: it carries a "Winner
of Clifford Chance Challenge" card for team **SIGMA TECH** (project "Sigma"), roster Jamison Teng
Jun Hao, Raphael Lim Ming Yang, En Hao Tew, Qirui Huang. It also **independently confirms the
no-cash-prize rule**: only overall 1st/2nd/3rd and Audience Favourite carry money
(£10,000/£5,000/£2,500/£2,500); challenge winners get none. `pricing.md` §3 updated accordingly, so
that claim now has a real source rather than only the 6 Aug founders' instruction.

- **Every award card now has a visible, named link.** Before this, all six cards were whole-card
  anchors with no affordance at all that anything was clickable. Each entry gained `linkLabel`,
  `altLink` and `altLinkLabel`; the five non-Cambridge cards use `linkLabel: "LinkedIn post"` with
  the two alt fields empty, matching the file's existing `prize: ""` idiom so the array stays
  homogeneous and TypeScript infers `string`.
- **Cambridge keeps both links** (founders' choice): the organiser page is primary, the LinkedIn
  post secondary, separated by a `&middot;` written as a JSX text node.
- **Stretched-link pattern**, because the card was already an `<a>` and a second link inside it
  would have been a nested anchor. The wrapper became a `group relative` `<div>`; the primary link
  is a real labelled `<a>` carrying `after:absolute after:inset-0`, so it still covers the whole
  card; the secondary sits above that overlay with `relative z-10`. Verified in-browser via
  `elementFromPoint`: photo, title and padding all resolve to the organiser page, the "LinkedIn
  post" label resolves to the post, and `document.querySelectorAll('a a').length` is 0.
- Affordance is an underline (`decoration-stone-300 underline-offset-4`) going gold on
  `group-hover`. Underline is the only universal link signal that introduces **no blue** and no new
  glyph; the site uses no arrow glyphs anywhere.
- **JSON-LD gap closed.** The Organization node had no `award` property, so all six grid claims had
  zero structured-data representation. Added `award[]`, each string exactly `${place}, ${title}`
  from the grid in grid order, so it is a greppable mirror rather than a second hand-written copy.
  Rule recorded in `architecture.md` §6.
- The organiser URL was deliberately **not** added to `sameAs`: that property means a page
  identifying *this* entity, and the organiser page is about a hackathon that lists jam&raph as one
  winner among many, under a different name. `subjectOf` fails the same "about" test. Schema.org's
  `award` is Text-only, so the URL cannot live there; it lives in page copy and llms.txt instead,
  which satisfies the three-places rule because that rule governs the claim, not the URL.
- llms.txt credentials line gained `Organiser's results page: <url>` after "No cash prize."

Verified: `npm run build` clean; `npm run lint` still **exactly 13**; FAQ parity 9/9; `grep '—'`
0 hits; all six cards measured 506px tall so the grid stays even; below ~300px card width the label
text wraps to a second line inside the padding box rather than clipping.

Left for the founders (see `pricing.md` §3 and `todo.md`): whether the confirmed Jamison+Raphael
pairing unlocks the "won as the same team" sentence, whether "SIGMA TECH" needs reconciling with
"jam&raph" anywhere in copy, and whether the organiser page's "Anthropic's Claude Code" mention may
be claimed.

---

## Commit 7 — SMU LIT Hackathon 2026 award (11 Sep)

Raphael supplied a photo (team on stage, second-prize cheque for SGD $300) and the LinkedIn post link
(<https://lnkd.in/p/gEUZjMD2>).

- **Seventh card added to the awards grid** (`team-banner.tsx`), appended after SMU LIT 2024: title
  "SMU LIT Hackathon 2026", place "2nd place", prize "$300 SGD", LinkedIn post linked. Named "SMU LIT
  Hackathon" (not "SMU Legal Innovation & Tech Competition", the 2024/2025 entries' name) because
  that's what the event's own stage signage and prize cheque call it; treated as a distinct event in
  `pricing.md` §3 rather than assumed to be the same competition under a new name.
- Photo: source image was already 1600×1200 (exactly 4:3), so no crop was needed before saving as
  `public/awards/smu-lit-hackathon-2026-second-place.jpg`.
- JSON-LD `award[]` in `app/layout.tsx` gained `"2nd place, SMU LIT Hackathon 2026"` at the end,
  matching grid order per the `${place}, ${title}` mirror rule.
- `llms.txt` credentials list gained `**SMU LIT Hackathon 2026**: 2nd place (SGD 300 prize)`, placed
  after Cambridge to keep all award lines grouped before the non-award program credentials (Tech
  Nation, BLOCK71, SMU IIE, Showcased).
- `pricing.md` §3 gained a row for the claim, with the source link and the same-event caution above.

Verified: `npm run build` clean; `npm run lint` still exactly 13 pre-existing problems; grep for `—`
0 hits in site source.

---

## Commit 8 — Business Insider feature (18 Dec)

Raphael asked for the Business Insider article in the awards section:
<https://www.businessinsider.com/college-students-singapore-legal-tech-startup-2026-11>.
Headline, date (4 Nov 2026) and both founders' names were checked on the live page.

- **Eighth card in the awards grid** (`team-banner.tsx`), filling the empty slot seven cards left in
  the two-column grid. First appended last; moved to **first position** the same day at Raphael's
  instruction, so it is the first card a visitor sees in the section (and the first to fade in). Place "Featured", prize slot "Nov 2026", link label
  "Read the article".
- **Photo: the article's own lead image**, which Business Insider credits to Raphael (him and Jamison
  at the Jam & Raph booth, P12, TechLaw.Fest 2026). Shipped first as a typographic panel because the
  original was not on disk; Raphael sent it the same day and it replaced the panel. 1280×960, already
  4:3, no crop; no location metadata. Saved as `public/awards/business-insider-2026-techlaw-fest.jpg`.
  A new optional `outlet` field swaps the trophy for a newspaper icon, and an entry with an empty
  `src` still falls back to the typographic panel. No Business Insider logo is used.
- **JSON-LD: `subjectOf`, not `award[]`.** Coverage is not an award. Unlike the Cambridge organiser
  page (Commit 6), this article is about the founders and the company, so `subjectOf` is correct.
- `llms.txt` credentials list, `pricing.md` §3 and `architecture.md` §6 updated to match.

---

## Commit 9 — "Featured on" section (30 Dec)

Raphael asked for the Business Insider article to move up, below the "Currently working with"
section, as a "Featured on" section designed to look expensive while blending in with the rest of
the site.

- **New component `components/ui/featured-on.tsx`**, rendered as its own section (`#press`) between
  `#partners` and `#proof`, with a `SectionTracker`; it is not in the navbar. Copy lives in a
  `featuredOn[]` array at the top of the file, so a second outlet is a second object.
- **Position and shape, after two corrections from Raphael the same day.** The first pass nested a
  card inside `#partners`, between the two logo rows; the second moved that card below the logo
  strip but left it sitting on the white page above the grey proof band. Neither was what he
  wanted: the article gets **its own full-view section**. It is now a full-bleed, `min-h-screen`
  band with its own background, between the logo strip and the proof band.
- **Design:** `surface-warm` cream with a soft radial highlight and grain, a gold hairline where it
  meets the white strip. Left column: gold rule and mono "Featured on" pinned to the photo's top
  edge, the outlet name in Playfair (up to 72px), one line of summary, and a ruled footer with
  "Read the article" and the mono dateline pinned to the photo's bottom edge. Right column: the
  photo in a white mat with a warm shadow, like a framed print, with a mono caption. Cream rather
  than dark on purpose: a dark band here would butt straight against the dark proof band below it.
  On phones it stacks: eyebrow, outlet name, summary, photo, footer.
- **Links.** Only the text link and the photo are clickable (a viewport-sized link would be a trap).
  The photo carries a mouse-only duplicate anchor, hidden from the tab order and assistive tech.
  Hover on either turns the underline gold and eases the photo in by 4%.
- **Copy** stays inside `pricing.md` §3: outlet name in our own type, no outlet logo, no headline, no
  quote from the story. The eyebrow reads "Featured on" at Raphael's instruction.
- **Photo moved and cropped.** `public/awards/business-insider-2026-techlaw-fest.jpg` became
  `public/press/…`, with 240px taken off the left edge (an EXIT sign and a blue neon reflection) by a
  lossless `jpegtran` crop, 1280×960 to 1040×960. With that strip gone, one `object-position` frames
  both founders and the booth sign at every breakpoint.
- **Awards grid is awards only again.** The Business Insider entry, the `outlet` field, the
  newspaper icon and the typographic fallback panel were removed from `team-banner.tsx`. Seven cards
  remain, so the last row has an empty slot again (see `todo.md`). JSON-LD is unchanged: `award[]`
  already excluded press, and `subjectOf` still carries the article. `llms.txt` is unchanged.
- No new analytics event: the outbound link fires no `cta_clicked`, which stays reserved for CTAs
  that route to `#contact`.

Verified: `npm run build` clean; `npm run lint` still exactly 13 pre-existing problems; FAQ parity
9/9; `award[]` mirrors the seven grid cards; grep for `—` 0 hits in site source. Browser pass against
the production build at 1920×1080, 1440×900, 1280×720, 820×1100 and 390×844: the section is
full-bleed and at least one viewport tall at every size, sits between `#partners` and `#proof` and
inside neither, the outlet name holds one line, no horizontal overflow, the photo and the text link
both open the article, blank areas of the band are not links, there is one tab stop, and
`document.querySelectorAll('a a').length` is 0.

---

## Conventions locked

- Content lives in `const` arrays at the top of `Home()`; JSX is a renderer. See `architecture.md` §5.
- FAQ text is duplicated in `app/layout.tsx` JSON-LD and must stay byte-identical. §6.
- No pricing on the rendered page. Prices live only in `/llms.txt`.
- No Anthropic or Claude logo is rendered — no licensed asset exists. Typographic treatment only.
- No em dashes in copy. No blue in the palette.
- Claims discipline: no invented headcount, certification date, partner tier, or compliance control.

---

## Verification status

Passing as of the last change:

- `npm run build` — clean.
- `npm run lint` — **13 problems, all pre-existing**, in `dot-pattern`, `animated-grid-pattern`,
  `api/form`, and `footer.tsx`. The count rose from 12 when a fourth footer link was added; it trips
  the same `no-html-link-for-pages` rule every other footer link already trips.
- FAQ ↔ JSON-LD parity — 9 entries each, exact match.
- Greps clean for: `pillar`, `form-filler`, `EY`, `Partner Network`, `Oon`, `advisory-build`,
  `on an invoice`, `tenant`, `penetration testing`, `24/7`, `—`.
- Browser pass — `#architects`, `#advisory`, `#build` at desktop, 960px and 500px; `/security` top to
  bottom. All stack correctly on mobile; the navbar Advisory link lands its section below the fixed nav.

**Not verified:** anything after the em-dash pass was checked by build, grep and rendered-HTML
inspection, not re-eyeballed in a browser. The dev server started for that pass has since exited.

---

## Next

1. Decide on the two deferred items: deleting `public/logos/O&B.png`, and whether `/security` needs an
   entry point from the home page now that its section is gone (see `todo.md`).
