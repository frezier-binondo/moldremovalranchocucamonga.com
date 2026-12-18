import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, ChevronRight, Clock } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { SITE } from "@/data/site";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion } from "@/components/MotionPrimitives";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  PhoneCtaBanner,
  SectionList,
} from "@/components/ContentBlocks";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedDate,
    author: { "@type": "Organization", name: SITE.brandName },
    publisher: { "@type": "Organization", name: SITE.brandName },
    image: `${SITE.domain}${post.heroImage.src}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-amber-300 underline underline-offset-4">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/blog" className="hover:text-amber-300 underline underline-offset-4">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-amber-300 font-semibold">{post.category}</span>
          </nav>

          <HeroMotion className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="rounded-full bg-teal-500/20 px-3 py-1 font-bold text-teal-300">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.publishedDate}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl leading-tight">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{post.excerpt}</p>
            <div className="pt-2">
              <CallNowButton variant="primary" showNumberBelow />
            </div>
          </HeroMotion>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <figure className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
          <img
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            className="h-64 w-full object-cover sm:h-96"
          />
        </figure>

        {/* KEY TAKEAWAYS */}
        <div className="rounded-3xl border border-teal-200 bg-teal-50/60 p-6">
          <h2 className="font-display text-lg font-extrabold text-slate-900 mb-3">
            Quick Takeaways for Rancho Cucamonga Property Owners
          </h2>
          <ul className="space-y-2.5">
            {post.keyTakeaways.map((kt, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-700 mt-0.5" aria-hidden="true" />
                <span>{kt}</span>
              </li>
            ))}
          </ul>
        </div>

        <SectionList sections={post.sections} />

        <CallerReadyBox />

        <AuthorityExternalCard authorityKey={post.externalAuthorityKey} />

        {/* MORE ARTICLES */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              More Mold Removal Guides
            </h2>
            <Link href="/blog" className="body-link text-sm inline-flex items-center gap-1">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Articles</span>
            </Link>
          </div>
          <div className="space-y-3">
            {otherPosts.map((other) => (
              <div key={other.slug} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                <Link href={`/blog/${other.slug}`} className="body-link text-sm">
                  {other.title}
                </Link>
                <p className="mt-1 text-xs text-slate-600">{other.excerpt}</p>
              </div>
            ))}
          </div>
        </section>

        <PhoneCtaBanner />
      </div>
    </>
  );
}
