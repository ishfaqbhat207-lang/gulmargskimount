import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MessageCircle, XCircle } from "lucide-react";
import { packages } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";
import {
  buildFaqSchema,
  buildPackageProductSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { MediaPanel } from "@/components/MediaPanel";
import { LivePackagePrice } from "@/components/LivePackagePrice";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CancellationPolicyCard } from "@/components/CancellationPolicyCard";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) return {};

  return buildPageMetadata({
    title: `${pkg.title} Package | Gulmarg Ski Mount Adventures`,
    description: pkg.summary,
    path: `/packages/${pkg.slug}`,
    ogImage: pkg.image || undefined,
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) notFound();

  const waHref = buildWhatsAppUrl(
    `Hi Gulmarg Ski Mount, I want to book or customise the "${pkg.title}" (${pkg.duration}) package.`
  );

  return (
    <>
      <JsonLd data={buildPackageProductSchema(pkg)} />
      {pkg.faqs.length > 0 && (
        <JsonLd
          data={buildFaqSchema(
            pkg.faqs.map((f, i) => ({ id: `${pkg.slug}-${i}`, ...f }))
          )}
        />
      )}

      <InnerPageHero
        eyebrow={`[ ${pkg.duration.toUpperCase()} · ${pkg.bestFor.toUpperCase()} ]`}
        title={pkg.title}
        description={pkg.summary}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Packages", path: "/packages" },
          { name: pkg.title, path: `/packages/${pkg.slug}` },
        ]}
      />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] bg-[#0A0A0A]">
              <MediaPanel
                image={pkg.image}
                alt={
                  pkg.imageAlt ||
                  `${pkg.title} in Gulmarg – Gulmarg Ski Mount Adventures`
                }
                iconName="Wind"
                width={1200}
                height={800}
                priority
                className="aspect-[16/10] w-full"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
                <p className="font-mono-label text-[11px] uppercase text-[#4B5563]">
                  Duration
                </p>
                <p className="mt-1 font-bold text-[#111418]">{pkg.duration}</p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
                <p className="font-mono-label text-[11px] uppercase text-[#4B5563]">
                  Best for
                </p>
                <p className="mt-1 font-bold text-[#111418]">{pkg.bestFor}</p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
                <p className="font-mono-label text-[11px] uppercase text-[#4B5563]">
                  Guiding
                </p>
                <p className="mt-1 font-bold text-[#111418]">
                  {pkg.instruction}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
                <p className="font-mono-label text-[11px] uppercase text-[#4B5563]">
                  Pricing
                </p>
                <p className="mt-1 font-bold text-[#C94112]">
                  <LivePackagePrice
                    slug={pkg.slug}
                    fallback={pkg.startingPrice}
                  />
                </p>
              </div>
            </div>

            {/* Day-by-day outline */}
            <div>
              <h2 className="font-heading text-2xl font-black text-[#111418]">
                Day-by-day outline
              </h2>
              <div className="mt-6 space-y-4">
                {pkg.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/60 p-5"
                  >
                    <p className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[#C94112]">
                      {step.day}
                    </p>
                    <h3 className="font-heading mt-1 text-lg font-extrabold text-[#111418]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="font-heading text-xl font-black text-[#111418]">
                  What&apos;s included
                </h2>
                <ul className="mt-4 space-y-3">
                  {pkg.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-sm text-[#111418]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="font-heading text-xl font-black text-[#111418]">
                  Not included
                </h2>
                <ul className="mt-4 space-y-3">
                  {pkg.exclusions.map((exc) => (
                    <li
                      key={exc}
                      className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                    >
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]"
                        aria-hidden="true"
                      />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Cancellation & Refund Policy */}
            <CancellationPolicyCard variant="full" />

            {/* Package FAQs */}
            {pkg.faqs.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl font-black text-[#111418]">
                  Package FAQs
                </h2>
                <div className="mt-4 space-y-3">
                  {pkg.faqs.map((item) => (
                    <div
                      key={item.question}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/60 p-5"
                    >
                      <h3 className="font-heading text-base font-extrabold text-[#111418]">
                        {item.question}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#053D1D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
              <Link
                href="/equipment-rental"
                className="inline-flex items-center gap-2 rounded-full border border-[#111418] px-6 py-3.5 text-sm font-bold text-[#111418] hover:bg-[#111418] hover:text-white"
              >
                <span>Need Equipment Rental?</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <EnquiryForm
                heading={`Book ${pkg.title}`}
                defaultSubject={
                  pkg.slug.includes("private")
                    ? "Private lessons"
                    : "Skiing package"
                }
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
