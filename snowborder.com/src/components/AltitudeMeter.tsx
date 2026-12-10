"use client";

import { useEffect, useState } from "react";

const MIN_ALTITUDE = 2650;
const MAX_ALTITUDE = 3980;

function getZoneLabel(alt: number) {
  if (alt < 2950) return "Gulmarg valley";
  if (alt < 3300) return "Kongdori";
  if (alt < 3650) return "Mary's Shoulder";
  return "Summit";
}

export function AltitudeMeter() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const p = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setProgress(p);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const altitude = Math.round(
    MIN_ALTITUDE + (MAX_ALTITUDE - MIN_ALTITUDE) * progress
  );
  const formattedAltitude = altitude.toLocaleString("en-US");
  const zoneLabel = getZoneLabel(altitude);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-2.5 rounded-full border border-white/15 bg-[#0A0A0A]/85 px-2.5 py-4 text-white shadow-lg lg:flex"
    >
      <div className="flex flex-col items-end text-right">
        <span className="font-mono-label text-[9px] font-semibold tracking-[0.2em] text-[#F2551D]">
          ALTITUDE
        </span>
        <span className="font-mono-label mt-0.5 text-[11px] font-semibold text-white">
          ~{formattedAltitude} m
        </span>
        <span className="font-mono-label text-[9px] text-white/65">
          {zoneLabel}
        </span>
      </div>

      <div className="relative h-24 w-1 overflow-hidden rounded-full bg-white/15">
        <div
          className="absolute inset-0 origin-bottom rounded-full bg-[#F2551D] transition-transform duration-150"
          style={{ transform: `scaleY(${Math.max(0.08, progress)})` }}
        />
      </div>
    </div>
  );
}
