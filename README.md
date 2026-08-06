# Hoppin booking flow - demo

A three-screen demo of a foreigner-facing co-living booking flow, built as a
working artifact for a Hoppers application. Next.js + TypeScript, no database,
no auth, no payments - the point is what's surfaced and when, not the stack.

**Live:** [\[URL\]](https://hoppin-demo04-08-26.vercel.app/)

## What it demonstrates

Co-living isn't a nights product, and a foreigner booking one needs different
information than a hotel guest does. So:

- Deposit, 관리비 and total first payment appear on the **results card**, not at
  checkout - a foreigner who discovers 보증금 at checkout abandons the booking
- Duration segments instead of a date-range picker, because co-living is a
  duration product
- KRW default; the local price is the real price and conversion is a convenience
- Korean address alongside English, because taxi and delivery apps won't take
  the English form
- Arrival requirements - guarantor, ARC, minimum stay - at the point of
  decision rather than on a separate FAQ page

One listing (Hoppin House, Seodaemun-gu) uses Hoppin's real published terms.
The rest are fictional, and the difference is marked in the data.

## Decisions

See [`DECISIONS.md`](./DECISIONS.md) - what was decided before building, what was
caught during review, what was deliberately not built, and which figures are
assumptions rather than sourced facts.

## Running locally

```bash
npm install
npm run dev
```
