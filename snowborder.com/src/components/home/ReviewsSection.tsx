"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquarePlus, ShieldCheck, ThumbsUp } from "lucide-react";
import {
  computeReviewStats,
  type ReviewCategory,
} from "@/data/reviews";
import { useLiveReviews } from "@/lib/reviewsStore";
import { Reveal } from "@/components/MotionPrimitives";
import { ReviewCard, StarRating } from "@/components/ReviewCard";

type HomeFilter = "featured" | ReviewCategory;

const HOME_FILTERS: { value: HomeFilter; label: string }[] = [
  { value: "featured", label: "Top Stories" },
  { value: "skiing", label: "Skiing Courses" },
  { value: "snowboarding", label: "Snowboarding" },
  { value: "family", label: "Families" },
  { value: "powder", label: "Powder & Backcountry" },
  { value: "summer", label: "Summer Treks" },
];

export function ReviewsSection() {
  const allReviews = useLiveReviews();
  const [activeFilter, setActiveFilter] = useState<HomeFilter>("featured");

  const stats = useMemo(() => computeReviewStats(allReviews), [allReviews]);

  const visibleReviews = useMemo(() => {
    if (activeFilter === "featured") {
      const featured = allReviews.filter((r) => r.featured || r.isUserSubmitted);
      return featured.slice(0, 6);
    }
    return allReviews.filter((r) => r.category === activeFilter).slice(0, 6);
  }, [allReviews, activeFilter]);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="cv-section border-y border-white/10 bg-[#0A0A0A] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
                (08) CUSTOMER REVIEWS · VERIFIED GUEST STORIES
              </p>
              <h2
                id="reviews-heading"
                className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[36px]"
              >
                Trusted by skiers, riders &amp; families
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Real stories from first-time learners, international powder
                skiers, families, and summer trekkers who explored Gulmarg with
                our local team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/reviews"
                className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-4 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
              >
                <span>View All {stats.totalCount} Reviews</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/reviews#write-review"
                className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Write a Review</span>
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Rating Summary Strip */}
        <Reveal delay={0.05}>
          <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/12 bg-[#141414] p-4 sm:grid-cols-3 sm:p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#F2551D]/40 bg-[#F2551D]/15">
                <span className="font-heading text-2xl font-extrabold text-[#F2551D]">
                  {stats.averageRating.toFixed(1)}
                </span>
              </div>
              <div>
                <StarRating rating={stats.averageRating} size="md" />
                <p className="mt-1 text-xs font-semibold text-white">
                  Excellent · {stats.totalCount} Verified Reviews
                </p>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-white/55">
                  WINTER &amp; SUMMER EXPERIENCES
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-white/10 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#4ADE80]">
                <ThumbsUp className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-lg font-extrabold text-white">
                  {stats.recommendPercent}% Recommend Us
                </p>
                <p className="text-xs text-white/65">
                  Beginners, families &amp; backcountry riders
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-white/10 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2551D]/15 text-[#F2551D]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-lg font-extrabold text-white">
                  100% Local Gulmarg Team
                </p>
                <p className="text-xs text-white/65">
                  National Ski Players &amp; Former IISM Coaches
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quick Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter customer reviews by experience"
          className="mt-5 flex flex-wrap items-center gap-1.5"
        >
          {HOME_FILTERS.map((tab) => {
            const isSelected = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.value)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isSelected
                    ? "border-[#F2551D] bg-[#F2551D] text-[#0A0A0A]"
                    : "border-white/15 bg-[#141414] text-white/80 hover:border-[#F2551D]/60 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Reviews Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              variant="dark"
              clampQuote
            />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/12 bg-gradient-to-r from-[#171717] to-[#111111] p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
              RIDDEN WITH US IN GULMARG?
            </p>
            <h3 className="font-heading mt-0.5 text-lg font-extrabold text-white">
              Explore all guest stories or share your own experience
            </h3>
            <p className="mt-0.5 text-xs text-white/70">
              Filter by course type, instructor, or season on our dedicated
              Customer Reviews page.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/reviews"
              className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-4 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
            >
              <span>Read All Reviews</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/reviews#write-review"
              className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
            >
              <span>Share Your Review</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
