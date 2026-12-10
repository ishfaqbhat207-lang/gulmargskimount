"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import {
  teamMembers,
  teamStats,
  type InstructorDiscipline,
  type TeamMember,
} from "@/data/team";
import { Reveal } from "@/components/MotionPrimitives";

type FilterValue = "all" | InstructorDiscipline;

interface TeamSectionProps {
  eyebrow?: string;
  showPageLink?: boolean;
  showCtaBanner?: boolean;
  sectionId?: string;
}

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Instructors" },
  { value: "skiing", label: "Skiing" },
  { value: "snowboarding", label: "Snowboarding" },
  { value: "mountaineering", label: "Mountaineering & Adventure" },
];

function getCountForFilter(filter: FilterValue): number {
  if (filter === "all") return teamMembers.length;
  return teamMembers.filter((m) => m.disciplines.includes(filter)).length;
}

function FeaturedInstructorCard({ member }: { member: TeamMember }) {
  const waHref = buildWhatsAppUrl(
    `Hi ${member.name}, I'd like to book ski lessons or plan a Gulmarg trip with Gulmarg Ski Mount Adventures.`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#F2551D]/40 bg-gradient-to-r from-[#171717] via-[#131313] to-[#0E0E0E] sm:flex-row sm:items-stretch">
      {/* Compact Left Portrait */}
      <div className="relative h-[135px] w-full shrink-0 overflow-hidden bg-[#0E0E0E] sm:h-auto sm:w-[130px]">
        <Image
          src={member.photo}
          alt={member.photoAlt}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, 130px"
          className="card-zoom-img object-cover"
          style={{ objectPosition: member.photoPosition ?? "50% 22%" }}
        />
        <span className="font-mono-label absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#F2551D] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#0A0A0A]">
          <Award className="h-2.5 w-2.5" aria-hidden="true" />
          <span>Owner</span>
        </span>
      </div>

      {/* Compact Content + Actions */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center sm:px-4 sm:py-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-base font-extrabold tracking-tight text-white">
              {member.name}
            </h3>
            <span className="font-mono-label rounded-full border border-[#F2551D]/40 bg-[#F2551D]/15 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-[#F2551D]">
              {member.experienceBadge}
            </span>
          </div>

          <p className="mt-0.5 text-xs font-semibold text-[#F2551D]">
            {member.role}
          </p>

          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-white/85">
            {member.qualifications.map((qual) => (
              <span key={qual} className="inline-flex items-center gap-1">
                <ShieldCheck
                  className="h-3 w-3 shrink-0 text-[#F2551D]"
                  aria-hidden="true"
                />
                <span>{qual}</span>
              </span>
            ))}
          </p>

          <p className="mt-1.5 max-w-2xl text-xs leading-snug text-white/70">
            {member.bio}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-3.5 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Train with {member.firstName}</span>
          </a>
          <a
            href={siteConfig.contact.telHref}
            className="btn-lift btn-sport inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function InstructorCard({ member }: { member: TeamMember }) {
  const waHref = buildWhatsAppUrl(
    `Hi Gulmarg Ski Mount, I'd like to book a session with ${member.name} (${member.role}).`
  );

  return (
    <article className="group flex h-full flex-row items-stretch overflow-hidden rounded-xl border border-white/12 bg-[#141414] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2551D]/55">
      {/* Mini Left Portrait */}
      <div className="relative w-[96px] shrink-0 overflow-hidden bg-[#0E0E0E] sm:w-[106px]">
        <Image
          src={member.photo}
          alt={member.photoAlt}
          fill
          loading="lazy"
          sizes="110px"
          className="card-zoom-img object-cover"
          style={{ objectPosition: member.photoPosition ?? "50% 22%" }}
        />
      </div>

      {/* Mini Right Profile */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-3">
        <div>
          <div className="flex items-start justify-between gap-1.5">
            <h3 className="font-heading truncate text-[13.5px] font-extrabold leading-tight text-white">
              {member.name}
            </h3>
            <span className="font-mono-label shrink-0 rounded-full border border-[#F2551D]/35 bg-[#F2551D]/12 px-1.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-wide text-[#F2551D]">
              {member.experienceBadge
                .replace(" Experience", "")
                .replace("National Ski Mountaineer", "Natl. SkiMo")
                .replace("Former IISM Instructor", "Ex-IISM")}
            </span>
          </div>

          <p className="mt-0.5 truncate text-[11px] font-semibold text-[#F2551D]">
            {member.role}
          </p>

          <p className="mt-1 flex items-start gap-1 text-[10px] font-medium leading-snug text-white/85">
            <ShieldCheck
              className="mt-0.5 h-3 w-3 shrink-0 text-[#F2551D]"
              aria-hidden="true"
            />
            <span>{member.qualifications.join(" · ")}</span>
          </p>

          <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-white/65">
            {member.bio}
          </p>
        </div>

        <div className="mt-2 border-t border-white/10 pt-1.5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-white transition-colors hover:text-[#F2551D]"
          >
            <span>Book with {member.firstName}</span>
            <ArrowRight className="h-3 w-3 text-[#F2551D]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function TeamSection({
  eyebrow = "(05) OUR TEAM · SKI & SNOWBOARD INSTRUCTORS",
  showPageLink = true,
  showCtaBanner = true,
  sectionId = "team",
}: TeamSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const featuredMember =
    activeFilter === "all"
      ? teamMembers.find((m) => m.featured)
      : undefined;

  const gridMembers =
    activeFilter === "all"
      ? teamMembers.filter((m) => !m.featured)
      : teamMembers.filter((m) => m.disciplines.includes(activeFilter));

  const bookTeamHref = buildWhatsAppUrl(
    "Hi Gulmarg Ski Mount, I'd like to book ski or snowboard coaching with your instructor team."
  );

  return (
    <section
      id={sectionId}
      aria-labelledby="team-heading"
      className="cv-section border-y border-white/10 bg-[#0A0A0A] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
                {eyebrow}
              </p>
              <h2
                id="team-heading"
                className="font-heading mt-1 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[34px]"
              >
                Meet our Ski &amp; Snowboard Instructors
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                Our team is one of the biggest strengths of Gulmarg Ski Mount
                Adventures — uniting National Ski Players, a National Ski
                Mountaineering Player, a Former IISM Instructor, and veteran
                snowboard coaches who grew up on Gulmarg&apos;s slopes.
              </p>
            </div>

            {showPageLink && (
              <Link
                href="/team"
                className="btn-lift btn-sport inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/25 bg-white/[0.04] px-4 py-2 text-xs font-bold text-white hover:border-[#F2551D] hover:bg-[#F2551D] hover:text-[#0A0A0A]"
              >
                <span>Dedicated Team Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Ultra-Compact Inline Stats Strip */}
        <Reveal delay={0.05}>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {teamStats.map((stat) => (
              <div
                key={stat.label}
                className="inline-flex items-baseline gap-2 rounded-lg border border-white/10 bg-[#141414] px-3 py-1.5"
              >
                <span className="font-heading text-sm font-extrabold text-[#F2551D]">
                  {stat.value}
                </span>
                <span className="font-mono-label text-[10px] uppercase tracking-[0.1em] text-white/70">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Discipline Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter instructors by discipline"
          className="mt-4 flex flex-wrap items-center gap-1.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value;
            const count = getCountForFilter(option.value);
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.value)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-200 ${
                  isSelected
                    ? "border-[#F2551D] bg-[#F2551D] text-[#0A0A0A]"
                    : "border-white/15 bg-[#141414] text-white/80 hover:border-[#F2551D]/60 hover:text-white"
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`font-mono-label rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isSelected
                      ? "bg-[#0A0A0A]/20 text-[#0A0A0A]"
                      : "bg-white/10 text-white/75"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Owner Row */}
        {featuredMember && (
          <div className="mt-4">
            <FeaturedInstructorCard member={featuredMember} />
          </div>
        )}

        {/* Ultra-Compact Horizontal Instructor Cards (3x2 on Desktop) */}
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {gridMembers.map((member) => (
            <InstructorCard key={member.id} member={member} />
          ))}
        </div>

        {/* Bottom Team CTA Banner */}
        {showCtaBanner && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/12 bg-gradient-to-r from-[#171717] to-[#111111] p-4 sm:flex-row sm:items-center sm:px-5 sm:py-4">
            <div className="max-w-2xl">
              <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
                MATCHED TO YOUR LEVEL
              </p>
              <h3 className="font-heading mt-0.5 text-base font-extrabold text-white sm:text-lg">
                Not sure whether to book ski or snowboard coaching?
              </h3>
              <p className="mt-0.5 text-xs text-white/70">
                Tell us your group size, dates, and skill level — we&apos;ll
                pair you with the right local instructor for your Gulmarg trip.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={bookTeamHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-[#053D1D]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
              <Link
                href="/ski-school"
                className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-bold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <span>Explore Ski School</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
