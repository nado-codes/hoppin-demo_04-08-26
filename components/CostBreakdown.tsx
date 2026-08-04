import type { Duration, Listing } from "@/data/listings";
import { formatCurrency, type Currency } from "@/lib/currency";
import { totalFirstPayment, totalOverStay } from "@/lib/cost";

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
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="text-sm font-semibold text-neutral-900">Cost breakdown</h2>
      <dl className="mt-3 space-y-3 text-sm">
        <Row label="Monthly rent" value={formatCurrency(listing.monthlyRateKrw, currency)} />
        <Row
          label="Maintenance fee (관리비)"
          value={`${formatCurrency(listing.maintenanceFeeKrw, currency)}/month`}
          note={listing.maintenanceFeeExplanation}
        />
        <Row
          label="Deposit (보증금)"
          value={`${formatCurrency(listing.deposit.amountKrw, currency)} · refundable`}
          note={listing.deposit.refundTiming}
        />
        <Row
          label="Utilities"
          value={listing.utilities.included ? "Included" : "Not included"}
          note={listing.utilities.notes}
        />
      </dl>
      <div className="mt-4 space-y-1 border-t border-neutral-100 pt-4">
        <div className="flex justify-between text-sm font-semibold text-neutral-900">
          <span>Total due at booking</span>
          <span className="text-emerald-700">{formatCurrency(totalFirstPayment(listing), currency)}</span>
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
