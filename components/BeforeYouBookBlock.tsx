import type { Listing } from "@/data/listings";

function items(listing: Listing) {
  const { beforeYouBook } = listing;
  return [
    { label: "Passport", detail: beforeYouBook.passportRequired ? "Required at check-in" : "Not required" },
    {
      label: "ARC (Alien Registration Card)",
      detail: beforeYouBook.arcRequired
        ? "Required"
        : "Not required — bookable on a tourist or working-holiday entry",
    },
    {
      label: "Korean phone number",
      detail: beforeYouBook.koreanPhoneRequired ? "Required to book" : "Not required to book",
    },
    // TODO(nathan): confirm this is accurate per listing — SPEC.md flags this as a guess, not verified.
    {
      label: "Foreign cards",
      detail: beforeYouBook.foreignCardsAccepted
        ? "Accepted"
        : "Not accepted — bring cash or a Korean-issued card",
    },
  ];
}

export function ArrivalChecklist({ listing }: { listing: Listing }) {
  return (
    <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700">
      {items(listing).map((item) => (
        <li key={item.label}>
          {item.label}: {item.detail}
        </li>
      ))}
      {listing.beforeYouBook.whatToBring.map((thing) => (
        <li key={thing}>{thing}</li>
      ))}
    </ul>
  );
}

export default function BeforeYouBookBlock({ listing }: { listing: Listing }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="text-sm font-semibold text-neutral-900">Before you book</h2>
      <dl className="mt-3 space-y-2 text-sm">
        {items(listing).map((item) => (
          <div key={item.label} className="flex justify-between gap-4">
            <dt className="text-neutral-500">{item.label}</dt>
            <dd className="text-right font-medium text-neutral-800">{item.detail}</dd>
          </div>
        ))}
      </dl>
      {/* TODO(nathan): replace with the thing genuinely missing when you booked in Seoul — see SPEC.md "Open items for Nathan". */}
      <div className="mt-4 border-t border-neutral-100 pt-4">
        <p className="text-sm text-neutral-500">What to bring on arrival</p>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-neutral-700">
          {listing.beforeYouBook.whatToBring.map((thing) => (
            <li key={thing}>{thing}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
