import Link from "next/link";
import type { Listing } from "@/data/listings";
import { NEIGHBOURHOODS } from "@/data/listings";
import { formatCurrency, type Currency } from "@/lib/currency";
import { totalFirstPayment } from "@/lib/cost";

export default function ListingCard({
  listing,
  duration,
  currency,
}: {
  listing: Listing;
  duration: number;
  currency: Currency;
}) {
  const neighbourhood = NEIGHBOURHOODS[listing.area];

  return (
    <Link
      href={`/listing/${listing.id}?duration=${duration}&currency=${currency}`}
      className="block rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-neutral-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">{listing.name}</h2>
          <p className="mt-0.5 text-sm text-neutral-500">
            {neighbourhood.labelEn} ({neighbourhood.labelKo}) · {listing.oneLiner}
          </p>
        </div>
        <p className="shrink-0 text-right text-sm text-neutral-500">
          {formatCurrency(listing.monthlyRateKrw, currency)}
          <span className="block text-xs text-neutral-400">/month</span>
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-neutral-400">Deposit</dt>
          <dd className="font-medium text-neutral-800">
            {formatCurrency(listing.deposit.amountKrw, currency)} refundable
          </dd>
        </div>
        <div>
          <dt className="text-neutral-400">Maintenance fee</dt>
          <dd className="font-medium text-neutral-800">
            {formatCurrency(listing.maintenanceFeeKrw, currency)}/month
          </dd>
        </div>
        <div>
          <dt className="text-neutral-400">Total first payment</dt>
          <dd className="font-semibold text-emerald-700">
            {formatCurrency(totalFirstPayment(listing), currency)}
          </dd>
        </div>
        <div>
          <dt className="text-neutral-400">Minimum stay</dt>
          <dd className="font-medium text-neutral-800">{listing.minStayMonths} month minimum</dd>
        </div>
      </dl>

      <p className="mt-3 text-xs text-neutral-500">
        {listing.station.name} (Line {listing.station.lines.join(", ")}) · {listing.station.walkMinutes} min walk
      </p>
    </Link>
  );
}
