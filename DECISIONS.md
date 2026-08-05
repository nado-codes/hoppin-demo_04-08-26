# Decisions Log

- Model defaulted to a date-range picker. Replaced with duration segments —
  co-living is a duration product, not a date product.
- Deposit and maintenance fee appear on the Results page, not at checkout. A
  foreigner comparing options who discovers 보증금 at checkout abandons the
  booking. Slightly busier card, materially better conversion.
- Hardcoded KRW→AUD at 0.0011 (roughly 1 AUD ≈ 900 KRW). It's explicitly
  indicative per the visible note, not fetched — no need for precision.
- No screen collects a move-in date, since this is a duration product, not a
  date product. Confirmation defaults move-in month to "next calendar month"
  computed at request time, rather than adding a date control that would
  contradict the duration-picker decision above.
- Listing IDs are readable slugs (e.g. `mapo-riverside-flat`) instead of
  numeric IDs, so shared `/listing/[id]` URLs are self-describing.
- The booking reference is generated on the Detail page's "Request booking"
  click (not on the Confirmation page itself) and passed forward as a `ref`
  URL param, so refreshing or sharing the confirmation URL doesn't mint a new
  reference. Consistent with the app's URL-driven, no-persistence state model.
- Review fix: Detail page header showed the listing's minimum stay next to a
  cost breakdown computed for the _selected_ stay length — read as
  contradictory when they differed (e.g. "3 month minimum" above "Total cost
  over 6 months" below). Header now leads with the selected stay length and
  only appends the minimum when it differs from that selection. Also clamped
  the effective duration to the listing's minimum on Detail/Confirm as a
  defensive fallback for a hand-edited URL requesting less than the minimum —
  normal navigation never hits this since Results already filters it out.

## SPEC v2 — grounded in real Hoppin House data

- Deposit rule taken from Hoppin's published booking terms, not invented: no
  deposit under 3 months; at 3+ months, deposit equals one month's rent,
  refundable within 7 business days of checkout given 30 days' notice and no
  damage. This makes the duration selector drive real pricing logic instead of
  just filtering listings.
- Deposit is computed from the listing's _base_ (undiscounted) monthly rate,
  not the discounted rate — a deposit reflects standard rent value, not a
  promotional price, so the stay-length discount shouldn't shrink it. Not
  specified in SPEC v2; my call. Hoppin's published terms say "one month's rent"
  without specifying base or discounted. At 6 months that's a ₩850,000 vs
  ₩552,500 deposit — material to a customer. Chose base and would confirm
  with ops rather than assume.
- Long-stay discount tiers: endpoints are real (10% at 1 week, 35% at 6+
  months per Hoppin's FAQ), but the 3-month figure sits in the unpublished
  middle of that range and is interpolated at 15% — **flagged as an
  assumption**, not a sourced number.
- Checked the interaction SPEC v2 flagged: does 6 months end up costing less
  per month but _more_ up front than 3? With deposit fixed at one month's
  base rent regardless of duration (once you're past the 3-month line), it
  doesn't — total due at booking actually falls from 3 to 6 months as the
  bigger discount outweighs the flat deposit (e.g. Hoppin House: ₩1,572,500
  at 3 months vs ₩1,402,500 at 6). The real version of that inversion shows
  up one boundary earlier, at 1→3 months: total due at booking nearly
  doubles (₩850,000 → ₩1,572,500) at the exact moment the monthly rate drops,
  because that's where the deposit switches on. Left both numbers as
  computed rather than forcing the specific 3-vs-6 direction the spec
  speculated about — it said "if the numbers produce that," and what they
  actually produce is the 1-vs-3 version of the same insight.
- "Before you book" rebuilt around Hoppin's own two most-asked FAQ questions
  (Korean guarantor required?, can I rent without an ARC?), led by those two,
  because moving them from a separate FAQ page to the point of decision is
  the whole thesis of this revision.
- Modelled as per-listing fields (guarantor, ARC, coworking membership,
  luggage storage, check-in/out times) rather than one global block — in a
  real multi-property operation this is data the ops team would own per
  building in a PMS.
- Added Seodaemun-gu as a fourth area rather than relabelling the existing
  Mapo listings, since those are fictional and relabelling them would
  misrepresent them as the real property's neighbourhood.
- Added one real listing (the actual Hoppin House) alongside the seven
  fictional ones, despite Hoppin currently operating a single property — the
  web app they're building is for search and reservation across a growing
  multi-product catalogue (Jeju and Busan workcation programs already exist).
  The demo models the state they're building toward, not the one property
  they have today.
- Modelled Hoppin House as a single listing rather than splitting Single Room
  and Queen Room into two, since only one figure was available for the
  coliving fee; room types are listed as an amenity fact instead of driving a
  second price.
- Hoppin House's maintenance fee is 0 with a note that utilities are bundled
  into the coliving fee, per Hoppin's real terms — unlike the fictional
  listings, which keep maintenance as a separate line for demo variety. (superseded by SPEC v4)
- **Open placeholders needing verification before the interview** (superseded
  by SPEC v3 for guarantor/ARC — see below), all marked `TODO(nathan)` in
  `data/listings.ts`: whether a Korean guarantor is required, whether an ARC
  is required, check-in/check-out times, and the real monthly coliving fee
  for Hoppin House. All four were best-guess placeholders, not sourced facts.

## SPEC v3 — corrections from verified source data (5 August 2026)

- Utilities corrected from an assumed Korean-rental pattern (tenant pays
  their own electricity/gas) to Hoppin's published terms (utilities included
  in the coliving fee). **Caught during review** — the generic pattern was
  plausible for a typical Seoul rental and wrong for this product. Applied
  uniformly to every listing, fictional and real, and simplified the data
  model accordingly: removed the per-listing `utilities` field entirely since
  it no longer varies — the value is now static copy, not per-listing data.
- ARC answer replaced with Hoppin's own wording ("Yes — no ARC needed to
  book. Only basic personal details are required.") The earlier version
  added a visa-type claim ("bookable on a tourist or working-holiday entry")
  Hoppin never makes. **Deliberately narrowed to what they actually say.**
  This also resolves the `TODO(nathan)` that was on the real listing's
  guarantor/ARC fields in the SPEC v2 pass — both are now verified facts,
  not guesses, so the TODO markers were removed from `data/listings.ts`.
- Coworking row now names the specific shared spaces still available without
  a membership (B1F Focus Room, B1F Lounge, 1F Lounge/Kitchen) — real,
  Hoppin-published content. Applied to both real listings, since the source
  pages describe the product generally rather than one specific building;
  left off the six fictional listings rather than inventing room names for
  buildings that don't exist. Not specified in SPEC v3 which listings this
  applies to; my call.
- Discount midpoint (15% at 3 months) — **ASSUMPTION**, unchanged from v2.
  Endpoints published, middle interpolated.
- Monthly rent figures — **ASSUMPTION**, unchanged from v2. Hoppin's real
  rates sit behind their booking engine and aren't published. Both real
  listings (Yeonnam and Hongdae) use placeholder values.
- Added "Getting here from the airport" to the detail page, directly below
  Location — this information existed in Hoppin's FAQ, three questions deep
  in a collapsed accordion on a separate page, for content relevant to every
  single booking. Modelled as a per-listing field (like before-you-book) for
  the same reason: arrival routes are per-building, PMS-owned operational
  data in a real multi-property operation.
- Airport directions populated for the Hongdae listing only, using Hoppin's
  verified copy. Left empty for the Yeonnam listing rather than reusing
  Hongdae's bus/train directions — both properties are near Hongik University
  Station, but at different walk times (15 min vs 12 min), which suggests the
  last-mile route isn't identical; publishing a merged/guessed version would
  put words in Hoppin's mouth about a property it wasn't sourced from. Left
  empty on all six fictional listings per the spec's explicit instruction —
  empty reads as unfinished demo data, a wrong bus number reads as
  carelessness. (superseded by SPEC v4)
- Replaced the fictional "Hoppin House Mapo" with the real Hoppin House
  Yeonnam (same Mapo-gu area). Also removed one additional fictional listing
  (Hoppin Quiet Flat, Seongsu) to reach the spec's target of six fictional +
  two real listings — its minimum-stay tier (6 months) was already covered
  elsewhere (Hoppin Executive Corner, Gangnam), so it was the lowest-cost cut
  for keeping area balance roughly even. Not specified which listing to
  remove in SPEC v3; my call. (superseded by SPEC v4)
- Reconciled the Hongdae listing's station walk time: earlier passes
  estimated 10 minutes; the verified airport-directions copy states 15
  minutes from the same station. Took the sourced figure over the earlier
  estimate and updated the station label to "Hongik University Station (Exit
  4)," matching both names Hoppin uses for it across their own pages.
- Removed demo-facing meta-commentary from the UI: the "(this demo's
  shortest selectable stay length is 1 month)" parenthetical on the minimum
  stay row, and a "Before you book" subtitle explaining the block's own
  design rationale to whoever's reading it. Both were notes to a reviewer
  sitting inside the product rather than copy a real user would see — the
  context they carried lives here instead.
