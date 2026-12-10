"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Flame,
  IndianRupee,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Snowflake,
  Users,
  Video,
  X,
  XCircle,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";
import {
  trainingPhotos,
  type BatchAvailabilityStatus,
  type CourseBatch,
  type TrainingVideo,
} from "@/data/winterCourses";
import {
  formatINR,
  useLiveWinterBatches,
  useLiveWinterCourseConfig,
} from "@/lib/adminStore";
import { cancellationPolicy } from "@/data/cancellationPolicy";
import { CancellationPolicyCard } from "@/components/CancellationPolicyCard";
import { Reveal } from "@/components/MotionPrimitives";

interface WinterCoursesSectionProps {
  sectionId?: string;
  showInstructors?: boolean;
  showMedia?: boolean;
}

const STATUS_META: Record<
  BatchAvailabilityStatus,
  {
    label: string;
    badgeClass: string;
    barClass: string;
    dotClass: string;
  }
> = {
  open: {
    label: "Open",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    barClass: "bg-emerald-500",
    dotClass: "bg-emerald-500",
  },
  limited: {
    label: "Limited Slots",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    barClass: "bg-amber-500",
    dotClass: "bg-amber-500",
  },
  "filling-fast": {
    label: "Filling Fast",
    badgeClass: "border-[#F2551D]/35 bg-[#F2551D]/12 text-[#C94112]",
    barClass: "bg-[#F2551D]",
    dotClass: "bg-[#F2551D]",
  },
  "sold-out": {
    label: "Sold Out",
    badgeClass: "border-gray-200 bg-gray-100 text-gray-600",
    barClass: "bg-gray-400",
    dotClass: "bg-gray-400",
  },
};

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
    }
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/shorts/")) {
        const id = u.pathname.split("/shorts/")[1]?.split("/")[0];
        return id
          ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`
          : null;
      }
      if (u.pathname.startsWith("/embed/")) {
        return `${url}${url.includes("?") ? "&" : "?"}autoplay=1&rel=0`;
      }
      const v = u.searchParams.get("v");
      return v ? `https://www.youtube.com/embed/${v}?autoplay=1&rel=0` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function isDirectVideoUrl(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.trim());
}

