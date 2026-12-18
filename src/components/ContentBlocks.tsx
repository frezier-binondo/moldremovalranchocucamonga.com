import React from "react";
import { AlertTriangle, CheckCircle2, ClipboardList, ExternalLink, PhoneCall, ShieldCheck } from "lucide-react";
import { CALLER_READY_CHECKLIST, EXTERNAL_AUTHORITIES, SITE } from "@/data/site";
import type { ContentSection, ProcessStep } from "@/data/types";
import { RichText } from "./RichText";
import { CallNowButton } from "./CallNowButton";
import { Reveal } from "./MotionPrimitives";

export function SectionList({
  sections,
  alternating = false,
}: {
  sections: ContentSection[];
  alternating?: boolean;
}) {
  return (
    <div className="space-y-14">
      {sections.map((section, idx) => {
        const imageOnRight = alternating && idx % 2 === 1;
        return (
          <Reveal key={section.id} delay={0.04}>
            <article
              id={section.id}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-9"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl mb-6">
                {section.heading}
              </h2>

              {alternating && section.image ? (
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
                  <figure
                    className={`overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-5 lg:sticky lg:top-28 ${
                      imageOnRight ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      loading={idx === 0 ? "eager" : "lazy"}
                      className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    />
                    {section.image.caption && (
                      <figcaption className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-600">
                        {section.image.caption}
                      </figcaption>
                    )}
                  </figure>

                  <div
                    className={`space-y-4 text-base leading-8 text-slate-700 lg:col-span-7 ${
                      imageOnRight ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {section.paragraphs.map((para, pIdx) => (
                      <RichText key={pIdx} text={para} />
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {section.image && (
                    <figure className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                      <img
                        src={section.image.src}
                        alt={section.image.alt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        className="h-64 w-full object-cover sm:h-80 transition-transform duration-500 hover:scale-[1.02]"
                      />
                      {section.image.caption && (
                        <figcaption className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-600">
                          {section.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  <div className="space-y-4 text-base leading-8 text-slate-700">
                    {section.paragraphs.map((para, pIdx) => (
                      <RichText key={pIdx} text={para} />
                    ))}
                  </div>
                </>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/50 p-4 text-sm leading-relaxed text-slate-800"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-700 mt-0.5" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.callout && (
                <div className="mt-6 rounded-2xl border-l-4 border-amber-500 bg-amber-50/90 p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {section.callout.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-800">
                        {section.callout.text}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

export function ProcessStepsSection({
  title,
  subtitle,
  steps,
}: {
  title: string;
  subtitle?: string;
  steps: ProcessStep[];
}) {
  return (
    <Reveal>
      <section className="rounded-3xl bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-12 shadow-xl">
        <div className="max-w-3xl mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Step-by-Step Controlled Protocol</span>
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {title}
          </h2>
          {subtitle && <p className="mt-2 text-sm text-slate-300 leading-relaxed">{subtitle}</p>}
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.step}
              className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 transition-colors hover:border-teal-500/60"
            >
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 font-display text-sm font-extrabold text-white shadow-md">
                {step.step}
              </div>
              <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </Reveal>
  );
}

export function CallerReadyBox({ customNotes }: { customNotes?: string[] }) {
  return (
    <Reveal>
      <section className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50 via-white to-amber-50/50 p-6 sm:p-9 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phone-Only Dispatch — No Web Forms</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              What to Have Ready Before You Call Us
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              Speaking directly with our local Rancho Cucamonga coordinator takes under three minutes and gives you
              immediate safety precautions. Having these quick details handy helps us give accurate ballpark guidance
              on your first call:
            </p>
          </div>
          <div className="shrink-0">
            <CallNowButton variant="primary" />
          </div>
        </div>

        {customNotes && customNotes.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {customNotes.map((note, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-800 shadow-2xs"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{note}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CALLER_READY_CHECKLIST.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-700 text-xs font-extrabold text-white">
                  {idx + 1}
                </span>
                <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </Reveal>
  );
}

export function AuthorityExternalCard({
  authorityKey,
}: {
  authorityKey: keyof typeof EXTERNAL_AUTHORITIES;
}) {
  const ref = EXTERNAL_AUTHORITIES[authorityKey];
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
          Verified Public Health &amp; Industry Reference
        </p>
        <p className="mt-1 text-sm text-slate-700">{ref.note}</p>
      </div>
      <a
        href={ref.href}
        target="_blank"
        rel="noopener noreferrer"
        className="body-link shrink-0 inline-flex items-center gap-1.5 text-sm"
      >
        <span>{ref.label}</span>
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}

export function PhoneCtaBanner({
  heading = "Speak Directly With a Rancho Cucamonga Mold Specialist Today",
  description = "No slow web forms, no automated waiting queues. Call now for plain-English guidance, immediate room-isolation tips, and fast local dispatch across Rancho Cucamonga and nearby Inland Empire cities.",
}: {
  heading?: string;
  description?: string;
}) {
  return (
    <Reveal>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 px-6 py-10 text-white shadow-2xl sm:px-12 sm:py-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 ring-1 ring-white/15">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phone-Only Direct Dispatch • 24/7 Local Line</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-4xl leading-tight">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{description}</p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
            <CallNowButton variant="primary" />
            <span className="text-xs font-semibold text-teal-200">
              Direct Rancho Cucamonga Line — Zero Forms
            </span>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
