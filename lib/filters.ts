import { listings, NEIGHBOURHOODS, type Area, type Duration, type Listing } from "@/data/listings";

const VALID_AREAS = Object.keys(NEIGHBOURHOODS) as Area[];
const VALID_DURATIONS: Duration[] = [1, 3, 6];

export function parseArea(value: string | undefined): Area | "all" {
  if (value && VALID_AREAS.includes(value as Area)) return value as Area;
  return "all";
}

export function parseDuration(value: string | undefined): Duration {
  const parsed = Number(value) as Duration;
  return VALID_DURATIONS.includes(parsed) ? parsed : 1;
}

export function filterListings(area: Area | "all", duration: Duration): Listing[] {
  return listings.filter((listing) => {
    const areaMatch = area === "all" || listing.area === area;
    const durationMatch = listing.minStayMonths <= duration;
    return areaMatch && durationMatch;
  });
}
