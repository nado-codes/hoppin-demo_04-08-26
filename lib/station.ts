import type { Listing } from "@/data/listings";

export function formatStation(station: Listing["station"]): string {
  const exitPart = station.exit ? `Exit ${station.exit} · ` : "";
  return `${station.name} (Line ${station.lines.join(", ")}) · ${exitPart}${station.walkMinutes} min walk`;
}
