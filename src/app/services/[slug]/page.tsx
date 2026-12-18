import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, ChevronRight, MapPin } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getLocationBySlug } from "@/data/locations";
import { SITE } from "@/data/site";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion, Reveal } from "@/components/MotionPrimitives";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  PhoneCtaBanner,
  ProcessStepsSection,
  SectionList,
} from "@/components/ContentBlocks";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = service.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedLocations = service.relatedLocationSlugs
    .map((l) => getLocationBySlug(l))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.domain}/services` },
        {
          "@type": "ListItem",
          position: 3,
          name: service.name,
          item: `${SITE.domain}/services/${service.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.h1,
      description: service.metaDescription,
      areaServed: "Rancho Cucamonga, CA",
      provider: {
        "@type": "HomeAndConstructionBusiness",
        name: SITE.brandName,
        telephone: SITE.phoneRaw,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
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
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-amber-300 underline underline-offset-4">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/services" className="hover:text-amber-300 underline underline-offset-4">
              Mold Removal Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-amber-300 font-semibold">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <HeroMotion className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center rounded-full bg-teal-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
                {service.heroBadge}
              </span>
              <h1 className="font-display text-3xl font-extrabold sm:text-5xl leading-tight">
                {service.h1}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                {service.heroIntro}
              </p>
              <div className="pt-2">
                <CallNowButton variant="primary" showNumberBelow />
              </div>
            </HeroMotion>

            <HeroMotion delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
                <img
                  src={service.heroImage.src}
                  alt={service.heroImage.alt}
                  className="h-72 w-full object-cover sm:h-88"
                />
              </div>
            </HeroMotion>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {/* WHEN PROFESSIONAL HELP IS NEEDED */}
        <Reveal>
          <section className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider mb-2">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <span>When Professional Help Is Needed</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              Clear Signs You Should Call a {service.shortName} Specialist Right Away
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {service.whenProNeeded.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-white p-4 text-sm leading-relaxed text-slate-800"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-extrabold text-slate-950">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* STEP-BY-STEP PROTOCOL */}
        <ProcessStepsSection
          title={`Our ${service.name} Process in Rancho Cucamonga`}
          steps={service.processSteps}
        />

        {/* LONG-FORM LOCAL CONTENT SECTIONS */}
        <SectionList sections={service.sections} />

        {/* WHAT CALLERS SHOULD HAVE READY */}
        <CallerReadyBox customNotes={service.callerReadyNotes} />

        {/* INTERNAL SILO CROSS-LINKS: RELATED SERVICES + NEARBY LOCATIONS */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Related Mold Services in Rancho Cucamonga
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Return to our core{" "}
              <Link href="/services" className="body-link">
                mold removal services
              </Link>{" "}
              pillar or explore closely connected services:
            </p>
            <div className="mt-4 space-y-3">
              {relatedServices.map((rel) => (
                <div
                  key={rel.slug}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
                >
                  <Link href={`/services/${rel.slug}`} className="body-link text-sm">
                    {rel.name} in Rancho Cucamonga
                  </Link>
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Nearby Markets Served for {service.shortName}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              View all{" "}
              <Link href="/locations" className="body-link">
                Inland Empire service areas
              </Link>{" "}
              or jump to a dedicated nearby city hub:
            </p>
            <div className="mt-4 space-y-3">
              {relatedLocations.map((loc) => (
                <div
                  key={loc.slug}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                    <Link href={`/locations/${loc.slug}`} className="body-link text-sm">
                      {service.name} near {loc.city}, {loc.state}
                    </Link>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{loc.responseTime.split(" ")[0]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICE FAQS */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl mb-6">
            {service.name} Frequently Asked Questions
          </h2>
          <FaqAccordion items={service.faqs} />
        </section>

        <AuthorityExternalCard authorityKey={service.externalAuthorityKey} />

        <PhoneCtaBanner
          heading={`Need ${service.name} in Rancho Cucamonga Today?`}
          description="Call directly for plain-English guidance, immediate containment precautions, and fast local dispatch—no web forms."
        />
      </div>
    </>
  );
}