- Hoppin now operates two real houses — Yeonnam, the original; Hongdae, the
  new one — some of its site photos are AI-generated placeholders pending real
  photos. Modelling both, rather than one, changes the multi-property framing
  from aspirational to factual: they already have two houses plus the Jeju/Busan
  programs this demo's architecture was built to anticipate.
  (Superseded by SPEC v4 — see below.)

## SPEC v4 — one bookable property, pricing verified (final pass)

- **Single bookable property, superseding the SPEC v3 entry above.** Hoppin
  publishes two property pages (Yeonnam and Seodaemun/Hongdae), but every
  booking path on the site — including the "Coliving Space" link on the
  Yeonnam page itself, and the site-wide nav — resolves to the Seodaemun
  property. Modelled the one bookable listing, not the page count: deleted
  the Yeonnam listing and renamed the remaining real listing to plain
  "Hoppin House," since there's nothing left to disambiguate it from. In a
  real PMS, Yeonnam would be a deactivated property, not a listing — a
  useful example of the same "information architecture doesn't match
  reality" problem this demo is pointing at (Google has even merged the two
  pages into one search result with a Seodaemun address at a Yeonnam-dong
  setting — a place that doesn't exist).
- **관리비 (maintenance fee) row removed for the real listing — not rendered
  as ₩0.** Hoppin's model has no separate maintenance line at all (utilities
  are bundled into the coliving fee), so a ₩0 value would misrepresent an
  absent fee as a charged-but-free one. Made `maintenanceFeeKrw` optional on
  the `Listing` type and omit the row (results card, cost breakdown) rather
  than special-case a zero value — this is also why the pricing formulas in
  `lib/cost.ts` now treat a missing fee as 0 for the _math_ while the _UI_
  never shows a maintenance line for this listing at all. Fictional
  listings keep their normal 관리비 values, unaffected.
- **Check-in/check-out rows removed for the real listing.** The 3:00 PM /
  11:00 AM values were always an unverified placeholder guess, and the real
  answer is behind a "Check-in and Check-out Times?" FAQ accordion not yet
  opened. Rather than continue showing a guess as if it were Hoppin's
  policy — the same category of error as the utilities fix in SPEC v3 —
  the rows are omitted entirely for this listing (made both fields optional
  on `beforeYouBook`). Kept for the six fictional listings, since their
  invented flavor text was never presented as verified Hoppin fact and
  removing it wasn't asked for.
- Re-verified the pricing logic on the now-consolidated real listing at
  `duration=3` and `duration=6`: deposit and discount both apply correctly,
  base rate renders struck through, and `Total due at booking` /
  `Total cost over N months` both always render (identical at 1 month by
  design — no deposit, no discount — and diverge from 3 months on). The
  1-vs-3-month inversion documented in the SPEC v2 entry above still holds
  on this listing: ₩850,000 at 1 month → ₩1,572,500 at 3 months → ₩1,402,500
  at 6 months. Nothing about the consolidation changed the underlying math.
- Coworking line, discount midpoint (15% ASSUMPTION), and monthly rent
  (ASSUMPTION) are unchanged from SPEC v3 — see above.
