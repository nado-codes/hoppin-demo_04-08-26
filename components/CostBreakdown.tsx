import type { Duration, Listing } from "@/data/listings";
import { formatCurrency, type Currency } from "@/lib/currency";
import {
  DEPOSIT_REFUND_NOTE,
  DISCOUNT_BY_DURATION,
  depositAmount,
  discountedMonthlyRate,
  totalFirstPayment,
  totalOverStay,
} from "@/lib/cost";

function Row({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <dt className="text-neutral-500">{label}</dt>
        {note && <dd className="text-xs text-neutral-400">{note}</dd>}
      </div>
      <dd className="shrink-0 font-medium text-neutral-800">{value}</dd>
    </div>
  );
}

export default function CostBreakdown({
  listing,
  duration,
  currency,
}: {
  listing: Listing;
  duration: Duration;
  currency: Currency;
}) {
  const discount = DISCOUNT_BY_DURATION[duration];
  const deposit = depositAmount(listing, duration);

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="text-sm font-semibold text-neutral-900">Cost breakdown</h2>
      <dl className="mt-3 space-y-3 text-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <dt className="text-neutral-500">Monthly rent</dt>
            {discount > 0 && (
              <dd className="text-xs text-emerald-700">
                {duration}-month stay · {Math.round(discount * 100)}% off
              </dd>
            )}
          </div>
          <dd className="shrink-0 text-right font-medium text-neutral-800">
            {discount > 0 && (
              <span className="mr-1 text-neutral-400 line-through">
                {formatCurrency(listing.monthlyRateKrw, currency)}
              </span>
            )}
            {formatCurrency(discountedMonthlyRate(listing, duration), currency)}
          </dd>
        </div>
        {listing.maintenanceFeeKrw !== undefined && (
          <Row
            label="Maintenance fee (관리비)"
            value={`${formatCurrency(listing.maintenanceFeeKrw, currency)}/month`}
            note={listing.maintenanceFeeExplanation}
          />
        )}
        <div className="flex items-start justify-between gap-4">
          <div>
            <dt className="text-neutral-500">Deposit (보증금)</dt>
            {deposit > 0 && <dd className="text-xs text-neutral-400">{DEPOSIT_REFUND_NOTE}</dd>}
          </div>
          <dd className="shrink-0 font-medium text-neutral-800">
            {deposit > 0 ? `${formatCurrency(deposit, currency)} · refundable` : "No deposit required at this stay length"}
          </dd>
        </div>
        <Row label="Utilities" value="Included in the coliving fee" />
      </dl>
      <div className="mt-4 space-y-1 border-t border-neutral-100 pt-4">
        <div className="flex justify-between text-sm font-semibold text-neutral-900">
          <span>Total due at booking</span>
          <span className="text-emerald-700">{formatCurrency(totalFirstPayment(listing, duration), currency)}</span>
        </div>
        <div className="flex justify-between text-sm text-neutral-500">
          <span>
            Total cost over {duration} month{duration > 1 ? "s" : ""}
          </span>
          <span>{formatCurrency(totalOverStay(listing, duration), currency)}</span>
        </div>
      </div>
    </div>
  );
}
