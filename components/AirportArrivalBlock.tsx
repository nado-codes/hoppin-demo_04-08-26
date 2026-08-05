import type { AirportRoute } from "@/data/listings";

export default function AirportArrivalBlock({ routes }: { routes: AirportRoute[] }) {
  const froms = [...new Set(routes.map((route) => route.from))];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="text-sm font-semibold text-neutral-900">Getting here from the airport</h2>
      <div className="mt-3 space-y-4">
        {froms.map((from) => (
          <div key={from}>
            <p className="text-sm font-medium text-neutral-800">From {from}</p>
            <dl className="mt-1 space-y-1">
              {routes
                .filter((route) => route.from === from)
                .map((route) => (
                  <div key={route.method} className="flex flex-col gap-0.5 text-sm sm:flex-row sm:gap-3">
                    <dt className="shrink-0 text-neutral-500 sm:w-16">{route.method}</dt>
                    <dd className="text-neutral-700">
                      {route.directions}{" "}
                      <span className="text-neutral-400">({route.totalTime})</span>
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
