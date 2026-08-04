import Link from "next/link";
import { notFound } from "next/navigation";
import { listings, NEIGHBOURHOODS } from "@/data/listings";
import { parseDuration } from "@/lib/filters";
import CostBreakdown from "@/components/CostBreakdown";
import { ArrivalChecklist } from "@/components/BeforeYouBookBlock";

function nextMonthLabel(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return next.toLocaleString("en-US", { month: "long", year: "numeric" });
}

const NEXT_STEPS = [
  "We review your request and confirm availability within 24 hours.",
  "You receive move-in instructions and a digital lease to sign before arrival.",
  "On move-in day, bring your passport and the deposit — key handover happens on site.",
];

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const listingId = typeof sp.listingId === "string" ? sp.listingId : undefined;
  const listing = listings.find((l) => l.id === listingId);
  if (!listing) notFound();

  const requestedDuration = parseDuration(typeof sp.duration === "string" ? sp.duration : undefined);
  const duration = Math.max(requestedDuration, listing.minStayMonths) as typeof requestedDuration;
  const ref = typeof sp.ref === "string" ? sp.ref : "—";
  const neighbourhood = NEIGHBOURHOODS[listing.area];
  const moveIn = nextMonthLabel();

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-10">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <p className="text-sm font-medium text-emerald-800">Booking requested</p>
        <p className="mt-1 text-2xl font-semibold text-emerald-900">{ref}</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-neutral-400">Listing</dt>
          <dd className="font-medium text-neutral-800">{listing.name}</dd>
        </div>
        <div>
          <dt className="text-neutral-400">Neighbourhood</dt>
          <dd className="font-medium text-neutral-800">
            {neighbourhood.labelEn} ({neighbourhood.labelKo})
          </dd>
        </div>
        <div>
          <dt className="text-neutral-400">Stay length</dt>
          <dd className="font-medium text-neutral-800">
            {duration} month{duration > 1 ? "s" : ""}
          </dd>
        </div>
        <div>
          <dt className="text-neutral-400">Move-in month</dt>
          <dd className="font-medium text-neutral-800">{moveIn}</dd>
        </div>
      </dl>

      <div className="mt-8 space-y-4">
        <h2 className="text-sm font-semibold text-neutral-900">Cost breakdown</h2>
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-neutral-400 uppercase">KRW</p>
          <CostBreakdown listing={listing} duration={duration} currency="krw" />
        </div>
        <div>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase">AUD</p>
            <p className="text-xs text-neutral-400">Indicative — your card rate will differ.</p>
          </div>
          <CostBreakdown listing={listing} duration={duration} currency="aud" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-neutral-900">What happens next</h2>
        <ol className="mt-3 space-y-2 text-sm text-neutral-700">
          {NEXT_STEPS.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="font-semibold text-emerald-700">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 rounded-2xl border border-neutral-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-neutral-900">Arrival checklist</h2>
        <div className="mt-3">
          <ArrivalChecklist listing={listing} />
        </div>
      </div>

      <Link href="/" className="mt-8 block text-center text-sm text-neutral-500 hover:text-neutral-700">
        Start a new search
      </Link>
    </main>
  );
}
