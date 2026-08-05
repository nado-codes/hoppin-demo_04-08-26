import type { Listing } from "@/data/listings";

function items(listing: Listing) {
  const { beforeYouBook } = listing;
  return [
    {
      label: "Korean guarantor required?",
      detail: beforeYouBook.guarantorRequired ? "Yes, required" : "No, not required",
    },
    {
      label: "Can I rent without an ARC?",
      detail: beforeYouBook.arcRequired
        ? "No — an Alien Registration Card is required"
        : "Yes — no ARC needed to book. Only basic personal details are required.",
    },
    { label: "Minimum stay", detail: "1 week" },
    { label: "Utilities", detail: "Included in the coliving fee" },
    {
      label: "Coworking membership",
      detail: beforeYouBook.coworkingMembershipIncluded
        ? "Included"
        : beforeYouBook.coworkingAvailableSpaces
          ? `Not included in room rates — ${beforeYouBook.coworkingAvailableSpaces} are available to residents.`
          : "Not included in room rates",
    },
    {
      label: "Luggage storage on early arrival",
      detail: beforeYouBook.luggageStorageAvailable ? "Available" : "Not available",
    },
    // Check-in/check-out omitted entirely where unverified, rather than shown as a guess.
    ...(beforeYouBook.checkInTime ? [{ label: "Check-in", detail: beforeYouBook.checkInTime }] : []),
    ...(beforeYouBook.checkOutTime ? [{ label: "Check-out", detail: beforeYouBook.checkOutTime }] : []),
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
    </div>
  );
}
