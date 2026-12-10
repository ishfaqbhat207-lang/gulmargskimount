"use client";

import { useEffect, useRef, useState } from "react";
import type { ActivitySeason } from "@/data/activities";

const TABS: { id: "all" | ActivitySeason; label: string }[] = [
  { id: "all", label: "All" },
  { id: "winter", label: "Winter" },
  { id: "summer", label: "Summer" },
  { id: "all-season", label: "All-season" },
];

export function ActivitiesTabs() {
  const [activeTab, setActiveTab] = useState<"all" | ActivitySeason>("all");
  const isFirst = useRef(true);

  useEffect(() => {
    const onMatch = (e: Event) => {
      const detail = (e as CustomEvent<{ isSummer?: boolean }>).detail;
      if (detail?.isSummer) {
        setActiveTab("summer");
      }
    };
    window.addEventListener("gsm:match", onMatch);
    return () => window.removeEventListener("gsm:match", onMatch);
  }, []);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    const root = document.getElementById("activities");
    if (!root) return;
    const cards = root.querySelectorAll<HTMLElement>("[data-activity-season]");
    cards.forEach((card) => {
      const season = card.getAttribute("data-activity-season");
      const show = activeTab === "all" || season === activeTab;
      card.style.display = show ? "" : "none";
    });
    const track = document.getElementById("activities-tiles-slider-track");
    if (track) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    }
    window.dispatchEvent(new CustomEvent("gsm:activities-filter-changed"));
  }, [activeTab]);

  return (
    <div
      role="tablist"
      aria-label="Filter activities by season"
      className="inline-flex flex-wrap gap-2 rounded-2xl bg-[#F6F7F9] p-1.5"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? "bg-[#0A0A0A] text-white shadow-sm"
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
