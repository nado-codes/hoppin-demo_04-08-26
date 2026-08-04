import type { Listing } from "@/data/listings";

export default function LocationBlock({ listing }: { listing: Listing }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="text-sm font-semibold text-neutral-900">Location</h2>
      <div className="mt-3 space-y-2 text-sm">
        <div>
          <p className="text-neutral-800">{listing.address.en}</p>
          <p className="text-neutral-500">{listing.address.ko}</p>
          <p className="mt-1 text-xs text-neutral-400">
            Korean address shown for delivery and taxis — they won&apos;t recognise the English form.
          </p>
        </div>
        <p className="text-neutral-500">
          {listing.station.name} station (Line {listing.station.lines.join(", ")}) · {listing.station.walkMinutes} min
          walk
        </p>
      </div>
    </div>
  );
}
