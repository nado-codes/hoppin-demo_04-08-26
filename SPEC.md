# SPEC — Hoppin Booking Flow Demo

A three-screen prototype of a co-living booking flow for foreigners in Seoul.
Built as a work sample for the Hoppers AI Product Developer contract.

**Build time budget: 5 hours. If it exceeds 8, ship what exists.**

---

## Purpose

Demonstrate product judgment, not engineering breadth.

The differentiator is **what gets surfaced, and when** — specifically the cost and
logistics information that blindsides foreigners booking accommodation in Korea and
is almost never shown before checkout.

A Korean developer builds this and shows photos, price, dates, book.
This build shows total cost of occupancy up front, in a foreigner's mental model.

---

## Scope

**Three screens.** Search → Results → Detail → Confirmation (four views, three routes).

**Eight hardcoded listings.** No CMS, no fetch, no seed script. A single TypeScript
array in `data/listings.ts`.

### Explicitly NOT building

- Authentication
- Database or persistence
- Real payment integration
- Calendar / date-range availability
- Admin, PMS or CRM views
- Pixel-perfect mobile responsive (basic responsive only)

If asked in interview: *"I scoped to the flow that demonstrates product thinking.
Auth and payments would have consumed the time without changing what the demo proves."*

---

## Stack

- Next.js (App Router) + TypeScript
- Tailwind for styling
- No state library — URL search params carry filter state
- Deploy: Vercel
- Repo: public GitHub, meaningful commit messages

---

## Screen 1 — Search

Single centred card. Two inputs, one button.

**Neighbourhood** — select, four options:
- All areas
- Mapo-gu (마포구)
- Seongsu (성수동)
- Gangnam-gu (강남구)

**Stay length** — segmented control, three options: `1 month` / `3 months` / `6 months`

> **Design decision to log:** this is a *duration* picker, not a date-range picker.
> Co-living is a duration product. A date-range picker is the default the model will
> reach for and it is wrong for this domain.

Filter state goes into the URL (`/results?area=mapo&duration=3`) so results are
shareable and the back button works.

---

## Screen 2 — Results

Vertical list of cards. No map, no gallery.

**Each card shows:**

| Field | Example | Why it's here |
|---|---|---|
| Name | Hoppin House Mapo | — |
| Neighbourhood + one-liner | Mapo-gu · *Creative district, walkable to Hongdae nightlife* | A foreigner has no idea how Mapo differs from Gangnam |
| Monthly rate | ₩780,000 /month | — |
| **Deposit** | ₩500,000 refundable | **The single biggest foreigner surprise** |
| **Maintenance fee** | ₩70,000 /month | Almost never shown in listings |
| **Total first payment** | **₩1,350,000** | The number people actually need |
| Minimum stay | 1 month minimum | Surfaced before click, not after |
| Nearest station | Hapjeong (Line 2, 6) · 4 min walk | How people navigate Seoul |

**Currency toggle** in the header: `₩ KRW` / `$ AUD`, converting at a hardcoded rate
with a visible note: *"Indicative — your card rate will differ."*

> **Design decision to log:** deposit and maintenance fee appear on the *results*
> page, not at checkout. A foreigner comparing options who discovers 보증금 at
> checkout abandons the booking. Slightly busier card, materially better conversion.

Filtering by duration hides listings whose minimum stay exceeds the selection.

---

## Screen 3 — Detail

Everything from the card, plus:

**Cost breakdown block** — itemised, no surprises:
- Monthly rent
- Maintenance fee (관리비) — with a one-line explanation of what it covers
- Deposit (보증금) — labelled refundable, with refund timing
- Utilities: included / not included
- **Total due at booking** and **total cost over the selected stay length**

**Location block:**
- Address in English *and* Korean (roads use both; delivery and taxis need the Korean)
- Nearest station, line numbers, walking minutes

**"Before you book" block** — the foreigner-specific section:
- Passport required at check-in
- Whether an ARC is required *(no — bookable on a tourist or working-holiday entry)*
- Whether a Korean phone number is required to book *(no)*
- Whether foreign cards are accepted
- What to bring on arrival

> This block is the whole demo. It is the information that did not exist on any page
> during a real booking, and it is the reason this build is different from one written
> by someone who has never been the user.

**[Request booking]** — primary button, no payment.

---

## Screen 4 — Confirmation

- Booking reference (generated client-side)
- Listing, neighbourhood, stay length, move-in month
- Full itemised cost breakdown repeated, KRW and converted
- "What happens next" — three steps, plain language
- Arrival checklist carried through from the detail page

No email, no persistence. It is a confirmation *view*.

---

## Copy and language

Interface in **English** — the product serves foreign remote workers.

Korean terms appear where the Korean is what you will actually encounter:
보증금, 관리비, station names, addresses. Term first in Korean, gloss in English.
This demonstrates understanding of the bilingual problem the real product has.

---

## Build order

1. `data/listings.ts` — eight listings, all fields populated. **Do this first.**
   Real data shapes the UI; placeholder data produces placeholder thinking.
2. Search screen
3. Results list + filtering
4. Detail page
5. Confirmation
6. Currency toggle
7. Polish pass — spacing, typography, one accent colour. **30 minutes, hard stop.**
8. Deploy

---

## Decision log

Keep `DECISIONS.md` open while building. One line every time you override the model
or make a judgment call. Format:

```
- Model defaulted to a date-range picker. Replaced with duration segments —
  co-living is a duration product, not a date product.
```

**This file is the interview.** They will ask about the thinking process, and the
answer that matters is not "AI built it" but "I decided what to build and why, and
here is where I overrode the model." Notes taken during the build are worth more
than reconstruction afterwards.

---

## Open items for Nathan

Two fields in this spec are placeholders and should be replaced with real content:

1. **The neighbourhood one-liners** — write these from actual experience, not
   research. Specificity is the signal.
2. **The "Before you book" block** — this spec guesses at the contents. Replace
   with the thing genuinely wanted and not found when booking a Seoul stay
   in July 2026. That single item is the strongest part of the application.
