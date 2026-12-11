"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MessageSquarePlus,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  ThumbsUp,
} from "lucide-react";
import {
  computeReviewStats,
  RATING_PILLARS,
  REVIEW_CATEGORIES,
  type CustomerReview,
  type ReviewCategory,
} from "@/data/reviews";
import { teamMembers } from "@/data/team";
import { buildWhatsAppUrl } from "@/data/site";
import { addSubmittedReview, useLiveReviews } from "@/lib/reviewsStore";
import { ReviewCard, StarRating } from "@/components/ReviewCard";

type SortMode = "featured" | "recent" | "highest";

const EXPERIENCE_OPTIONS: { label: string; category: ReviewCategory }[] = [
  { label: "7-Day Group Beginner Ski Course", category: "skiing" },
  { label: "Private Ski Coaching", category: "skiing" },
  { label: "Winter 2026–27 Snow Skiing Course", category: "skiing" },
  { label: "Group Snowboard Course", category: "snowboarding" },
  { label: "Private Snowboard Coaching", category: "snowboarding" },
  { label: "Family Ski & Snowboard Holiday", category: "family" },
  { label: "Gulmarg Powder Week", category: "powder" },
  { label: "Backcountry Ski Expedition", category: "powder" },
  { label: "Himalayan Trekking & Meadow Camping", category: "summer" },
  { label: "Gulmarg Summer Explorer / Gondola", category: "summer" },
];

const TRAVELER_TYPES = [
  "Solo Traveller",
  "Couple",
  "Family",
  "Group of Friends",
  "Freeride / Powder Skier",
] as const;

const RATING_LABELS: Record<number, string> = {
  1: "Needs improvement",
  2: "Fair experience",
  3: "Good experience",
  4: "Great experience",
  5: "Unforgettable experience",
};

