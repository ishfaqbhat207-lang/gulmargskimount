"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import type { PackageCategory } from "@/data/packages";

const EXPERIENCES = [
  "Learn to Ski / Snowboard",
  "Private Coaching",
  "Family Snow Holiday",
  "Powder & Backcountry",
  "Summer Trekking & Camping",
] as const;

const SKILL_LEVELS = [
  "Complete Beginner",
  "Intermediate",
  "Advanced",
] as const;

const TRAVEL_PERIODS = [
  "Early Winter (Dec)",
  "Peak Snow (Jan–Feb)",
  "Spring Skiing (Mar–Apr)",
  "Summer (May–Oct)",
] as const;

interface TripMatcherProps {
  onMatchPackages?: (filter: "all" | PackageCategory, isSummer: boolean) => void;
}

export function TripMatcher({ onMatchPackages }: TripMatcherProps) {
  const [experience, setExperience] = useState<string>(EXPERIENCES[0]);
  const [skillLevel, setSkillLevel] = useState<string>(SKILL_LEVELS[0]);
  const [period, setPeriod] = useState<string>(TRAVEL_PERIODS[1]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isSummer =
      experience === "Summer Trekking & Camping" ||
      period === "Summer (May–Oct)";

    let targetFilter: "all" | PackageCategory = "all";
    if (isSummer) {
      targetFilter = "summer";
    } else if (
      experience === "Learn to Ski / Snowboard" ||
      experience === "Private Coaching"
    ) {
      targetFilter = "beginners";
    } else if (experience === "Family Snow Holiday") {
      targetFilter = "families";
    } else if (experience === "Powder & Backcountry") {
      targetFilter = "powder";
    }

    onMatchPackages?.(targetFilter, isSummer);
    window.dispatchEvent(
      new CustomEvent("gsm:match", {
        detail: { packageFilter: targetFilter, isSummer },
      })
    );

    const el = document.getElementById("packages");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Gulmarg Ski Mount, I used the Trip Matcher:\n• Experience: ${experience}\n• Skill level: ${skillLevel}\n• Travel period: ${period}\nPlease suggest the best option for me.`
  );

  return (
    <section
      id="trip-matcher"
      aria-label="Trip Matcher"
      className="relative z-30 bg-white px-4 pb-3 pt-6 sm:px-6 sm:pt-7 lg:px-10 lg:pb-4 lg:pt-8"
    >
      <div className="mx-auto max-w-[1440px] rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(10,10,10,0.14)] sm:p-8 lg:p-10">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12"
        >
          <div className="lg:col-span-3">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
              Trip Matcher
            </p>
            <h2 className="font-heading mt-1 text-xl font-bold tracking-tight text-[#111418]">
              Find your perfect package
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
            <div>
              <label
                htmlFor="tm-experience"
                className="font-mono-label mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B5563]"
              >
                Experience
              </label>
              <select
                id="tm-experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-3 text-sm font-medium text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
              >
                {EXPERIENCES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tm-skill"
                className="font-mono-label mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B5563]"
              >
                Skill level
              </label>
              <select
                id="tm-skill"
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-3 text-sm font-medium text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
              >
                {SKILL_LEVELS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tm-period"
                className="font-mono-label mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B5563]"
              >
                Travel period
              </label>
              <select
                id="tm-period"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-3 text-sm font-medium text-[#111418] focus:border-[#F2551D] focus:bg-white focus:outline-none"
              >
                {TRAVEL_PERIODS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:col-span-3 lg:flex-col xl:flex-row">
            <button
              type="submit"
              className="btn-lift btn-sport inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F2551D] px-4 py-2.5 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
            >
              <span>Find Packages</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lift btn-sport inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2.5 text-[13px] font-bold text-[#053D1D]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
