"use client";

import { useEffect, useState } from "react";
import type { PackageCategory } from "@/data/packages";

const PACKAGE_TABS: { id: "all" | PackageCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "beginners", label: "Beginners" },
  { id: "powder", label: "Powder & Backcountry" },
  { id: "families", label: "Families" },
  { id: "summer", label: "Summer Adventures" },
];

export function PackagesTabs() {
  const [activeFilter, setActiveFilter] = useState<"all" | PackageCategory>(
    "all"
  );

  useEffect(() => {
    const onMatch = (e: Event) => {
      const detail = (
        e as CustomEvent<{ packageFilter?: "all" | PackageCategory; isSummer?: boolean }>
      ).detail;
      if (detail?.isSummer) {
        setActiveFilter("summer");
      } else if (detail?.packageFilter) {
        setActiveFilter(detail.packageFilter);
      }
    };
    window.addEventListener("gsm:match", onMatch);
    return () => window.removeEventListener("gsm:match", onMatch);
  }, []);

  useEffect(() => {
    const root = document.getElementById("packages");
    if (!root) return;
    const cards = root.querySelectorAll<HTMLElement>("[data-package-category]");
    cards.forEach((card) => {
      const cat = card.getAttribute("data-package-category");
      const show = activeFilter === "all" || cat === activeFilter;
      card.style.display = show ? "" : "none";
    });
    const track = document.getElementById("packages-slider-track");
    if (track) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    }
    window.dispatchEvent(new CustomEvent("gsm:packages-filter-changed"));
  }, [activeFilter]);

  return (
    <div
      role="tablist"
      aria-label="Filter ski and summer packages"
      className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#E5E7EB] bg-white p-1"
    >
      {PACKAGE_TABS.map((tab) => {
        const isActive = activeFilter === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveFilter(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-[13px] ${
              isActive
                ? "bg-[#0A0A0A] text-white"
                : "text-[#4B5563] hover:text-[#111418]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