export function WinterCoursesSection({
  sectionId = "winter-2026-27",
  showInstructors = true,
  showMedia = true,
}: WinterCoursesSectionProps) {
  const allBatches = useLiveWinterBatches();
  const config = useLiveWinterCourseConfig();

  const visibleBatches = useMemo(
    () => allBatches.filter((b) => b.visible),
    [allBatches]
  );

  // Month filter tabs derived dynamically so newly added months (e.g., Mar 2027) appear automatically
  const monthTabs = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const batch of visibleBatches) {
      const tag = batch.monthTag?.trim() || "Upcoming";
      if (!seen.has(tag)) {
        seen.add(tag);
        list.push(tag);
      }
    }
    return list;
  }, [visibleBatches]);

  const [monthFilter, setMonthFilter] = useState<string>("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // Quick WhatsApp Booking Helper state (supports Customers & Travel Companies)
  const [bookingMode, setBookingMode] = useState<"customer" | "b2b">("customer");
  const [selectedBatchId, setSelectedBatchId] = useState<string>("");
  const [paxCount, setPaxCount] = useState<number>(2);
  const [agencyName, setAgencyName] = useState<string>("");
  const [quickPolicyAccepted, setQuickPolicyAccepted] = useState(false);
  const [quickPolicyError, setQuickPolicyError] = useState(false);

  // Batch table pre-booking confirmation modal state
  const [pendingBookingBatch, setPendingBookingBatch] =
    useState<CourseBatch | null>(null);
  const [modalPolicyAccepted, setModalPolicyAccepted] = useState(false);
  const [modalPolicyError, setModalPolicyError] = useState(false);

  // Instructor toggle (Skiing lead instructors first, or all 7 team members)
  const [showAllInstructors, setShowAllInstructors] = useState(false);

  // Media tab + lightboxes
  const [mediaTab, setMediaTab] = useState<"photos" | "videos">("photos");
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<TrainingVideo | null>(null);

  // Keep selectedBatchId valid as batches load/update
  useEffect(() => {
    if (visibleBatches.length === 0) return;
    const stillExists = visibleBatches.some((b) => b.id === selectedBatchId);
    if (!stillExists) {
      const firstOpen =
        visibleBatches.find((b) => b.status !== "sold-out" && b.availableSeats > 0) ||
        visibleBatches[0];
      setSelectedBatchId(firstOpen.id);
    }
  }, [visibleBatches, selectedBatchId]);

  const filteredBatches = useMemo(() => {
    return visibleBatches.filter((batch) => {
      const monthOk =
        monthFilter === "all" || (batch.monthTag?.trim() || "Upcoming") === monthFilter;
      const availOk =
        !onlyAvailable ||
        (batch.status !== "sold-out" && batch.availableSeats > 0);
      return monthOk && availOk;
    });
  }, [visibleBatches, monthFilter, onlyAvailable]);

  const selectedBatch =
    visibleBatches.find((b) => b.id === selectedBatchId) || visibleBatches[0];

  const totalOpenSeats = useMemo(
    () =>
      visibleBatches.reduce(
        (sum, b) =>
          b.status === "sold-out" ? sum : sum + Math.max(0, b.availableSeats),
        0
      ),
    [visibleBatches]
  );

  const displayedInstructors = useMemo(() => {
    if (showAllInstructors) return teamMembers;
    return teamMembers.filter((m) => m.disciplines.includes("skiing"));
  }, [showAllInstructors]);

  const getBatchPrice = (batch?: CourseBatch) =>
    typeof batch?.priceOverride === "number" && batch.priceOverride > 0
      ? batch.priceOverride
      : config.pricePerPerson;

  const buildBatchWhatsAppLink = (
    batch: CourseBatch,
    mode: "customer" | "b2b" = bookingMode,
    guests?: number,
    company?: string
  ) => {
    const price = getBatchPrice(batch);
    const isWaitlist = batch.status === "sold-out" || batch.availableSeats <= 0;
    const lines = [
      mode === "b2b"
        ? "Hi Gulmarg Ski Mount Adventures, I am reaching out on behalf of a Travel Company / Group for Winter 2026–27 Skiing Course B2B booking:"
        : `Hi Gulmarg Ski Mount Adventures, I want to ${isWaitlist ? "join the waitlist for" : "book"} the Winter 2026–27 Snow Skiing Course:`,
      `• Batch: Batch ${batch.batchNumber}${batch.highlight ? ` (${batch.highlight})` : ""}`,
      `• Check-in: ${batch.checkIn}`,
      `• Check-out: ${batch.checkOut}`,
      `• Duration: ${config.durationLabel}`,
      `• Package Price: ₹${formatINR(price)} per person`,
    ];

    if (typeof guests === "number" && guests > 0) {
      lines.push(`• Participants / Pax: ${guests}`);
    }
    if (mode === "b2b" && company?.trim()) {
      lines.push(`• Travel Company: ${company.trim()}`);
    }
    lines.push("• Cancellation & Refund Policy: Reviewed & acknowledged");
    lines.push(
      mode === "b2b"
        ? "Please share B2B partner availability, group slot blocking & booking confirmation details."
        : "Please confirm available seats and booking steps."
    );
    return buildWhatsAppUrl(lines.join("\n"));
  };

  const quickBookingWhatsAppHref = selectedBatch
    ? buildBatchWhatsAppLink(selectedBatch, bookingMode, paxCount, agencyName)
    : buildWhatsAppUrl(
        `Hi Gulmarg Ski Mount Adventures, I want to book the Winter 2026–27 Snow Skiing Course (${config.durationLabel}, ₹${formatINR(config.pricePerPerson)}/person).`
      );

  const b2bDirectHref = buildWhatsAppUrl(
    `Hi Gulmarg Ski Mount Adventures, we are a travel company looking for Winter 2026–27 Skiing Course batch allocations (6 Nights / 7 Days · ₹${formatINR(config.pricePerPerson)} per person). Please share partner rates and seat availability.`
  );

  // Lightbox keyboard handling
  const closePhoto = useCallback(() => setActivePhotoIdx(null), []);
  const prevPhoto = useCallback(
    () =>
      setActivePhotoIdx((i) =>
        i === null ? null : (i - 1 + trainingPhotos.length) % trainingPhotos.length
      ),
    []
  );
  const nextPhoto = useCallback(
    () =>
      setActivePhotoIdx((i) =>
        i === null ? null : (i + 1) % trainingPhotos.length
      ),
    []
  );

  const openBatchBookingModal = (batch: CourseBatch) => {
    setPendingBookingBatch(batch);
    setModalPolicyAccepted(false);
    setModalPolicyError(false);
  };

  const handleQuickBookingClick = () => {
    if (!quickPolicyAccepted) {
      setQuickPolicyError(true);
      return;
    }
    setQuickPolicyError(false);
    window.open(quickBookingWhatsAppHref, "_blank", "noopener,noreferrer");
  };

  const handleConfirmBatchModal = () => {
    if (!pendingBookingBatch) return;
    if (!modalPolicyAccepted) {
      setModalPolicyError(true);
      return;
    }
    setModalPolicyError(false);
    window.open(
      buildBatchWhatsAppLink(pendingBookingBatch),
      "_blank",
      "noopener,noreferrer"
    );
    setPendingBookingBatch(null);
  };

  useEffect(() => {
    if (activePhotoIdx === null && !activeVideo && !pendingBookingBatch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePhotoIdx(null);
        setActiveVideo(null);
        setPendingBookingBatch(null);
      }
      if (activePhotoIdx !== null) {
        if (e.key === "ArrowLeft") prevPhoto();
        if (e.key === "ArrowRight") nextPhoto();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhotoIdx, activeVideo, pendingBookingBatch, prevPhoto, nextPhoto]);

  const activePhoto =
    activePhotoIdx !== null ? trainingPhotos[activePhotoIdx] : null;

  const selectedUnitPrice = getBatchPrice(selectedBatch);
  const estimatedTotal = selectedUnitPrice * paxCount;

  return (
    <section
      id={sectionId}
      aria-labelledby="winter-courses-heading"
      className="cv-section border-y border-[#E5E7EB] bg-[#F6F7F9] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] space-y-8">
        {/* 1. HERO COURSE BANNER */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0A0A0A] text-white shadow-[0_24px_60px_-20px_rgba(10,10,10,0.38)]">
            {/* Subtle background winter photo texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
            >
              <Image
                src="/images/gulmarg-skiing-slopes.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/92 to-[#0A0A0A]/75" />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
              {/* Left Info */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[#F2551D]/45 bg-[#F2551D]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2551D]">
                    <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{config.seasonLabel}</span>
                  </span>
                  <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{config.startDateLabel}</span>
                  </span>
                </div>

                <h2
                  id="winter-courses-heading"
                  className="font-heading mt-4 text-2xl font-extrabold uppercase leading-[1.08] tracking-[-0.025em] text-white sm:text-3xl lg:text-[38px]"
                >
                  {config.sectionTitle}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-[15px]">
                  Structured 6-day practical snow skiing training in Gulmarg with
                  accommodation, daily breakfast &amp; dinner, complete ski
                  equipment, and certified local ski instructors. Limited seats
                  per batch — easy direct WhatsApp booking for individuals,
                  groups, and travel companies.
                </p>

                {/* Key Highlight Specs */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-3 backdrop-blur-sm">
                    <p className="font-mono-label flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-white/65">
                      <CalendarDays className="h-3.5 w-3.5 text-[#F2551D]" />
                      <span>Starts</span>
                    </p>
                    <p className="font-heading mt-1 text-base font-extrabold text-white">
                      20 Dec 2026
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-3 backdrop-blur-sm">
                    <p className="font-mono-label flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-white/65">
                      <Clock className="h-3.5 w-3.5 text-[#F2551D]" />
                      <span>Duration</span>
                    </p>
                    <p className="font-heading mt-1 text-base font-extrabold text-white">
                      {config.durationLabel}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#F2551D]/45 bg-[#F2551D]/12 px-3.5 py-3 backdrop-blur-sm">
                    <p className="font-mono-label flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#FF9B76]">
                      <IndianRupee className="h-3.5 w-3.5 text-[#F2551D]" />
                      <span>Package Price</span>
                    </p>
                    <p className="font-heading mt-1 text-base font-extrabold text-white">
                      {config.currencySymbol}
                      {formatINR(config.pricePerPerson)}{" "}
                      <span className="text-[11px] font-medium text-white/75">
                        / person
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-3 backdrop-blur-sm">
                    <p className="font-mono-label flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-white/65">
                      <Users className="h-3.5 w-3.5 text-[#F2551D]" />
                      <span>Season Slots</span>
                    </p>
                    <p className="font-heading mt-1 text-base font-extrabold text-white">
                      {totalOpenSeats} Seats Open
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Quick WhatsApp Booking Box (Customers & Travel Companies) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-[#141414]/95 p-5 shadow-xl backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2551D]">
                      INSTANT WHATSAPP BOOKING
                    </p>
                    <span className="font-mono-label text-[11px] font-semibold text-white/80">
                      +91 97979 69932
                    </span>
                  </div>

                  {/* Customer vs Travel Company toggle */}
                  <div
                    role="tablist"
                    aria-label="Booking type"
                    className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-white/[0.06] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={bookingMode === "customer"}
                      onClick={() => setBookingMode("customer")}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                        bookingMode === "customer"
                          ? "bg-[#F2551D] text-[#0A0A0A]"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Individual / Group</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={bookingMode === "b2b"}
                      onClick={() => {
                        setBookingMode("b2b");
                        if (paxCount < 4) setPaxCount(6);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                        bookingMode === "b2b"
                          ? "bg-[#F2551D] text-[#0A0A0A]"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Travel Company</span>
                    </button>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label
                        htmlFor="wc-batch-select"
                        className="font-mono-label mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/70"
                      >
                        Select Winter 2026–27 Batch
                      </label>
                      <select
                        id="wc-batch-select"
                        value={selectedBatch?.id || ""}
                        onChange={(e) => setSelectedBatchId(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm font-medium text-white focus:border-[#F2551D] focus:outline-none"
                      >
                        {visibleBatches.map((batch) => {
                          const soldOut =
                            batch.status === "sold-out" ||
                            batch.availableSeats <= 0;
                          return (
                            <option key={batch.id} value={batch.id}>
                              Batch {batch.batchNumber}: {batch.checkIn} –{" "}
                              {batch.checkOut} (
                              {soldOut
                                ? "Sold Out / Waitlist"
                                : `${batch.availableSeats} seats left`}
                              )
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="wc-pax-input"
                          className="font-mono-label mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/70"
                        >
                          {bookingMode === "b2b"
                            ? "Group Size / Pax"
                            : "Skiers / Participants"}
                        </label>
                        <div className="flex items-center overflow-hidden rounded-xl border border-white/15 bg-[#0A0A0A]">
                          <button
                            type="button"
                            onClick={() =>
                              setPaxCount((c) => Math.max(1, c - 1))
                            }
                            aria-label="Decrease participants"
                            className="px-3.5 py-2 text-base font-bold text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            −
                          </button>
                          <input
                            id="wc-pax-input"
                            type="number"
                            min={1}
                            max={40}
                            value={paxCount}
                            onChange={(e) => {
                              const n = Number(e.target.value);
                              if (!Number.isNaN(n) && n >= 1 && n <= 40) {
                                setPaxCount(Math.round(n));
                              }
                            }}
                            className="w-full bg-transparent py-2 text-center text-sm font-bold text-white focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setPaxCount((c) => Math.min(40, c + 1))
                            }
                            aria-label="Increase participants"
                            className="px-3.5 py-2 text-base font-bold text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2">
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-white/60">
                          {bookingMode === "b2b"
                            ? "Standard Tariff Est."
                            : "Estimated Total"}
                        </span>
                        <span className="font-heading text-lg font-extrabold text-[#F2551D]">
                          {config.currencySymbol}
                          {formatINR(estimatedTotal)}
                        </span>
                      </div>
                    </div>

                    {bookingMode === "b2b" && (
                      <div>
                        <label
                          htmlFor="wc-agency-name"
                          className="font-mono-label mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/70"
                        >
                          Travel Company / Agency Name (Optional)
                        </label>
                        <input
                          id="wc-agency-name"
                          type="text"
                          value={agencyName}
                          onChange={(e) => setAgencyName(e.target.value)}
                          placeholder="e.g. Himalayan Trails Pvt. Ltd."
                          className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#F2551D] focus:outline-none"
                        />
                      </div>
                    )}

                    {/* Pre-booking Cancellation & Refund Policy summary */}
                    <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3 text-[11px] leading-relaxed text-white/80">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-label inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F2551D]">
                          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                          <span>Cancellation &amp; Refund Policy</span>
                        </span>
                        <Link
                          href="/cancellation-policy"
                          target="_blank"
                          className="font-semibold text-[#F2551D] hover:underline"
                        >
                          Full Policy →
                        </Link>
                      </div>
                      <ul className="mt-2 grid grid-cols-2 gap-1.5 text-[10.5px]">
                        {cancellationPolicy.refundTiers.map((tier) => (
                          <li
                            key={tier.id}
                            className="rounded-lg border border-white/10 bg-[#0A0A0A]/80 px-2 py-1.5"
                          >
                            <span className="block text-white/65">
                              {tier.timeframe}
                            </span>
                            <span className="font-bold text-white">
                              {tier.refund}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2 text-[10.5px] text-white/70">
                        Written request required · Refunds in 7–14 working days
                        · Full refund if company cancels &amp; alternative date
                        is declined · Weather handled fairly per applicable laws
                        &amp; recoverable third-party costs.
                      </p>
                      <label className="mt-2.5 flex cursor-pointer items-start gap-2 border-t border-white/10 pt-2 text-[11px] text-white/90">
                        <input
                          type="checkbox"
                          checked={quickPolicyAccepted}
                          onChange={(e) => {
                            setQuickPolicyAccepted(e.target.checked);
                            if (e.target.checked) setQuickPolicyError(false);
                          }}
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#F2551D]"
                        />
                        <span>
                          I have reviewed the{" "}
                          <Link
                            href="/cancellation-policy"
                            target="_blank"
                            className="font-semibold text-[#F2551D] underline"
                          >
                            Cancellation &amp; Refund Policy
                          </Link>{" "}
                          before confirming my booking &amp; advance payment.
                        </span>
                      </label>
                      {quickPolicyError && (
                        <p className="mt-1.5 text-[11px] font-semibold text-[#FF8A65]">
                          Please tick the box above to acknowledge the
                          Cancellation &amp; Refund Policy before booking.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleQuickBookingClick}
                      className="btn-lift btn-sport inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-[#053D1D]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {bookingMode === "b2b"
                          ? "Book B2B / Group Slots on WhatsApp"
                          : "Book Selected Batch on WhatsApp"}
                      </span>
                    </button>

                    <div className="flex items-center justify-between text-[11px] text-white/65">
                      <span>Direct to Ishfaq &amp; Gulmarg Desk</span>
                      <a
                        href={siteConfig.contact.telHref}
                        className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#F2551D]"
                      >
                        <Phone className="h-3 w-3" aria-hidden="true" />
                        <span>Call +91 97979 69932</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 2. WINTER 2026–27 BATCH SCHEDULE */}
        <div
          id="winter-batch-schedule"
          className="rounded-[24px] border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                LIVE AVAILABILITY · FIXED WEEKLY DEPARTURES
              </p>
              <h3 className="font-heading mt-1 text-2xl font-extrabold tracking-tight text-[#111418] sm:text-[28px]">
                Winter 2026–27 Batch Schedule
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                All batches include{" "}
                <strong className="text-[#111418]">{config.durationLabel}</strong>{" "}
                at{" "}
                <strong className="text-[#C94112]">
                  {config.currencySymbol}
                  {formatINR(config.pricePerPerson)} per person
                </strong>
                . Small batch sizes ensure personal instructor attention.
              </p>
            </div>

            {/* Month Filters + Available Only */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Filter batches by month"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={monthFilter === "all"}
                  onClick={() => setMonthFilter("all")}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    monthFilter === "all"
                      ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                      : "border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:text-[#111418]"
                  }`}
                >
                  All ({visibleBatches.length})
                </button>
                {monthTabs.map((month) => (
                  <button
                    key={month}
                    type="button"
                    role="tab"
                    aria-selected={monthFilter === month}
                    onClick={() => setMonthFilter(month)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      monthFilter === month
                        ? "border-[#F2551D] bg-[#F2551D] text-[#0A0A0A]"
                        : "border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:text-[#111418]"
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>

              <label className="ml-1 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F6F7F9] px-3 py-1.5 text-xs font-semibold text-[#111418]">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#F2551D]"
                />
                <span>Available Only</span>
              </label>
            </div>
          </div>

          {/* Desktop Table View */}
          <div className="mt-6 hidden overflow-x-auto lg:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0A0A0A] text-xs uppercase tracking-wider text-white">
                  <th className="rounded-tl-xl px-4 py-3.5 font-semibold">
                    Batch
                  </th>
                  <th className="px-4 py-3.5 font-semibold">Check-in</th>
                  <th className="px-4 py-3.5 font-semibold">Check-out</th>
                  <th className="px-4 py-3.5 font-semibold">Duration</th>
                  <th className="px-4 py-3.5 font-semibold">Price / Person</th>
                  <th className="px-4 py-3.5 font-semibold">
                    Available Seats / Slots
                  </th>
                  <th className="rounded-tr-xl px-4 py-3.5 text-right font-semibold">
                    WhatsApp Booking
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filteredBatches.map((batch, idx) => {
                  const statusInfo = STATUS_META[batch.status];
                  const batchPrice = getBatchPrice(batch);
                  const isSoldOut =
                    batch.status === "sold-out" || batch.availableSeats <= 0;
                  const fillPercent =
                    batch.totalSeats > 0
                      ? Math.min(
                          100,
                          Math.max(
                            0,
                            Math.round(
                              ((batch.totalSeats - batch.availableSeats) /
                                batch.totalSeats) *
                                100
                            )
                          )
                        )
                      : 100;

                  return (
                    <tr
                      key={batch.id}
                      className={`transition-colors hover:bg-[#F2551D]/[0.04] ${
                        idx % 2 === 1 ? "bg-[#F6F7F9]/60" : "bg-white"
                      }`}
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-label inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] text-xs font-bold text-white">
                            {String(batch.batchNumber).padStart(2, "0")}
                          </span>
                          <div>
                            <p className="font-heading font-bold text-[#111418]">
                              Batch {batch.batchNumber}
                            </p>
                            {batch.highlight && (
                              <p className="text-[11px] font-medium text-[#C94112]">
                                {batch.highlight}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="font-mono-label px-4 py-3.5 text-[13px] font-semibold text-[#111418]">
                        {batch.checkIn}
                      </td>

                      <td className="font-mono-label px-4 py-3.5 text-[13px] font-semibold text-[#111418]">
                        {batch.checkOut}
                      </td>

                      <td className="px-4 py-3.5 text-xs font-medium text-[#4B5563]">
                        {config.durationLabel}
                      </td>

                      <td className="px-4 py-3.5">
                        <span className="font-heading text-[15px] font-extrabold text-[#111418]">
                          {config.currencySymbol}
                          {formatINR(batchPrice)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="max-w-[200px]">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusInfo.badgeClass}`}
                            >
                              {batch.status === "filling-fast" ? (
                                <Flame
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              ) : (
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`}
                                />
                              )}
                              <span>{statusInfo.label}</span>
                            </span>
                            <span className="font-mono-label text-[11px] font-semibold text-[#4B5563]">
                              {isSoldOut
                                ? "0 left"
                                : `${batch.availableSeats}/${batch.totalSeats} left`}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                            <div
                              className={`h-full rounded-full ${statusInfo.barClass}`}
                              style={{ width: `${fillPercent}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => openBatchBookingModal(batch)}
                          className={`btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold ${
                            isSoldOut
                              ? "border border-[#E5E7EB] bg-[#F6F7F9] text-[#111418] hover:border-[#111418]"
                              : "bg-[#25D366] text-[#053D1D] hover:bg-[#1ebe5d]"
                          }`}
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>{isSoldOut ? "Waitlist" : "Book on WhatsApp"}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile / Tablet Card Grid View */}
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:hidden">
            {filteredBatches.map((batch) => {
              const statusInfo = STATUS_META[batch.status];
              const batchPrice = getBatchPrice(batch);
              const isSoldOut =
                batch.status === "sold-out" || batch.availableSeats <= 0;
              const fillPercent =
                batch.totalSeats > 0
                  ? Math.min(
                      100,
                      Math.max(
                        0,
                        Math.round(
                          ((batch.totalSeats - batch.availableSeats) /
                            batch.totalSeats) *
                            100
                        )
                      )
                    )
                  : 100;

              return (
                <article
                  key={batch.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/60 p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-label inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] text-xs font-bold text-white">
                          {String(batch.batchNumber).padStart(2, "0")}
                        </span>
                        <div>
                          <h4 className="font-heading text-base font-extrabold text-[#111418]">
                            Batch {batch.batchNumber}
                          </h4>
                          {batch.highlight && (
                            <p className="text-[11px] font-semibold text-[#C94112]">
                              {batch.highlight}
                            </p>
                          )}
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${statusInfo.badgeClass}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`}
                        />
                        <span>{statusInfo.label}</span>
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-[#E5E7EB] bg-white p-2.5">
                      <div>
                        <p className="font-mono-label text-[10px] uppercase text-[#6B7280]">
                          Check-in
                        </p>
                        <p className="font-mono-label mt-0.5 text-xs font-bold text-[#111418]">
                          {batch.checkIn}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-label text-[10px] uppercase text-[#6B7280]">
                          Check-out
                        </p>
                        <p className="font-mono-label mt-0.5 text-xs font-bold text-[#111418]">
                          {batch.checkOut}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#4B5563]">
                        {config.durationLabel}
                      </span>
                      <span className="font-heading text-base font-extrabold text-[#111418]">
                        {config.currencySymbol}
                        {formatINR(batchPrice)}
                        <span className="text-[11px] font-normal text-[#6B7280]">
                          {" "}
                          / person
                        </span>
                      </span>
                    </div>

                    <div className="mt-2.5">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[#4B5563]">
                        <span>Slot Availability</span>
                        <span>
                          {isSoldOut
                            ? "Sold Out"
                            : `${batch.availableSeats} of ${batch.totalSeats} seats left`}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                        <div
                          className={`h-full rounded-full ${statusInfo.barClass}`}
                          style={{ width: `${fillPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBatchBookingModal(batch)}
                    className={`btn-lift btn-sport mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-bold ${
                      isSoldOut
                        ? "border border-[#E5E7EB] bg-white text-[#111418]"
                        : "bg-[#25D366] text-[#053D1D]"
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isSoldOut ? "Join Waitlist on WhatsApp" : "Book on WhatsApp"}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>

          {filteredBatches.length === 0 && (
            <div className="mt-6 rounded-2xl border border-dashed border-[#E5E7EB] bg-[#F6F7F9] p-8 text-center">
              <p className="font-heading text-base font-bold text-[#111418]">
                No batches match this filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setMonthFilter("all");
                  setOnlyAvailable(false);
                }}
                className="mt-3 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-bold text-white hover:bg-[#F2551D] hover:text-[#0A0A0A]"
              >
                Show All Batches
              </button>
            </div>
          )}

          {/* Footer note under table */}
          <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-[#E5E7EB] pt-4 text-xs text-[#4B5563] sm:flex-row sm:items-center">
            <p>
              Need custom dates or a private group batch? Message us on WhatsApp{" "}
              <a
                href={siteConfig.contact.whatsappDefaultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#C94112] hover:underline"
              >
                +91 97979 69932
              </a>
              .
            </p>
            <Link
              href="/admin"
              className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#4B5563] hover:text-[#C94112]"
            >
              Admin: Manage Batches →
            </Link>
          </div>
        </div>

        {/* 3. PACKAGE INCLUSIONS, EXCLUSIONS & TRAVEL COMPANY PARTNER BLOCK */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Package Includes */}
          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#16A34A]">
                  ALL-INCLUSIVE COURSE PACKAGE
                </p>
                <h3 className="font-heading mt-1 text-xl font-extrabold text-[#111418] sm:text-2xl">
                  Package Includes
                </h3>
              </div>
              <span className="font-heading rounded-full bg-[#F2551D]/12 px-3.5 py-1.5 text-sm font-extrabold text-[#C94112]">
                {config.currencySymbol}
                {formatINR(config.pricePerPerson)} / Person
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {config.inclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E5E7EB]/80 bg-[#F6F7F9]/75 px-3.5 py-3 text-sm font-semibold text-[#111418]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exclusions + B2B Travel Companies */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-6">
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                NOT INCLUDED
              </p>
              <h3 className="font-heading mt-1 text-xl font-extrabold text-[#111418]">
                Exclusions
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {config.exclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9]/60 px-3.5 py-2.5 text-sm font-medium text-[#4B5563]"
                  >
                    <XCircle
                      className="h-4 w-4 shrink-0 text-[#C94112]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Travel Companies & Group B2B Card */}
            <div className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#F2551D]/35 bg-[#0A0A0A] p-6 text-white">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F2551D]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F2551D]">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>FOR TRAVEL COMPANIES &amp; GROUPS</span>
                </div>
                <h3 className="font-heading mt-3 text-xl font-extrabold text-white">
                  B2B Partner &amp; Travel Agency Bookings
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  Tour operators, adventure clubs, college groups, and corporate
                  teams can reserve bulk slots across Winter 2026–27 batches or
                  request dedicated custom-date ski courses directly on WhatsApp.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={b2bDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift btn-sport inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-extrabold text-[#053D1D] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp B2B Desk</span>
                </a>
                <a
                  href={siteConfig.contact.telHref}
                  className="btn-lift btn-sport inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 px-4 py-3 text-xs font-bold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3B. CANCELLATION & REFUND POLICY (PRE-BOOKING NOTICE) */}
        <CancellationPolicyCard variant="full" />

        {/* 4. PROFESSIONAL SKI INSTRUCTORS & TEAM PROFILES */}
        {showInstructors && (
          <div className="rounded-[24px] border border-white/10 bg-[#0A0A0A] p-6 text-white sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
                  CERTIFIED LOCAL EXPERTS · ON-SLOPE SUPERVISION
                </p>
                <h3 className="font-heading mt-1 text-2xl font-extrabold tracking-tight text-white">
                  Our Professional Ski Instructors &amp; Team
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
                  Every Winter 2026–27 batch is led by National Ski Players, a
                  Former IISM Instructor, and veteran Gulmarg mountain coaches.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAllInstructors((prev) => !prev)}
                  className="rounded-lg border border-white/20 bg-white/[0.06] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-[#F2551D] hover:text-[#F2551D]"
                >
                  {showAllInstructors
                    ? "Show Ski Course Leads (4)"
                    : `Show Full Team (${teamMembers.length})`}
                </button>
                <Link
                  href="/team"
                  className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-3.5 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
                >
                  <span>Full Team Profiles</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {displayedInstructors.map((member) => {
                const instructorWaHref = buildWhatsAppUrl(
                  `Hi Gulmarg Ski Mount Adventures, I'd like to enquire about the Winter 2026–27 Skiing Course with ${member.name} (${member.role}).`
                );
                return (
                  <article
                    key={member.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#141414] transition-all hover:border-[#F2551D]/55"
                  >
                    <div className="relative h-52 w-full overflow-hidden bg-[#0E0E0E]">
                      <Image
                        src={member.photo}
                        alt={member.photoAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="card-zoom-img object-cover"
                        style={{
                          objectPosition: member.photoPosition ?? "50% 22%",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"
                      />
                      <span className="font-mono-label absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#0A0A0A]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F2551D] backdrop-blur-sm">
                        <Award className="h-3 w-3" aria-hidden="true" />
                        <span>{member.experienceBadge}</span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h4 className="font-heading text-base font-extrabold text-white">
                          {member.name}
                        </h4>
                        <p className="mt-0.5 text-xs font-semibold text-[#F2551D]">
                          {member.role}
                        </p>
                        <p className="mt-2 flex items-start gap-1.5 text-[11px] font-medium text-white/80">
                          <ShieldCheck
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2551D]"
                            aria-hidden="true"
                          />
                          <span>{member.qualifications.join(" · ")}</span>
                        </p>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/65">
                          {member.bio}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-white/10 pt-3">
                        <a
                          href={instructorWaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#25D366] hover:underline"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Train with {member.firstName}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. REAL SKIING TRAINING PHOTOS & VIDEOS */}
        {showMedia && (
          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                  REAL GULMARG ACTION · ON THE SLOPES
                </p>
                <h3 className="font-heading mt-1 text-2xl font-extrabold tracking-tight text-[#111418]">
                  Real Skiing Training Photos &amp; Videos
                </h3>
                <p className="mt-1 text-sm text-[#4B5563]">
                  See our actual Gulmarg training sessions, fitted ski gear, and
                  instructor-led snow runs.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Training media type"
                className="inline-flex rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === "photos"}
                  onClick={() => setMediaTab("photos")}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                    mediaTab === "photos"
                      ? "bg-[#0A0A0A] text-white"
                      : "text-[#4B5563] hover:text-[#111418]"
                  }`}
                >
                  Training Photos ({trainingPhotos.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === "videos"}
                  onClick={() => setMediaTab("videos")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                    mediaTab === "videos"
                      ? "bg-[#F2551D] text-[#0A0A0A]"
                      : "text-[#4B5563] hover:text-[#111418]"
                  }`}
                >
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Training Videos ({config.trainingVideos.length})</span>
                </button>
              </div>
            </div>

            {/* Photos Grid */}
            {mediaTab === "photos" && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {trainingPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0A0A0A] text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="card-zoom-img object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/20 to-transparent"
                    />
                    <span className="font-mono-label absolute left-3.5 top-3.5 rounded-full bg-[#0A0A0A]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F2551D] backdrop-blur-sm">
                      {photo.tag}
                    </span>
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                      <p className="font-heading text-base font-bold leading-snug">
                        {photo.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-white/75">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Videos Grid */}
            {mediaTab === "videos" && (
              <div className="mt-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {config.trainingVideos.map((vid) => (
                    <article
                      key={vid.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveVideo(vid)}
                        aria-label={`Play training video: ${vid.title}`}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A] text-left"
                      >
                        <Image
                          src={vid.thumbnail}
                          alt={vid.thumbnailAlt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="card-zoom-img object-cover opacity-85"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/25 to-transparent"
                        />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F2551D] text-[#0A0A0A] shadow-lg transition-transform duration-200 group-hover:scale-110">
                            <Play
                              className="ml-0.5 h-6 w-6 fill-current"
                              aria-hidden="true"
                            />
                          </span>
                        </span>
                        <span className="font-mono-label absolute bottom-3 right-3 rounded-md bg-[#0A0A0A]/85 px-2 py-0.5 text-[11px] font-semibold text-white">
                          {vid.duration}
                        </span>
                        <span className="font-mono-label absolute left-3 top-3 rounded-full bg-[#0A0A0A]/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                          {vid.platform === "youtube"
                            ? "YouTube Video"
                            : vid.platform === "mp4"
                            ? "HD Training Clip"
                            : "Instagram Reel"}
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h4 className="font-heading text-base font-extrabold text-[#111418]">
                            {vid.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                            {vid.subtitle}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#E5E7EB] pt-3">
                          <button
                            type="button"
                            onClick={() => setActiveVideo(vid)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C94112] hover:underline"
                          >
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Watch Video</span>
                          </button>
                          <a
                            href={buildWhatsAppUrl(
                              `Hi Gulmarg Ski Mount Adventures, please share more skiing training videos for the Winter 2026–27 course.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-[#4B5563] hover:text-[#111418]"
                          >
                            Request Clips →
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 py-3 text-xs text-[#4B5563]">
                  <span>
                    Want to see daily live snow &amp; skiing training reels from
                    Gulmarg?
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#111418] hover:text-[#C94112]"
                    >
                      <span>Watch on Instagram @skimount_</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        "Hi Gulmarg Ski Mount Adventures, please send me recent skiing training videos on WhatsApp."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#053D1D] underline decoration-[#25D366] decoration-2 underline-offset-4"
                    >
                      <span>Get Videos on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* PHOTO LIGHTBOX MODAL */}
      {activePhoto && activePhotoIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Training photo: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/95 p-4 backdrop-blur-md"
          onClick={closePhoto}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F2551D]">
                  {activePhotoIdx + 1} / {trainingPhotos.length} ·{" "}
                  {activePhoto.tag}
                </p>
                <p className="font-heading text-lg font-bold">
                  {activePhoto.title}
                </p>
              </div>
              <button
                type="button"
                onClick={closePhoto}
                aria-label="Close photo lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#141414] text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#141414]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <p className="mt-3 text-center text-sm text-white/80">
              {activePhoto.caption}
            </p>

            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={prevPhoto}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 bg-[#141414] px-4 text-xs font-semibold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 bg-[#141414] px-4 text-xs font-semibold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIDEO PLAYER MODAL */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Training video: ${activeVideo.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/92 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#141414] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#F2551D]">
                  SKIING TRAINING VIDEO · {activeVideo.duration}
                </p>
                <h4 className="font-heading text-lg font-bold text-white">
                  {activeVideo.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {(() => {
              const ytEmbed = getYouTubeEmbedUrl(activeVideo.videoUrl);
              if (ytEmbed) {
                return (
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      src={ytEmbed}
                      title={activeVideo.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                );
              }
              if (isDirectVideoUrl(activeVideo.videoUrl)) {
                return (
                  <div className="aspect-video w-full bg-black">
                    <video
                      src={activeVideo.videoUrl}
                      poster={activeVideo.thumbnail}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full"
                    />
                  </div>
                );
              }
              return (
                <div className="relative aspect-video w-full overflow-hidden bg-[#0A0A0A]">
                  <Image
                    src={activeVideo.thumbnail}
                    alt={activeVideo.thumbnailAlt}
                    fill
                    sizes="90vw"
                    className="object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0A0A]/55 p-6 text-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F2551D] text-[#0A0A0A]">
                      <Video className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <p className="font-heading mt-4 text-xl font-bold text-white">
                      {activeVideo.title}
                    </p>
                    <p className="mt-1.5 max-w-md text-xs text-white/80 sm:text-sm">
                      {activeVideo.subtitle}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={activeVideo.videoUrl || siteConfig.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-lift btn-sport inline-flex items-center gap-2 rounded-lg bg-[#F2551D] px-5 py-2.5 text-xs font-bold text-[#0A0A0A]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Open Training Reel on Instagram</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `Hi Gulmarg Ski Mount Adventures, please share the "${activeVideo.title}" skiing training video on WhatsApp.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-lift btn-sport inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#053D1D]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Get Full Clip on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* PRE-BOOKING CONFIRMATION & CANCELLATION POLICY MODAL */}
      {pendingBookingBatch &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Confirm booking for Batch ${pendingBookingBatch.batchNumber}`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0A0A]/85 p-4 backdrop-blur-sm"
            onClick={() => setPendingBookingBatch(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xl sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#E5E7EB] pb-4">
                <div>
                  <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C94112]">
                    REVIEW POLICY BEFORE BOOKING &amp; ADVANCE PAYMENT
                  </p>
                  <h4 className="font-heading mt-1 text-xl font-extrabold text-[#111418]">
                    Batch {pendingBookingBatch.batchNumber}:{" "}
                    {pendingBookingBatch.checkIn} –{" "}
                    {pendingBookingBatch.checkOut}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#4B5563]">
                    {config.durationLabel} ·{" "}
                    <strong className="text-[#111418]">
                      {config.currencySymbol}
                      {formatINR(getBatchPrice(pendingBookingBatch))} per person
                    </strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingBookingBatch(null)}
                  aria-label="Close booking policy confirmation"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] text-[#4B5563] hover:border-[#111418] hover:text-[#111418]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4">
                <CancellationPolicyCard variant="compact" />
              </div>

              <div className="mt-4">
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] p-3 text-xs leading-relaxed text-[#111418]">
                  <input
                    type="checkbox"
                    checked={modalPolicyAccepted}
                    onChange={(e) => {
                      setModalPolicyAccepted(e.target.checked);
                      if (e.target.checked) setModalPolicyError(false);
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#F2551D]"
                  />
                  <span>
                    I have read and agree to the{" "}
                    <Link
                      href="/cancellation-policy"
                      target="_blank"
                      className="font-bold text-[#C94112] underline"
                    >
                      Cancellation &amp; Refund Policy
                    </Link>{" "}
                    before confirming my booking and making advance payment.
                  </span>
                </label>
                {modalPolicyError && (
                  <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                    Please confirm that you have reviewed the Cancellation &amp;
                    Refund Policy before continuing.
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setPendingBookingBatch(null)}
                  className="rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-bold text-[#4B5563] hover:border-[#111418] hover:text-[#111418]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmBatchModal}
                  className="btn-lift btn-sport inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-[#053D1D] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm &amp; Continue to WhatsApp</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
