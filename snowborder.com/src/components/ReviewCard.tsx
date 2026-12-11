import { BadgeCheck, Calendar, MapPin, Quote, Star, UserCheck } from "lucide-react";
import type { CustomerReview } from "@/data/reviews";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StarRating({
  rating,
  size = "sm",
  className = "",
}: StarRatingProps) {
  const sizeClass =
    size === "lg" ? "h-5 w-5" : size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div
      className={`inline-flex items-center gap-0.5 ${className}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <Star
            key={star}
            className={`${sizeClass} ${
              filled
                ? "fill-[#F59E0B] text-[#F59E0B]"
                : "fill-transparent text-[#9CA3AF]/45"
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

interface ReviewCardProps {
  review: CustomerReview;
  variant?: "dark" | "light";
  clampQuote?: boolean;
}

export function ReviewCard({
  review,
  variant = "light",
  clampQuote = false,
}: ReviewCardProps) {
  const isDark = variant === "dark";

  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-[20px] border p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6 ${
        isDark
          ? "border-white/12 bg-[#141414] text-white hover:border-[#F2551D]/55"
          : "border-[#E5E7EB] bg-white text-[#111418] shadow-[0_2px_12px_rgba(10,10,10,0.03)] hover:border-[#F2551D]/50 hover:shadow-lg"
      }`}
    >
      <div>
        {/* Top Row: Rating + Verified Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <StarRating rating={review.rating} size="sm" />
            <span
              className={`font-mono-label text-[11px] font-semibold ${
                isDark ? "text-white/75" : "text-[#4B5563]"
              }`}
            >
              {review.rating}.0
            </span>
          </div>

          {review.verified ? (
            <span
              className={`font-mono-label inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                isDark
                  ? "border border-[#25D366]/35 bg-[#25D366]/12 text-[#4ADE80]"
                  : "border border-[#25D366]/35 bg-[#25D366]/12 text-[#053D1D]"
              }`}
            >
              <BadgeCheck className="h-3 w-3" aria-hidden="true" />
              <span>Verified Guest</span>
            </span>
          ) : (
            <span
              className={`font-mono-label inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                isDark
                  ? "border border-[#F2551D]/40 bg-[#F2551D]/15 text-[#F2551D]"
                  : "border border-[#F2551D]/30 bg-[#F2551D]/10 text-[#C94112]"
              }`}
            >
              <span>Just Submitted</span>
            </span>
          )}
        </div>

        {/* Experience Pill */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`font-mono-label rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
              isDark
                ? "border border-[#F2551D]/35 bg-[#F2551D]/12 text-[#F2551D]"
                : "border border-[#F2551D]/25 bg-[#F2551D]/10 text-[#C94112]"
            }`}
          >
            {review.experienceLabel}
          </span>
          {review.highlightTag && (
            <span
              className={`font-mono-label rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] ${
                isDark
                  ? "bg-white/[0.06] text-white/70"
                  : "bg-[#F6F7F9] text-[#4B5563]"
              }`}
            >
              {review.highlightTag}
            </span>
          )}
        </div>

        {/* Review Title */}
        <div className="mt-3.5 flex items-start gap-2">
          <Quote
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              isDark ? "text-[#F2551D]/80" : "text-[#F2551D]"
            }`}
            aria-hidden="true"
          />
          <h3
            className={`font-heading text-base font-extrabold leading-snug tracking-tight sm:text-[17px] ${
              isDark ? "text-white" : "text-[#111418]"
            }`}
          >
            {review.title}
          </h3>
        </div>

        {/* Review Quote */}
        <p
          className={`mt-2.5 text-[13.5px] leading-relaxed ${
            clampQuote ? "line-clamp-4" : ""
          } ${isDark ? "text-white/75" : "text-[#4B5563]"}`}
        >
          &ldquo;{review.quote}&rdquo;
        </p>

        {/* Instructor Attribution */}
        {review.instructor && (
          <p
            className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold ${
              isDark ? "text-white/80" : "text-[#111418]"
            }`}
          >
            <UserCheck
              className="h-3.5 w-3.5 shrink-0 text-[#F2551D]"
              aria-hidden="true"
            />
            <span>Coached by {review.instructor}</span>
          </p>
        )}
      </div>

      {/* Reviewer Footer */}
      <div
        className={`mt-5 flex items-center justify-between gap-3 border-t pt-4 ${
          isDark ? "border-white/10" : "border-[#E5E7EB]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className={`font-heading inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
              isDark
                ? "border border-[#F2551D]/45 bg-[#F2551D]/15 text-[#F2551D]"
                : "bg-[#111418] text-white"
            }`}
          >
            {review.initials}
          </span>
          <div className="min-w-0">
            <p
              className={`font-heading truncate text-sm font-bold ${
                isDark ? "text-white" : "text-[#111418]"
              }`}
            >
              {review.name}
            </p>
            <p
              className={`mt-0.5 flex items-center gap-1 truncate text-xs ${
                isDark ? "text-white/60" : "text-[#6B7280]"
              }`}
            >
              <MapPin className="h-3 w-3 shrink-0 text-[#F2551D]" aria-hidden="true" />
              <span className="truncate">
                {review.location} · {review.travelerType}
              </span>
            </p>
          </div>
        </div>

        <span
          className={`font-mono-label inline-flex shrink-0 items-center gap-1 text-[10.5px] uppercase tracking-wider ${
            isDark ? "text-white/55" : "text-[#6B7280]"
          }`}
        >
          <Calendar className="h-3 w-3" aria-hidden="true" />
          <span>{review.dateLabel}</span>
        </span>
      </div>
    </article>
  );
}
