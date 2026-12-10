"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { heroServices, siteConfig } from "@/data/site";

const ROTATE_MS = 5000;

export function HeroEditorial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeService = heroServices[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Auto-rotate featured card index every 5s unless paused or reduced motion
  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((curr) => (curr + 1) % heroServices.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion]);

  return (
    <section
      aria-label="Gulmarg Ski Mount Adventures hero"
      className="relative bg-[#0A0A0A] text-white lg:min-h-[760px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto flex max-w-[1600px] flex-col lg:min-h-[760px] lg:flex-row">
        {/* RIGHT PHOTO AREA: single crisp high-quality hero image */}
        <div className="relative order-1 w-full lg:order-2 lg:w-[63%] lg:self-stretch">
          <div className="relative h-[60vh] min-h-[380px] w-full overflow-hidden lg:h-full lg:min-h-[760px]">
            <Image
              src="/images/gulmarg-ski-jump-hero.webp"
              alt="Skier jumping high above snow-covered Himalayan peaks in Gulmarg – Gulmarg Ski Mount Adventures"
              fill
              priority
              fetchPriority="high"
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 63vw"
              className="object-cover object-center"
            />

            {/* Subtle dark scrim for contrast */}
            <div
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-[#0A0A0A]/25"
              aria-hidden="true"
            />

            {/* 160px left edge gradient blend on desktop */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-40 bg-gradient-to-r from-[#0A0A0A] to-transparent lg:block"
              aria-hidden="true"
            />

            {/* Vertical Coordinates on Right Edge */}
            <div
              aria-hidden="true"
              className="font-mono-label pointer-events-none absolute right-4 top-28 z-20 hidden text-[11px] font-medium tracking-[0.26em] text-white/80 [writing-mode:vertical-rl] lg:block"
            >
              {siteConfig.contact.coordinates.label}
            </div>
          </div>

          {/* Featured Glass Card */}
          <div className="relative z-30 mx-4 -mt-16 mb-2 rounded-[20px] border border-white/15 bg-[#141414]/92 p-6 lg:absolute lg:bottom-10 lg:right-10 lg:m-0 lg:w-[430px] lg:bg-[#141414]/75 lg:backdrop-blur-md">
            <div className="font-mono-label flex items-center justify-between text-xs uppercase tracking-[0.18em]">
              <span className="font-semibold text-[#F2551D]">
                {activeService.number} / 0{heroServices.length}
              </span>
              <span className="text-white/75">FEATURED</span>
            </div>

            <h2 className="font-heading mt-2.5 text-xl font-bold tracking-tight text-white sm:text-[22px]">
              {activeService.title}
            </h2>

            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/80">
              {activeService.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link
                href={activeService.href}
                className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-4 py-2 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
              >
                <span>Explore course</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <a
                href={siteConfig.contact.whatsappDefaultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-[13px] font-bold text-[#053D1D]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* 6-segment progress bar */}
            <div
              className="mt-5 grid grid-cols-6 gap-1.5"
              role="tablist"
              aria-label="Hero featured service progress"
            >
              {heroServices.map((srv, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${srv.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className="relative h-1.5 overflow-hidden rounded-full bg-white/20"
                  >
                    {isActive && (
                      <span
                        key={`${activeIndex}-${isPaused ? "p" : "r"}`}
                        className={`absolute inset-0 rounded-full bg-[#F2551D] ${
                          !isPaused && !reducedMotion
                            ? "animate-hero-progress"
                            : ""
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* LEFT DARK PANEL */}
        <div className="order-2 flex w-full flex-col justify-between bg-[#0A0A0A] px-4 pb-12 pt-8 sm:px-8 lg:order-1 lg:w-[37%] lg:px-12 lg:pb-12 lg:pt-28">
          <div>
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
              [ GULMARG · J&amp;K · LOCAL TEAM ]
            </p>

            <h1 className="font-heading mt-3 text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white sm:text-5xl xl:text-[62px]">
              SKI.
              <br />
              RIDE.
              <br />
              ESCAPE.
              <span className="sr-only">
                {" "}
                Skiing &amp; Snowboarding Courses in Gulmarg, Kashmir
              </span>
            </h1>

            {/* Mobile horizontal scrollable service pills */}
            <div
              className="mt-6 flex gap-2 overflow-x-auto pb-2 lg:hidden"
              role="tablist"
              aria-label="Select a Gulmarg service"
            >
              {heroServices.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      isActive
                        ? "border-[#F2551D] bg-[#F2551D] text-[#0A0A0A]"
                        : "border-white/20 bg-[#141414] text-white/80 hover:border-white/40"
                    }`}
                  >
                    <span className="font-mono-label mr-1.5 text-[11px]">
                      {service.number}
                    </span>
                    {service.title}
                  </button>
                );
              })}
            </div>

            {/* Desktop numbered service index */}
            <ul
              className="mt-7 hidden border-t border-white/12 lg:block"
              aria-label="Featured services index"
            >
              {heroServices.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={service.id} className="border-b border-white/12">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? "true" : undefined}
                      className="flex w-full items-center justify-between py-3 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono-label text-[11px] font-medium ${
                            isActive ? "text-[#F2551D]" : "text-white/60"
                          }`}
                        >
                          {service.number}
                        </span>
                        <span
                          className={`font-heading font-bold transition-all duration-200 ${
                            isActive
                              ? "text-[20px] text-white"
                              : "text-[17px] text-white/60 hover:text-white/85"
                          }`}
                        >
                          {service.title}
                        </span>
                      </span>

                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                          isActive
                            ? "translate-x-0 text-[#F2551D] opacity-100"
                            : "-translate-x-2 opacity-0"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bottom-left Scroll indicator */}
          <div className="mt-8 hidden items-center gap-3 lg:flex">
            <a
              href="#trip-matcher"
              className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
            >
              <span className="h-[1px] w-10 bg-white/35 transition-all group-hover:w-14 group-hover:bg-[#F2551D]" />
              <span className="font-mono-label">Scroll</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
