import Link from "next/link";
import type { Duration, Listing } from "@/data/listings";
import { NEIGHBOURHOODS } from "@/data/listings";
import { formatCurrency, type Currency } from "@/lib/currency";
import { DISCOUNT_BY_DURATION, depositAmount, discountedMonthlyRate, totalFirstPayment } from "@/lib/cost";
import { formatStation } from "@/lib/station";

export default function ListingCard({
  listing,
  duration,
  currency,
}: {
  listing: Listing;
  duration: Duration;
  currency: Currency;
}) {
  const neighbourhood = NEIGHBOURHOODS[listing.area];
  const discount = DISCOUNT_BY_DURATION[duration];
  const deposit = depositAmount(listing, duration);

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
        <div className="shrink-0 text-right text-sm text-neutral-500">
          {discount > 0 ? (
            <>
              <span className="text-neutral-400 line-through">{formatCurrency(listing.monthlyRateKrw, currency)}</span>{" "}
              <span className="font-semibold text-neutral-800">
                {formatCurrency(discountedMonthlyRate(listing, duration), currency)}
              </span>
              <span className="block text-xs text-neutral-400">/month</span>
              <span className="block text-xs font-medium text-emerald-700">
                {duration}-month stay · {Math.round(discount * 100)}% off
              </span>
            </>
          ) : (
            <>
              {formatCurrency(listing.monthlyRateKrw, currency)}
              <span className="block text-xs text-neutral-400">/month</span>
            </>
          )}
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-neutral-400">Deposit</dt>
          <dd className="font-medium text-neutral-800">
            {deposit > 0 ? `${formatCurrency(deposit, currency)} refundable` : "No deposit required at this stay length"}
          </dd>
        </div>
        {listing.maintenanceFeeKrw !== undefined && (
          <div>
            <dt className="text-neutral-400">Maintenance fee</dt>
            <dd className="font-medium text-neutral-800">
              {formatCurrency(listing.maintenanceFeeKrw, currency)}/month
            </dd>
          </div>
        )}
        <div>
          <dt className="text-neutral-400">Total first payment</dt>
          <dd className="font-semibold text-emerald-700">
            {formatCurrency(totalFirstPayment(listing, duration), currency)}
          </dd>
        </div>
        <div>
          <dt className="text-neutral-400">Minimum stay</dt>
          <dd className="font-medium text-neutral-800">{listing.minStayMonths} month minimum</dd>
        </div>
      </dl>

      <p className="mt-3 text-xs text-neutral-500">{formatStation(listing.station)}</p>
    </Link>
  );
}
