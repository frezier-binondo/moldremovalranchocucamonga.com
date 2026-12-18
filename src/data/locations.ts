import { LOCATIONS_HUB_CONTENT, LOCATIONS_HUB_META, LOCATIONS_PART_1 } from "./locations-hub";
import { LOCATIONS_PART_2 } from "./locations-cities2";
import type { LocationItem } from "./types";

export { LOCATIONS_HUB_CONTENT, LOCATIONS_HUB_META };

export const LOCATIONS: LocationItem[] = [...LOCATIONS_PART_1, ...LOCATIONS_PART_2];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
