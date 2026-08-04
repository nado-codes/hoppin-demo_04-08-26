import Link from "next/link";
import { notFound } from "next/navigation";
import { listings, NEIGHBOURHOODS } from "@/data/listings";
import { parseDuration } from "@/lib/filters";
import { formatCurrency, type Currency } from "@/lib/currency";
import { totalFirstPayment } from "@/lib/cost";
import CostBreakdown from "@/components/CostBreakdown";
import LocationBlock from "@/components/LocationBlock";
import BeforeYouBookBlock from "@/components/BeforeYouBookBlock";
import CurrencyToggle from "@/components/CurrencyToggle";
import RequestBookingButton from "@/components/RequestBookingButton";

export default async function ListingDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { id } = await params;
  const sp = await searchParams;

  const listing = listings.find((l) => l.id === id);
  if (!listing) notFound();

  const requestedDuration = parseDuration(typeof sp.duration === "string" ? sp.duration : undefined);
  // Defends against a hand-edited URL selecting less than the listing's minimum —
  // Results already filters this out, so it shouldn't happen via normal navigation.
  const duration = Math.max(requestedDuration, listing.minStayMonths) as typeof requestedDuration;
  const currency: Currency = sp.currency === "aud" ? "aud" : "krw";
  const neighbourhood = NEIGHBOURHOODS[listing.area];
  const currentParams = new URLSearchParams({ duration: String(duration), currency });
  const confirmHrefBase = `/confirm?listingId=${listing.id}&duration=${duration}&currency=${currency}`;

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-10">
      <Link
        href={`/results?area=${listing.area}&duration=${duration}&currency=${currency}`}
        className="text-sm text-neutral-500 hover:text-neutral-700"
      >
        &larr; Back to results
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">{listing.name}</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {neighbourhood.labelEn} ({neighbourhood.labelKo}) · {listing.oneLiner}
          </p>
        </div>
        <p className="shrink-0 text-right text-sm text-neutral-500">
          {formatCurrency(listing.monthlyRateKrw, currency)}
          <span className="block text-xs text-neutral-400">/month</span>
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-600">
        <span>
          Total first payment{" "}
          <strong className="text-emerald-700">{formatCurrency(totalFirstPayment(listing), currency)}</strong>
        </span>
        <span>
          {duration} month{duration > 1 ? "s" : ""} stay
          {duration !== listing.minStayMonths && ` · ${listing.minStayMonths} month minimum`}
        </span>
      </div>

      <div className="mt-6">
        <CurrencyToggle currency={currency} currentParams={currentParams} />
      </div>

      <div className="mt-6 space-y-4">
        <CostBreakdown listing={listing} duration={duration} currency={currency} />
        <LocationBlock listing={listing} />
        <BeforeYouBookBlock listing={listing} />
      </div>

      <div className="mt-8">
        <RequestBookingButton confirmHrefBase={confirmHrefBase} />
      </div>
    </main>
  );
}
