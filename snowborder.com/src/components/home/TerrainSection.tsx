import { ArrowRight } from "lucide-react";
import { siteConfig, terrainLevels, type TerrainLevel } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

function DifficultyMarker({ type }: { type: TerrainLevel["symbolType"] }) {
  switch (type) {
    case "green-circle":
      return (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 rounded-full bg-[#22C55E]"
        />
      );
    case "blue-square":
      return (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 rounded-[3px] bg-[#3B82F6]"
        />
      );
    case "red-square":
      return (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 rounded-[3px] bg-[#EF4444]"
        />
      );
    case "black-diamond":
      return (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 rotate-45 border border-white/75 bg-[#0A0A0A]"
        />
      );
    case "double-diamond":
      return (
        <span aria-hidden="true" className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rotate-45 border border-[#F2551D] bg-[#0A0A0A]" />
          <span className="inline-block h-3 w-3 rotate-45 border border-[#F2551D] bg-[#0A0A0A]" />
        </span>
      );
  }
}

const STEP_OFFSETS = [
  "lg:mt-24",
  "lg:mt-18",
  "lg:mt-12",
  "lg:mt-6",
  "lg:mt-0",
];

export function TerrainSection() {
  return (
    <section
      id="terrain"
      aria-labelledby="terrain-heading"
      className="cv-section bg-[#0A0A0A] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
                (03) TERRAIN
              </p>
              <h2
                id="terrain-heading"
                className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[36px]"
              >
                From beginner slopes to Himalayan backcountry
              </h2>
              <p className="mt-2.5 text-sm text-white/70 sm:text-base">
                A mountain that grows with your ability.
              </p>
            </div>

            <a
              href={siteConfig.contact.whatsappDefaultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lift btn-sport inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#F2551D] px-5 py-2.5 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
            >
              <span>Ask which level suits you</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* 5 Stepped Terrain Cards */}
        <div className="mt-14 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {terrainLevels.map((level, idx) => (
            <Reveal
              key={level.id}
              delay={idx * 0.08}
              className={STEP_OFFSETS[idx] ?? ""}
            >
              <article className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#141414] p-6 transition-colors hover:border-[#F2551D]/60">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2">
                      <DifficultyMarker type={level.symbolType} />
                      <span className="font-mono-label text-[11px] uppercase tracking-wider text-white/70">
                        {level.difficultyLabel}
                      </span>
                    </span>
                    <span className="font-mono-label text-xs font-semibold text-[#F2551D]">
                      {level.elevation}
                    </span>
                  </div>

                  <h3 className="font-heading mt-5 text-xl font-extrabold tracking-tight text-white">
                    {level.name}
                  </h3>
                  <p className="font-mono-label mt-1 text-xs text-white/60">
                    {level.audience}
                  </p>
                </div>

                <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/75">
                  {level.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
