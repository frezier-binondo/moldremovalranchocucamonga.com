export const SITE = {
  brandName: "Crown Concrete Contractor Schertz",
  tagline: "Rancho Cucamonga Mold Removal & Remediation Specialists",
  domain: "https://moldremovalranchocucamonga.com",
  phoneRaw: "+17262689261",
  phoneDisplay: "+1 (726) 268-9261",
  phoneHref: "tel:+17262689261",
  ctaLabel: "Call Now",
  city: "Rancho Cucamonga, CA",
  county: "San Bernardino County",
  region: "Inland Empire",
  hours: "Open 24/7 for Emergency Dispatch & Phone Estimates",
  mapShareUrl: "https://maps.app.goo.gl/Kej9gPHJQVbkHLSc8",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Rancho+Cucamonga,+CA+91730&t=&z=12&ie=UTF8&iwloc=&output=embed",
  serviceZipCodes: ["91701", "91729", "91730", "91737", "91739"],
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
] as const;

export interface ExternalRef {
  label: string;
  href: string;
  note: string;
}

export const EXTERNAL_AUTHORITIES = {
  epaGuide: {
    label: "EPA — A Brief Guide to Mold, Moisture and Your Home",
    href: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
    note: "Official U.S. Environmental Protection Agency residential moisture and mold cleanup guidance.",
  },
  epaCommercial: {
    label: "EPA — Mold Remediation in Schools and Commercial Buildings",
    href: "https://www.epa.gov/mold/mold-remediation-schools-and-commercial-buildings-guide-chapter-1",
    note: "Federal containment, personal protective equipment, and remediation guidelines for larger spaces.",
  },
  cdcMold: {
    label: "CDC — Mold and Your Health",
    href: "https://www.cdc.gov/mold-health/",
    note: "Centers for Disease Control and Prevention overview of indoor mold exposure and safe cleanup.",
  },
  iicrc: {
    label: "IICRC — S520 Mold Remediation Standards",
    href: "https://www.iicrc.org",
    note: "Institute of Inspection Cleaning and Restoration Certification industry standards.",
  },
  cslb: {
    label: "CSLB — Check a California Contractor's License",
    href: "https://www.cslb.ca.gov",
    note: "California Contractors State License Board public verification portal.",
  },
  aiha: {
    label: "AIHA — American Industrial Hygiene Association",
    href: "https://www.aiha.org",
    note: "Industrial hygiene and indoor air quality assessment guidance.",
  },
} as const;

export const CALLER_READY_CHECKLIST = [
  {
    title: "Exact room or area affected",
    detail:
      "Note whether the growth or odor is in a bathroom, kitchen cabinet, ceiling, attic, garage, crawl space, or commercial suite.",
  },
  {
    title: "Approximate visible patch size",
    detail:
      "Tell us if the visible discoloration is smaller than a dinner plate, roughly 3x3 feet (about 10 sq ft), or spread across multiple walls.",
  },
  {
    title: "Known leak or water history",
    detail:
      "Share when the pipe leak, roof drip, slab moisture, or appliance overflow occurred and whether the water source is currently shut off.",
  },
  {
    title: "Property type and city",
    detail:
      "Confirm whether the site is a single-family home, condo/HOA unit, rental, or commercial facility, along with your neighborhood or ZIP code.",
  },
  {
    title: "Occupant sensitivities & access",
    detail:
      "Let our dispatcher know if infants, seniors, or asthma-sensitive occupants are present, or if after-hours commercial scheduling is needed.",
  },
] as const;
