import { NEIGHBOURHOODS } from "@/data/listings";
import DurationSegmentedControl from "@/components/DurationSegmentedControl";

export default function SearchPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-neutral-900">Find a stay in Seoul</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Co-living for foreign remote workers — full cost up front, no surprises at checkout.
        </p>

        <form action="/results" method="GET" className="mt-6 space-y-5">
          <div>
            <label htmlFor="area" className="block text-sm font-medium text-neutral-700">
              Neighbourhood
            </label>
            <select
              id="area"
              name="area"
              defaultValue="all"
              className="mt-1 block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-neutral-500 focus:outline-none"
            >
              <option value="all">All areas</option>
              {(Object.keys(NEIGHBOURHOODS) as (keyof typeof NEIGHBOURHOODS)[]).map((area) => (
                <option key={area} value={area}>
                  {NEIGHBOURHOODS[area].labelEn} ({NEIGHBOURHOODS[area].labelKo})
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-sm font-medium text-neutral-700">Stay length</span>
            <div className="mt-1">
              <DurationSegmentedControl defaultValue={1} />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-700 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
          >
            Search
          </button>
        </form>
      </div>
    </main>
  );
}
