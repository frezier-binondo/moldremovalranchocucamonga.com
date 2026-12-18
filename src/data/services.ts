import { SERVICES_HUB_CONTENT, SERVICES_HUB_META, SERVICES_PART_1 } from "./services-part1";
import { SERVICES_PART_2 } from "./services-part2";
import type { ServiceItem } from "./types";

export { SERVICES_HUB_CONTENT, SERVICES_HUB_META };

export const SERVICES: ServiceItem[] = [...SERVICES_PART_1, ...SERVICES_PART_2];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
