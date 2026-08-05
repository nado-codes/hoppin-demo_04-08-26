import type { Duration, Listing } from "@/data/listings";

// Endpoints are real (Hoppin's published range: 10% at 1 week, up to 35% at 6+
// months); the 3-month figure falls in the unpublished middle of that range and
// is interpolated — see DECISIONS.md.
export const DISCOUNT_BY_DURATION: Record<Duration, number> = {
  1: 0,
  3: 0.15,
  6: 0.35,
};

export const DEPOSIT_REFUND_NOTE =
  "Refunded within 7 business days of checkout — requires 30 days' notice and no damage.";

export function discountedMonthlyRate(listing: Listing, duration: Duration): number {
  return Math.round(listing.monthlyRateKrw * (1 - DISCOUNT_BY_DURATION[duration]));
}

// No deposit under 3 months. At 3+ months, deposit equals one month's rent at
// the listing's base (undiscounted) rate — a deposit reflects standard rent
// value, not a promotional price, so it isn't reduced by the stay-length discount.
export function depositAmount(listing: Listing, duration: Duration): number {
  return duration >= 3 ? listing.monthlyRateKrw : 0;
}

export function totalFirstPayment(listing: Listing, duration: Duration): number {
  return discountedMonthlyRate(listing, duration) + (listing.maintenanceFeeKrw ?? 0) + depositAmount(listing, duration);
}

export function totalOverStay(listing: Listing, duration: Duration): number {
  const rent = discountedMonthlyRate(listing, duration);
  return depositAmount(listing, duration) + (rent + (listing.maintenanceFeeKrw ?? 0)) * duration;
}
