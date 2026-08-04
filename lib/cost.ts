import type { Duration, Listing } from "@/data/listings";

export function totalFirstPayment(listing: Listing): number {
  return listing.deposit.amountKrw + listing.monthlyRateKrw + listing.maintenanceFeeKrw;
}

export function totalOverStay(listing: Listing, durationMonths: Duration): number {
  return listing.deposit.amountKrw + (listing.monthlyRateKrw + listing.maintenanceFeeKrw) * durationMonths;
}
