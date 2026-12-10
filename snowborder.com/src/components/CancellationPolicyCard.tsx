import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import {
  cancellationPolicy,
  type RefundTier,
} from "@/data/cancellationPolicy";

interface CancellationPolicyCardProps {
  variant?: "full" | "compact";
  showFullPolicyLink?: boolean;
  className?: string;
}

function getTierStyles(tone: RefundTier["tone"]) {
  switch (tone) {
    case "full":
      return {
        card: "border-emerald-200 bg-emerald-50/70",
        badge: "bg-emerald-600 text-white",
        text: "text-emerald-900",
        icon: CheckCircle2,
        iconClass: "text-emerald-600",
      };
    case "partial":
      return {
        card: "border-amber-200 bg-amber-50/75",
        badge: "bg-amber-500 text-[#0A0A0A]",
        text: "text-amber-950",
        icon: Clock,
        iconClass: "text-amber-600",
      };
    case "none":
      return {
        card: "border-red-200/80 bg-red-50/60",
        badge: "bg-[#111418] text-white",
        text: "text-[#111418]",
        icon: XCircle,
        iconClass: "text-[#B91C1C]",
      };
  }
}

export function CancellationPolicyCard({
  variant = "full",
  showFullPolicyLink = true,
  className = "",
}: CancellationPolicyCardProps) {
  if (variant === "compact") {
    return (
      <div
        className={`rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4 text-xs text-[#4B5563] ${className}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[#C94112]"
              aria-hidden="true"
            />
            <h4 className="font-heading text-sm font-extrabold text-[#111418]">
              {cancellationPolicy.title}
            </h4>
          </div>
          {showFullPolicyLink && (
            <Link
              href="/cancellation-policy"
              target="_blank"
              className="shrink-0 font-semibold text-[#C94112] hover:underline"
            >
              Full Policy →
            </Link>
          )}
        </div>

        <p className="mt-1.5 leading-relaxed text-[#4B5563]">
          {cancellationPolicy.shortNotice}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {cancellationPolicy.refundTiers.map((tier) => {
            const styles = getTierStyles(tier.tone);
            return (
              <div
                key={tier.id}
                className={`rounded-xl border px-2.5 py-2 ${styles.card}`}
              >
                <p className="text-[11px] font-medium leading-snug text-[#4B5563]">
                  {tier.timeframe}
                </p>
                <p className={`mt-0.5 text-xs font-extrabold ${styles.text}`}>
                  {tier.refund}
                </p>
              </div>
            );
          })}
        </div>

        <ul className="mt-3 space-y-1.5 border-t border-[#E5E7EB] pt-2.5 text-[11.5px] leading-relaxed text-[#4B5563]">
          {cancellationPolicy.rules.map((rule) => (
            <li key={rule.id} className="flex items-start gap-1.5">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2551D]"
                aria-hidden="true"
              />
              <span>{rule.description}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div
      id="cancellation-policy"
      className={`rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8 ${className}`}
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
            {cancellationPolicy.eyebrow}
          </p>
          <h3 className="font-heading mt-1 text-xl font-extrabold tracking-tight text-[#111418] sm:text-2xl">
            {cancellationPolicy.title}
          </h3>
        </div>
        {showFullPolicyLink && (
          <Link
            href="/cancellation-policy"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C94112] hover:underline sm:text-sm"
          >
            <span>Read full policy page</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Pre-booking notice banner */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#F2551D]/25 bg-[#F2551D]/[0.06] px-4 py-3 text-xs font-medium leading-relaxed text-[#111418] sm:text-sm">
        <AlertCircle
          className="mt-0.5 h-4 w-4 shrink-0 text-[#C94112]"
          aria-hidden="true"
        />
        <span>{cancellationPolicy.intro}</span>
      </div>

      {/* 4 Refund Tiers */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cancellationPolicy.refundTiers.map((tier) => {
          const styles = getTierStyles(tier.tone);
          const TierIcon = styles.icon;
          return (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 ${styles.card}`}
            >
              <div className="flex items-center justify-between gap-2">
                <TierIcon
                  className={`h-4 w-4 shrink-0 ${styles.iconClass}`}
                  aria-hidden="true"
                />
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${styles.badge}`}
                >
                  {tier.refund}
                </span>
              </div>
              <p className="font-heading mt-3 text-sm font-extrabold leading-snug text-[#111418]">
                {tier.timeframe}
              </p>
            </div>
          );
        })}
      </div>

      {/* Key Conditions */}
      <div className="mt-5 rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/75 p-4 sm:p-5">
        <p className="font-mono-label mb-3 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
          <FileText className="h-3.5 w-3.5 text-[#C94112]" aria-hidden="true" />
          <span>KEY REFUND &amp; CANCELLATION CONDITIONS</span>
        </p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {cancellationPolicy.rules.map((rule) => (
            <li
              key={rule.id}
              className="flex items-start gap-2.5 rounded-xl border border-[#E5E7EB]/80 bg-white p-3.5 text-sm leading-relaxed text-[#4B5563]"
            >
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#F2551D]"
                aria-hidden="true"
              />
              <div>
                <p className="font-heading text-xs font-extrabold uppercase tracking-wide text-[#111418]">
                  {rule.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                  {rule.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
