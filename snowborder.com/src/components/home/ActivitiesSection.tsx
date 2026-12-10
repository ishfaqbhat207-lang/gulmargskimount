"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLiveActivities } from "@/lib/adminStore";
import { DynamicIcon } from "@/components/Icons";
import { Reveal } from "@/components/MotionPrimitives";
import { ActivitiesTabs } from "./ActivitiesFilterShell";
import { HorizontalSliderNav } from "./HorizontalSliderNav";

export function ActivitiesSection() {
  const enabledActivities = useLiveActivities().filter((a) => a.enabled);
  const photoActivities = enabledActivities.filter((a) => Boolean(a.image));
  const tileActivities = enabledActivities.filter((a) => !a.image);

  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="bg-white px-4 pb-12 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:px-10 lg:pb-16 lg:pt-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                (01) ACTIVITIES
              </p>
              <h2
                id="activities-heading"
                className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
              >
                Experience every season
              </h2>
            </div>

            <ActivitiesTabs />
          </div>
        </Reveal>

        {/* Photo Activity Cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photoActivities.map((activity) => (
            <article
              key={activity.slug}
              data-activity-season={activity.season}
              className="activity-item group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white transition-all duration-300 hover:shadow-xl"
            >
              <Link
                href={`/activities/${activity.slug}`}
                prefetch={false}
                className="flex h-full flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[20px] bg-[#0A0A0A]">
                  <Image
                    src={activity.image!}
                    alt={
                      activity.imageAlt ||
                      `${activity.title} in Gulmarg – Gulmarg Ski Mount Adventures`
                    }
                    width={1200}
                    height={800}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="card-zoom-img h-full w-full object-cover"
                  />
                  <span className="font-mono-label absolute left-4 top-4 rounded-full bg-[#0A0A0A]/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
                    {activity.season}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2551D]/10 text-[#C94112]">
                          <DynamicIcon
                            name={activity.iconName}
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </span>
                        <h3 className="font-heading text-xl font-extrabold tracking-tight text-[#111418] group-hover:text-[#C94112]">
                          {activity.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-[#4B5563] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2551D]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {activity.shortDescription}
                    </p>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Compact Icon Tiles Slider */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4B5563]">
            More seasonal activities
          </p>
          <HorizontalSliderNav
            trackId="activities-tiles-slider-track"
            filterEventName="gsm:activities-filter-changed"
            prevLabel="Previous activities"
            nextLabel="Next activities"
          />
        </div>

        <div
          id="activities-tiles-slider-track"
          role="region"
          aria-label="Seasonal activities carousel"
          className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        >
          {tileActivities.map((activity) => (
            <article
              key={activity.slug}
              data-activity-season={activity.season}
              className="activity-item group flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/60 p-5 transition-all duration-300 hover:border-[#F2551D]/50 hover:bg-white hover:shadow-md sm:w-[calc(50%-8px)] sm:max-w-none lg:w-[calc(25%-12px)]"
            >
              <Link
                href={`/activities/${activity.slug}`}
                prefetch={false}
                className="flex h-full flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2551D]/12 text-[#C94112]">
                      <DynamicIcon
                        name={activity.iconName}
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-mono-label text-[10px] font-semibold uppercase tracking-widest text-[#4B5563]">
                      {activity.season}
                    </span>
                  </div>

                  <h3 className="font-heading mt-4 text-lg font-extrabold tracking-tight text-[#111418] group-hover:text-[#C94112]">
                    {activity.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                    {activity.shortDescription}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111418] group-hover:text-[#C94112]">
                  <span>Explore activity</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
