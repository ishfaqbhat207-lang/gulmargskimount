import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { enabledActivities } from "@/data/activities";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { DynamicIcon } from "@/components/Icons";
import { MediaPanel } from "@/components/MediaPanel";

export const metadata = buildPageMetadata({
  title: "Activities in Gulmarg | Skiing, Snowboarding, Trekking & Camping",
  description:
    "Explore winter and summer activities in Gulmarg with a local team: skiing courses, snowboarding, ski touring, snow bike rides, trekking, and camping.",
  path: "/activities",
});

export default function ActivitiesPage() {
  const seasons = [
    { id: "winter", label: "Winter Sports & Snow" },
    { id: "summer", label: "Summer Treks & Outdoor" },
    { id: "all-season", label: "All-Season Gulmarg" },
  ] as const;

  return (
    <>
      <InnerPageHero
        eyebrow="[ WINTER · SUMMER · ALL-SEASON ]"
        title="Gulmarg Activities"
        description="From December powder slopes and snow bike trails to summer alpine meadows and camping under the Himalayan sky."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Activities", path: "/activities" },
        ]}
      />

      <div className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px] space-y-20">
          {seasons.map((season) => {
            const list = enabledActivities.filter((a) => a.season === season.id);
            if (list.length === 0) return null;

            return (
              <section key={season.id} aria-labelledby={`season-${season.id}`}>
                <div className="flex flex-col justify-between gap-2 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:items-end">
                  <h2
                    id={`season-${season.id}`}
                    className="font-heading text-3xl font-black tracking-tight text-[#111418]"
                  >
                    {season.label}
                  </h2>
                  <span className="font-mono-label text-xs uppercase tracking-widest text-[#C94112]">
                    {list.length} {list.length === 1 ? "Activity" : "Activities"}
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((activity) => (
                    <article
                      key={activity.slug}
                      className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white transition-shadow hover:shadow-xl"
                    >
                      <Link
                        href={`/activities/${activity.slug}`}
                        className="flex h-full flex-col"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                          {activity.image ? (
                            <Image
                              src={activity.image}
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
                          ) : (
                            <MediaPanel
                              image={null}
                              alt={`${activity.title} in Gulmarg – Gulmarg Ski Mount Adventures`}
                              iconName={activity.iconName}
                              className="h-full w-full"
                            />
                          )}
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2551D]/12 text-[#C94112]">
                                  <DynamicIcon
                                    name={activity.iconName}
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                </span>
                                <h3 className="font-heading text-xl font-extrabold text-[#111418] group-hover:text-[#C94112]">
                                  {activity.title}
                                </h3>
                              </div>
                              <ArrowUpRight
                                className="h-5 w-5 text-[#4B5563] group-hover:text-[#F2551D]"
                                aria-hidden="true"
                              />
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                              {activity.shortDescription}
                            </p>
                          </div>

                          <div className="font-mono-label mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-3 text-xs text-[#4B5563]">
                            <span>{activity.bestTime}</span>
                            <span>{activity.skillLevel}</span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
