"use client";

import Link from "next/link";
import { ArrowRight, Phone, Tag } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { formatINR, useLivePackages } from "@/lib/adminStore";
import { MediaPanel } from "@/components/MediaPanel";
import { Reveal } from "@/components/MotionPrimitives";
import { PackagesTabs } from "./PackagesFilterShell";
import { PackagesSliderNav } from "./PackagesSliderControls";

export function PackagesSection() {
  const packages = useLivePackages();

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="cv-section bg-[#F6F7F9] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                (02) PACKAGES
              </p>
              <h2
                id="packages-heading"
                className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
              >
                Find the right package
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
              <PackagesTabs />
              <PackagesSliderNav />
            </div>
          </div>
        </Reveal>

        {/* Horizontal Packages Slider */}
        <div
          id="packages-slider-track"
          role="region"
          aria-label="Packages carousel"
          className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {packages.map((pkg) => {
            const hasDiscount =
              typeof pkg.price === "number" &&
              typeof pkg.oldPrice === "number" &&
              pkg.oldPrice > pkg.price;
            const saveAmount = hasDiscount
              ? pkg.oldPrice! - pkg.price!
              : 0;

            const whatsappHref = buildWhatsAppUrl(
              `Hi, I want details about the ${pkg.title}`
            );

            const visibleHighlights = pkg.highlights.slice(0, 3);
            const extraCount = pkg.highlights.length - visibleHighlights.length;

            return (
              <div
                key={pkg.slug}
                data-package-category={pkg.category}
                className="flex w-[84vw] max-w-[400px] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              >
                <article className="group flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-[rgba(242,85,29,0.4)] bg-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-10px_rgba(10,10,10,0.14)]">
                  {/* 1. IMAGE (top) */}
                  <Link
                    href={`/packages/${pkg.slug}`}
                    prefetch={false}
                    className="relative block h-[180px] w-full shrink-0 overflow-hidden rounded-t-[14px] bg-[#0A0A0A] sm:h-[215px]"
                  >
                    <MediaPanel
                      image={pkg.image}
                      alt={
                        pkg.imageAlt ||
                        `${pkg.title} in Gulmarg – Gulmarg Ski Mount Adventures`
                      }
                      iconName="Wind"
                      width={900}
                      height={600}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />

                    {(hasDiscount || pkg.popular) && (
                      <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
                        {hasDiscount && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#0B1B2B]/85 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
                            <Tag className="h-3 w-3" aria-hidden="true" />
                            <span>Save ₹{formatINR(saveAmount)}</span>
                          </span>
                        )}
                        {pkg.popular && (
                          <span className="rounded-full bg-[#F2551D] px-2.5 py-0.5 text-[11px] font-bold text-[#0A0A0A]">
                            Popular
                          </span>
                        )}
                      </div>
                    )}
                  </Link>

                  {/* 2. BODY (padding 16px) */}
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[12px] font-medium text-[#6B7280]">
                      {pkg.duration}
                    </p>

                    <h3 className="font-heading mt-1 line-clamp-2 text-[16px] font-semibold leading-[1.35] text-[#111418]">
                      <Link
                        href={`/packages/${pkg.slug}`}
                        prefetch={false}
                        className="transition-colors hover:text-[#C94112]"
                      >
                        {pkg.title}
                      </Link>
                    </h3>

                    {/* Highlights chip */}
                    <div className="mt-3 flex items-center justify-between gap-2 rounded-[8px] bg-[#F6F4F1] px-3 py-2 text-[12px] text-[#111418]">
                      <span className="truncate font-semibold">
                        {visibleHighlights.join(" · ")}
                      </span>
                      {extraCount > 0 && (
                        <span className="shrink-0 font-bold text-[#C94112]">
                          +{extraCount}
                        </span>
                      )}
                    </div>

                    {/* 3. PRICE */}
                    <div className="mt-3.5 mb-3.5">
                      {typeof pkg.price === "number" ? (
                        <>
                          {hasDiscount && (
                            <div className="mb-1 flex items-center gap-2">
                              <span className="text-[12px] text-[#6B7280] line-through">
                                INR {formatINR(pkg.oldPrice!)}
                              </span>
                              <span className="rounded bg-[#E7F8EE] px-2 py-0.5 text-[11px] font-bold text-[#16A34A]">
                                SAVE ₹{formatINR(saveAmount)}
                              </span>
                            </div>
                          )}
                          <p className="text-[20px] font-bold leading-tight text-[#111418]">
                            INR {formatINR(pkg.price)}{" "}
                            <span className="text-[12px] font-normal text-[#6B7280]">
                              / Person
                            </span>
                          </p>
                        </>
                      ) : (
                        <p className="text-[16px] font-bold text-[#111418]">
                          Price on request
                        </p>
                      )}
                    </div>

                    {/* 4. COMPACT UNIQUE BUTTONS (bottom row) */}
                    <div className="mt-auto flex items-center gap-2">
                      <a
                        href={siteConfig.contact.telHref}
                        aria-label={`Call ${siteConfig.contact.phoneDisplay} about ${pkg.title}`}
                        className="btn-sport inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#F2551D] bg-white text-[#F2551D] transition-colors hover:bg-[#F2551D]/10"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background:
                            "linear-gradient(90deg,#F2551D,#FF7A2F)",
                        }}
                        className="btn-lift btn-sport inline-flex h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[8px] px-3.5 text-[13px] font-bold tracking-[0.4px] text-white"
                      >
                        <span>Request Callback</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Compare our packages table */}
        <Reveal delay={0.12}>
          <div className="mt-10 rounded-[20px] border border-[#E5E7EB] bg-white p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-[#111418]">
                  Compare our packages
                </h3>
                <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
                  Prices vary by season, group size and dates.
                </p>
              </div>
              <Link
                href="/packages"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C94112] hover:underline sm:text-sm"
              >
                <span>See all package details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="bg-[#0A0A0A] text-white">
                    <th className="rounded-tl-xl px-4 py-3 font-semibold">
                      Package
                    </th>
                    <th className="px-4 py-3 font-semibold">Best for</th>
                    <th className="px-4 py-3 font-semibold">Duration</th>
                    <th className="px-4 py-3 font-semibold">
                      Instruction / guiding
                    </th>
                    <th className="rounded-tr-xl px-4 py-3 font-semibold">
                      Starting price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {packages.map((pkg, idx) => (
                    <tr
                      key={pkg.slug}
                      className={idx % 2 === 1 ? "bg-[#F6F7F9]/70" : "bg-white"}
                    >
                      <td className="px-4 py-3 font-semibold text-[#111418]">
                        <Link
                          href={`/packages/${pkg.slug}`}
                          prefetch={false}
                          className="hover:text-[#C94112]"
                        >
                          {pkg.title}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-[#4B5563]">
                        {pkg.bestFor}
                      </td>
                      <td className="font-mono-label px-4 py-3 text-xs font-medium text-[#111418]">
                        {pkg.duration}
                      </td>
                      <td className="px-4 py-3 text-[#4B5563]">
                        {pkg.instruction}
                      </td>
                      <td className="font-mono-label px-4 py-3 text-xs font-semibold text-[#C94112]">
                        {typeof pkg.price === "number"
                          ? `INR ${formatINR(pkg.price)}`
                          : pkg.startingPrice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
