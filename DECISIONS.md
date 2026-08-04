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
- Listing IDs are readable slugs (e.g. `mapo-hongdae-house`) instead of
  numeric IDs, so shared `/listing/[id]` URLs are self-describing.
- The booking reference is generated on the Detail page's "Request booking"
  click (not on the Confirmation page itself) and passed forward as a `ref`
  URL param, so refreshing or sharing the confirmation URL doesn't mint a new
  reference. Consistent with the app's URL-driven, no-persistence state model.
- Review fix: Detail page header showed the listing's minimum stay next to a
  cost breakdown computed for the *selected* stay length — read as
  contradictory when they differed (e.g. "3 month minimum" above "Total cost
  over 6 months" below). Header now leads with the selected stay length and
  only appends the minimum when it differs from that selection. Also clamped
  the effective duration to the listing's minimum on Detail/Confirm as a
  defensive fallback for a hand-edited URL requesting less than the minimum —
  normal navigation never hits this since Results already filters it out.