export function ReviewsPageClient() {
  const allReviews = useLiveReviews();

  // Filter & Sort state
  const [activeCategory, setActiveCategory] = useState<"all" | ReviewCategory>(
    "all"
  );
  const [selectedInstructor, setSelectedInstructor] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Write a Review form state
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [experienceLabel, setExperienceLabel] = useState(
    EXPERIENCE_OPTIONS[0].label
  );
  const [travelerType, setTravelerType] = useState<string>(TRAVELER_TYPES[0]);
  const [instructor, setInstructor] = useState<string>("");
  const [title, setTitle] = useState("");
  const [quote, setQuote] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submittedReview, setSubmittedReview] = useState<CustomerReview | null>(
    null
  );

  const stats = useMemo(() => computeReviewStats(allReviews), [allReviews]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allReviews.length };
    for (const cat of REVIEW_CATEGORIES) {
      if (cat.value !== "all") {
        counts[cat.value] = allReviews.filter(
          (r) => r.category === cat.value
        ).length;
      }
    }
    return counts;
  }, [allReviews]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = allReviews.filter((rev) => {
      if (activeCategory !== "all" && rev.category !== activeCategory) {
        return false;
      }
      if (
        selectedInstructor !== "all" &&
        rev.instructor !== selectedInstructor
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          rev.name,
          rev.location,
          rev.title,
          rev.quote,
          rev.experienceLabel,
          rev.instructor ?? "",
          rev.travelerType,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "highest") {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.dateISO.localeCompare(a.dateISO);
      }
      if (sortBy === "recent") {
        return b.dateISO.localeCompare(a.dateISO);
      }
      // "featured": user-submitted first, then featured, then newest
      const aScore = (a.isUserSubmitted ? 2 : 0) + (a.featured ? 1 : 0);
      const bScore = (b.isUserSubmitted ? 2 : 0) + (b.featured ? 1 : 0);
      if (bScore !== aScore) return bScore - aScore;
      return b.dateISO.localeCompare(a.dateISO);
    });
  }, [allReviews, activeCategory, selectedInstructor, searchQuery, sortBy]);

  const hasActiveFilters =
    activeCategory !== "all" ||
    selectedInstructor !== "all" ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setActiveCategory("all");
    setSelectedInstructor("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!location.trim() || location.trim().length < 2) {
      nextErrors.location = "Please enter your city or country.";
    }
    if (!title.trim() || title.trim().length < 4) {
      nextErrors.title = "Please add a short headline for your review.";
    }
    if (!quote.trim() || quote.trim().length < 20) {
      nextErrors.quote =
        "Please share a few sentences about your Gulmarg experience (at least 20 characters).";
    }
    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const matchedExp =
      EXPERIENCE_OPTIONS.find((opt) => opt.label === experienceLabel) ??
      EXPERIENCE_OPTIONS[0];

    const created = addSubmittedReview({
      name,
      location,
      rating,
      title,
      quote,
      category: matchedExp.category,
      experienceLabel: matchedExp.label,
      travelerType,
      instructor: instructor || undefined,
    });

    setSubmittedReview(created);
    setName("");
    setLocation("");
    setTitle("");
    setQuote("");
    setRating(5);
    setInstructor("");
    setFormErrors({});
  };

  const whatsAppBookHref = buildWhatsAppUrl(
    "Hi Gulmarg Ski Mount Adventures, I read your guest reviews and would love to plan a Gulmarg trip."
  );

  const whatsAppSubmittedReviewHref = submittedReview
    ? buildWhatsAppUrl(
        [
          "Hi Gulmarg Ski Mount Adventures! I just left a review on your website:",
          `Name: ${submittedReview.name} (${submittedReview.location})`,
          `Rating: ${submittedReview.rating}/5 Stars`,
          `Experience: ${submittedReview.experienceLabel}`,
          submittedReview.instructor
            ? `Instructor: ${submittedReview.instructor}`
            : null,
          `Headline: ${submittedReview.title}`,
          `Review: ${submittedReview.quote}`,
        ]
          .filter(Boolean)
          .join("\n")
      )
    : "";

  const displayStarValue = hoverRating || rating;

  return (
    <>
      {/* 1. Rating Analytics & Trust Overview */}
      <section className="border-b border-[#E5E7EB] bg-white px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Overall Rating Summary Card */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#0A0A0A] bg-[#0A0A0A] p-6 text-white sm:p-7 lg:col-span-4">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
                  OVERALL GUEST RATING
                </p>
                <div className="mt-4 flex items-end gap-3">
                  <span className="font-heading text-5xl font-extrabold leading-none tracking-tight text-white sm:text-6xl">
                    {stats.averageRating.toFixed(1)}
                  </span>
                  <span className="font-mono-label pb-1 text-sm text-white/60">
                    / 5.0
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2.5">
                  <StarRating rating={stats.averageRating} size="lg" />
                  <span className="text-xs font-semibold text-white/80">
                    ({stats.totalCount} reviews)
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/35 bg-[#25D366]/12 px-3 py-1 text-xs font-semibold text-[#4ADE80]">
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{stats.recommendPercent}% recommend</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/80">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#F2551D]"
                      aria-hidden="true"
                    />
                    <span>Verified trips</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/12 pt-5">
                <a
                  href="#write-review"
                  className="btn-lift btn-sport inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F2551D] px-4 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
                >
                  <MessageSquarePlus
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Write a Review</span>
                </a>
                <a
                  href={whatsAppBookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift btn-sport inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-[#25D366] hover:text-[#4ADE80]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Book Trip</span>
                </a>
              </div>
            </div>

            {/* Star Distribution Breakdown */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-[#F6F7F9] p-6 sm:p-7 lg:col-span-4">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                  RATING BREAKDOWN
                </p>
                <h2 className="font-heading mt-1 text-xl font-extrabold text-[#111418]">
                  Score distribution
                </h2>

                <div className="mt-5 space-y-3">
                  {stats.breakdown.map((row) => (
                    <div
                      key={row.stars}
                      className="flex items-center gap-3 text-xs"
                    >
                      <span className="font-mono-label flex w-10 shrink-0 items-center gap-1 font-semibold text-[#111418]">
                        <span>{row.stars}</span>
                        <Star
                          className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E5E7EB]">
                        <div
                          className="h-full rounded-full bg-[#F2551D] transition-all duration-300"
                          style={{ width: `${row.percent}%` }}
                        />
                      </div>
                      <span className="font-mono-label min-w-[72px] shrink-0 whitespace-nowrap text-right text-[#4B5563]">
                        {row.count} ({row.percent}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-[#E5E7EB] pt-4 text-xs leading-relaxed text-[#4B5563]">
                Every review reflects real skiing courses, snowboard coaching,
                family trips, powder guiding, or summer treks in Gulmarg.
              </p>
            </div>

            {/* Experience Pillars */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-[#F6F7F9] p-6 sm:p-7 lg:col-span-4">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                  WHAT GUESTS LOVE MOST
                </p>
                <h2 className="font-heading mt-1 text-xl font-extrabold text-[#111418]">
                  Service highlights
                </h2>

                <div className="mt-5 space-y-3.5">
                  {RATING_PILLARS.map((pillar) => (
                    <div key={pillar.label}>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#111418]">
                        <span>{pillar.label}</span>
                        <span className="font-mono-label text-[#C94112]">
                          {pillar.score.toFixed(1)} / 5.0
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                        <div
                          className="h-full rounded-full bg-[#111418]"
                          style={{ width: `${(pillar.score / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs">
                <span className="font-semibold text-[#111418]">
                  Want to meet our coaches?
                </span>
                <Link
                  href="/team"
                  className="inline-flex items-center gap-1 font-bold text-[#C94112] hover:underline"
                >
                  <span>View Team</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filterable Reviews Directory */}
      <section
        aria-labelledby="all-reviews-heading"
        className="bg-[#F6F7F9] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                EXPLORE BY EXPERIENCE
              </p>
              <h2
                id="all-reviews-heading"
                className="font-heading mt-1 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
              >
                Verified guest reviews
              </h2>
            </div>

            <p className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#4B5563]">
              Showing {filteredReviews.length} of {allReviews.length} reviews
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter reviews by category"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {REVIEW_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.value;
              const count = categoryCounts[cat.value] ?? 0;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                      : "border-[#E5E7EB] bg-white text-[#111418] hover:border-[#F2551D] hover:text-[#C94112]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono-label rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isSelected
                        ? "bg-[#F2551D] text-[#0A0A0A]"
                        : "bg-[#F6F7F9] text-[#4B5563]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, Instructor & Sort Controls */}
          <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-3.5 sm:grid-cols-12 sm:items-center">
            <div className="relative sm:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by keyword, city, or course..."
                aria-label="Search customer reviews"
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] py-2.5 pl-10 pr-4 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="rev-instructor-filter" className="sr-only">
                Filter by instructor
              </label>
              <select
                id="rev-instructor-filter"
                value={selectedInstructor}
                onChange={(e) => setSelectedInstructor(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
              >
                <option value="all">All Instructors</option>
                {teamMembers.map((member) => (
                  <option key={member.id} value={member.name}>
                    Instructor: {member.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 sm:col-span-3">
              <SlidersHorizontal
                className="hidden h-4 w-4 shrink-0 text-[#6B7280] sm:block"
                aria-hidden="true"
              />
              <label htmlFor="rev-sort" className="sr-only">
                Sort reviews
              </label>
              <select
                id="rev-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-2.5 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
              >
                <option value="featured">Sort: Featured First</option>
                <option value="recent">Sort: Most Recent</option>
                <option value="highest">Sort: Highest Rated</option>
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 flex items-center justify-end">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C94112] hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset all filters</span>
              </button>
            </div>
          )}

          {/* Reviews Grid */}
          {filteredReviews.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} variant="light" />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#111418]">
                No reviews match your current filters
              </p>
              <p className="mt-1 text-sm text-[#4B5563]">
                Try clearing your search or selecting another experience
                category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-lift btn-sport mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#F2551D] hover:text-[#0A0A0A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show all reviews</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Write a Review Section */}
      <section
        id="write-review"
        aria-labelledby="write-review-heading"
        className="scroll-mt-24 border-t border-[#E5E7EB] bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Context */}
          <div className="lg:col-span-5">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
              SHARE YOUR STORY
            </p>
            <h2
              id="write-review-heading"
              className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
            >
              Ridden with us in Gulmarg? Leave a review
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Your honest feedback helps first-time skiers, snowboarders,
              families, and travellers plan their Kashmir winter or summer trip
              with confidence — and means the world to our local Gulmarg team.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-5">
              <p className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#C94112]">
                TIPS FOR A HELPFUL REVIEW
              </p>
              <ul className="space-y-2 text-sm text-[#111418]">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <span>
                    Mention your skill level when you arrived and how you
                    progressed.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <span>
                    Give a shout-out to your instructor, guide, or gear setup.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <span>
                    Share tips that would help future visitors packing for
                    Gulmarg.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-heading text-2xl font-extrabold tracking-tight text-[#111418]">
                Submit your testimonial
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Takes under 2 minutes. Your review appears immediately in the
                list above.
              </p>

              {submittedReview && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-4 text-sm text-[#053D1D]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold">
                        Thank you, {submittedReview.name}! Your review has been
                        published above.
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#053D1D]/90">
                        Want our Gulmarg team to feature it permanently and see
                        your trip photos? Send a copy directly to Ishfaq on
                        WhatsApp.
                      </p>
                      <a
                        href={whatsAppSubmittedReviewHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-lift btn-sport mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-bold text-[#053D1D]"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Send Copy to Team on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleReviewSubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                {/* Interactive Star Rating */}
                <div>
                  <span className="mb-1.5 block text-sm font-semibold text-[#111418]">
                    Your overall rating <span className="text-[#C94112]">*</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3">
                    <div
                      className="inline-flex items-center gap-1"
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      {([1, 2, 3, 4, 5] as const).map((star) => {
                        const active = star <= displayStarValue;
                        return (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            aria-label={`Rate ${star} out of 5 stars`}
                            aria-pressed={rating === star}
                            className="p-0.5 transition-transform hover:scale-110"
                          >
                            <Star
                              className={`h-7 w-7 ${
                                active
                                  ? "fill-[#F59E0B] text-[#F59E0B]"
                                  : "fill-transparent text-[#9CA3AF]"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                    <span className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[#111418]">
                      {displayStarValue}.0 / 5 ·{" "}
                      {RATING_LABELS[displayStarValue]}
                    </span>
                  </div>
                </div>

                {/* Name + Location */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rev-name"
                      className="mb-1.5 block text-sm font-semibold text-[#111418]"
                    >
                      Your name <span className="text-[#C94112]">*</span>
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rohan Sharma"
                      aria-invalid={Boolean(formErrors.name)}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rev-location"
                      className="mb-1.5 block text-sm font-semibold text-[#111418]"
                    >
                      City &amp; Country{" "}
                      <span className="text-[#C94112]">*</span>
                    </label>
                    <input
                      id="rev-location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Mumbai, India"
                      aria-invalid={Boolean(formErrors.location)}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                    />
                    {formErrors.location && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                        {formErrors.location}
                      </p>
                    )}
                  </div>
                </div>

                {/* Experience + Traveler Type */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rev-experience"
                      className="mb-1.5 block text-sm font-semibold text-[#111418]"
                    >
                      Experience / Package
                    </label>
                    <select
                      id="rev-experience"
                      value={experienceLabel}
                      onChange={(e) => setExperienceLabel(e.target.value)}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                    >
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rev-traveler-type"
                      className="mb-1.5 block text-sm font-semibold text-[#111418]"
                    >
                      Travelled as
                    </label>
                    <select
                      id="rev-traveler-type"
                      value={travelerType}
                      onChange={(e) => setTravelerType(e.target.value)}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                    >
                      {TRAVELER_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Instructor (Optional) */}
                <div>
                  <label
                    htmlFor="rev-instructor"
                    className="mb-1.5 block text-sm font-semibold text-[#111418]"
                  >
                    Instructor / Guide{" "}
                    <span className="font-normal text-[#6B7280]">
                      (optional)
                    </span>
                  </label>
                  <select
                    id="rev-instructor"
                    value={instructor}
                    onChange={(e) => setInstructor(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select an instructor (optional)</option>
                    {teamMembers.map((member) => (
                      <option key={member.id} value={member.name}>
                        {member.name} — {member.role}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Headline */}
                <div>
                  <label
                    htmlFor="rev-title"
                    className="mb-1.5 block text-sm font-semibold text-[#111418]"
                  >
                    Review headline <span className="text-[#C94112]">*</span>
                  </label>
                  <input
                    id="rev-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Amazing 7-day beginner ski course in Gulmarg!"
                    aria-invalid={Boolean(formErrors.title)}
                    className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                  />
                  {formErrors.title && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {formErrors.title}
                    </p>
                  )}
                </div>

                {/* Review Body */}
                <div>
                  <label
                    htmlFor="rev-quote"
                    className="mb-1.5 block text-sm font-semibold text-[#111418]"
                  >
                    Your review <span className="text-[#C94112]">*</span>
                  </label>
                  <textarea
                    id="rev-quote"
                    rows={4}
                    required
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Tell future travellers about your lessons, snow conditions, equipment, and stay..."
                    aria-invalid={Boolean(formErrors.quote)}
                    className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-sm text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
                  />
                  {formErrors.quote && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {formErrors.quote}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-lift btn-sport inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F2551D] px-5 py-3 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
                >
                  <span>Post Your Review</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Conversion CTA */}
        <div className="mx-auto mt-14 max-w-[1440px]">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[#E5E7EB] bg-[#F6F7F9] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                START YOUR GULMARG STORY
              </p>
              <h3 className="font-heading mt-1 text-2xl font-extrabold text-[#111418]">
                Ready to experience Gulmarg with our local team?
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Browse our Winter 2026–27 courses, private coaching packages, or
                message us directly for a custom itinerary.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/winter-courses"
                className="btn-lift btn-sport inline-flex items-center gap-2 rounded-lg bg-[#F2551D] px-5 py-3 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
              >
                <span>Winter 2026–27 Courses</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/packages"
                className="btn-lift btn-sport inline-flex items-center gap-2 rounded-lg border border-[#111418] px-5 py-3 text-[13px] font-bold text-[#111418] hover:bg-[#111418] hover:text-white"
              >
                <span>View Packages</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
