import Link from "next/link";
import { NEIGHBOURHOODS } from "@/data/listings";
import { filterListings, parseArea, parseDuration } from "@/lib/filters";
import ListingCard from "@/components/ListingCard";
import CurrencyToggle from "@/components/CurrencyToggle";
import type { Currency } from "@/lib/currency";

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const area = parseArea(typeof params.area === "string" ? params.area : undefined);
  const duration = parseDuration(typeof params.duration === "string" ? params.duration : undefined);
  const currency: Currency = params.currency === "aud" ? "aud" : "krw";

  const results = filterListings(area, duration);
  const currentParams = new URLSearchParams({ area, duration: String(duration), currency });

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-700">
            &larr; New search
          </Link>
          <h1 className="mt-2 text-xl font-semibold text-neutral-900">
            {area === "all" ? "All areas" : `${NEIGHBOURHOODS[area].labelEn} (${NEIGHBOURHOODS[area].labelKo})`}
            {" · "}
            {duration} month{duration > 1 ? "s" : ""}
          </h1>
        </div>
      </div>

      <div className="mt-4">
        <CurrencyToggle currency={currency} currentParams={currentParams} />
      </div>

      <div className="mt-6 space-y-4">
        {results.length === 0 && (
          <p className="rounded-2xl border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-500">
            No listings match this area and stay length. Try a different combination.
          </p>
        )}
        {results.map((listing) => (
          <ListingCard key={listing.id} listing={listing} duration={duration} currency={currency} />
        ))}
      </div>
    </main>
  );
}
