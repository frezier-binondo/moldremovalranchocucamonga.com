import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Home,
  MapPin,
} from "lucide-react";
import { LOCATIONS, getLocationBySlug } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion, Reveal } from "@/components/MotionPrimitives";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  PhoneCtaBanner,
  SectionList,
} from "@/components/ContentBlocks";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const nearbyLocations = loc.nearbyLocationSlugs
    .map((s) => getLocationBySlug(s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE.domain}/locations` },
        {
          "@type": "ListItem",
          position: 3,
          name: `${loc.city}, ${loc.state}`,
          item: `${SITE.domain}/locations/${loc.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Mold Removal & Remediation in ${loc.city}, ${loc.state}`,
      description: loc.metaDescription,
      areaServed: `${loc.city}, ${loc.state}`,
      provider: {
        "@type": "HomeAndConstructionBusiness",
        name: SITE.brandName,
        telephone: SITE.phoneRaw,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: loc.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* HERO */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-amber-300 underline underline-offset-4">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/locations" className="hover:text-amber-300 underline underline-offset-4">
              All Service Areas
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-amber-300 font-semibold">
              {loc.city}, {loc.state}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <HeroMotion className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{loc.heroBadge}</span>
              </div>
              <h1 className="font-display text-3xl font-extrabold sm:text-5xl leading-tight">
                {loc.h1}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">{loc.heroIntro}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-amber-300">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>{loc.responseTime}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{loc.distanceFromBase}</span>
                </span>
              </div>

              <div className="pt-2">
                <CallNowButton variant="primary" showNumberBelow />
              </div>
            </HeroMotion>

            <HeroMotion delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
                <img
                  src={loc.heroImage.src}
                  alt={loc.heroImage.alt}
                  className="h-72 w-full object-cover sm:h-88"
                />
                <div className="border-t border-slate-800 bg-slate-900 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-2">
                    {loc.city} Neighborhoods Served Daily
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {loc.neighborhoods.map((nb) => (
                      <span
                        key={nb}
                        className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {nb}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </HeroMotion>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {/* LOCAL RESIDENTIAL & COMMERCIAL CONTEXT SUMMARY */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Home className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                Residential Mold Context in {loc.city}, {loc.state}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{loc.housingAngle}</p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                Commercial Mold Context in {loc.city}, {loc.state}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{loc.commercialAngle}</p>
            </div>
          </Reveal>
        </section>

        {/* COMMON LOCAL MOLD CAUSES */}
        <Reveal>
          <section className="rounded-3xl border border-teal-200 bg-teal-50/50 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              5 Most Common Mold Causes We Inspect in {loc.city}, {loc.state}
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {loc.commonCauses.map((cause, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-white p-4 text-sm leading-relaxed text-slate-800"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-700 mt-0.5" aria-hidden="true" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* LONG-FORM CITY-SPECIFIC CONTENT SECTIONS */}
        <SectionList sections={loc.sections} />

        {/* LOCAL CASE SCENARIOS */}
        <section>
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl mb-6">
              Recent {loc.city} Mold Remediation Project Scenarios
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {loc.localCaseStudies.map((cs, idx) => (
              <Reveal key={cs.neighborhood} delay={idx * 0.05}>
                <article className="h-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                      {cs.neighborhood}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{cs.propertyType}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-teal-800">
                      The Moisture &amp; Mold Problem
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">{cs.problem}</p>
                  </div>
                  <div className="border-t border-slate-100 pt-3">
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-emerald-700">
                      Controlled Resolution
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">{cs.resolution}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ALL 9 SERVICES AVAILABLE IN THIS CITY */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Complete Mold Services Available in {loc.city}, {loc.state}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Explore our core{" "}
            <Link href="/services" className="body-link">
              mold removal services
            </Link>{" "}
            or jump directly to any specialized service dispatched to {loc.city}:
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-teal-800 hover:bg-amber-50 transition-colors"
              >
                <span className="underline decoration-amber-500 underline-offset-4">
                  {svc.name} in {loc.city}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        {/* CALLER READY BOX */}
        <CallerReadyBox />

        {/* NEARBY LOCATIONS CROSS-LINKS */}
        <section className="rounded-3xl border border-slate-200 bg-slate-100/70 p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-slate-900">
            Nearby Inland Empire Cities We Also Serve
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Browse nearby local pages or view our complete{" "}
            <Link href="/locations" className="body-link">
              all service areas
            </Link>{" "}
            hub:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/" className="body-link text-sm">
              Mold Removal in Rancho Cucamonga, CA
            </Link>
            {nearbyLocations.map((nb) => (
              <Link key={nb.slug} href={`/locations/${nb.slug}`} className="body-link text-sm">
                Mold Removal in {nb.city}, {nb.state}
              </Link>
            ))}
          </div>
        </section>

        {/* CITY FAQS */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl mb-6">
            {loc.city}, {loc.state} Mold Removal FAQs
          </h2>
          <FaqAccordion items={loc.faqs} />
        </section>

        <AuthorityExternalCard authorityKey={loc.externalAuthorityKey} />

        <PhoneCtaBanner
          heading={`Need Fast Mold Removal in ${loc.city}, ${loc.state}?`}
          description={`Our local crew reaches ${loc.city} (${loc.zipCodes.join(", ")}) rapidly from Rancho Cucamonga. Tap Call Now for plain-English guidance and same-day dispatch—no forms.`}
        />
      </div>
    </>
  );
}
