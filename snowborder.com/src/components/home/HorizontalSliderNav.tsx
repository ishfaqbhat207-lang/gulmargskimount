"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalSliderNavProps {
  trackId: string;
  filterEventName?: string;
  prevLabel?: string;
  nextLabel?: string;
}

/**
 * Previous / Next arrow buttons synchronized with a horizontal snap-scroll track.
 */
export function HorizontalSliderNav({
  trackId,
  filterEventName,
  prevLabel = "Previous items",
  nextLabel = "Next items",
}: HorizontalSliderNavProps) {
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncButtons = useCallback(() => {
    const track = document.getElementById(trackId);
    if (!track) return;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8);
  }, [trackId]);

  useEffect(() => {
    const track = document.getElementById(trackId);
    if (!track) return;
    syncButtons();
    track.addEventListener("scroll", syncButtons, { passive: true });
    window.addEventListener("resize", syncButtons, { passive: true });
    if (filterEventName) {
      window.addEventListener(filterEventName, syncButtons);
    }
    return () => {
      track.removeEventListener("scroll", syncButtons);
      window.removeEventListener("resize", syncButtons);
      if (filterEventName) {
        window.removeEventListener(filterEventName, syncButtons);
      }
    };
  }, [trackId, filterEventName, syncButtons]);

  const slideBy = (dir: -1 | 1) => {
    const track = document.getElementById(trackId);
    if (!track) return;
    const step = Math.max(300, Math.round(track.clientWidth * 0.78));
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => slideBy(-1)}
        disabled={!canPrev}
        aria-label={prevLabel}
        className="btn-sport inline-flex h-9 w-9 items-center justify-center border border-[#111418]/20 bg-white text-[#111418] transition-colors hover:border-[#F2551D] hover:bg-[#F2551D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => slideBy(1)}
        disabled={!canNext}
        aria-label={nextLabel}
        className="btn-sport inline-flex h-9 w-9 items-center justify-center border border-[#111418]/20 bg-white text-[#111418] transition-colors hover:border-[#F2551D] hover:bg-[#F2551D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
