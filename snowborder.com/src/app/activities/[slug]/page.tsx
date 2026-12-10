import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calendar, CheckCircle2, Clock, Compass, MessageCircle } from "lucide-react";
import { enabledActivities } from "@/data/activities";
import { buildWhatsAppUrl } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { MediaPanel } from "@/components/MediaPanel";
import { EnquiryForm } from "@/components/EnquiryForm";

export function generateStaticParams() {
  return enabledActivities.map((act) => ({ slug: act.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const activity = enabledActivities.find((a) => a.slug === slug);
  if (!activity) return {};

  return buildPageMetadata({
    title: `${activity.title} in Gulmarg | Gulmarg Ski Mount Adventures`,
    description: activity.fullDescription.slice(0, 155),
    path: `/activities/${activity.slug}`,
    ogImage: activity.image || undefined,
  });
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = enabledActivities.find((a) => a.slug === slug);
  if (!activity) notFound();

  const waHref = buildWhatsAppUrl(
    `Hi Gulmarg Ski Mount, I'd like details and availability for "${activity.title}" in Gulmarg.`
  );

  const related = enabledActivities
    .filter((a) => a.slug !== activity.slug && a.season === activity.season)
    .slice(0, 3);

  return (
    <>
      <InnerPageHero
        eyebrow={`[ ${activity.season.toUpperCase()} ACTIVITY ]`}
        title={`${activity.title} in Gulmarg`}
        description={activity.shortDescription}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Activities", path: "/activities" },
          { name: activity.title, path: `/activities/${activity.slug}` },
        ]}
      />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] bg-[#0A0A0A]">
              <MediaPanel
                image={activity.image}
                alt={
                  activity.imageAlt ||
                  `${activity.title} in Gulmarg, Kashmir – Gulmarg Ski Mount Adventures`
                }
                iconName={activity.iconName}
                width={1200}
                height={800}
                priority
                className="aspect-[16/10] w-full"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C94112]">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Best time</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#111418]">
                  {activity.bestTime}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C94112]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Duration</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#111418]">
                  {activity.duration}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C94112]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Skill level</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#111418]">
                  {activity.skillLevel}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-black text-[#111418]">
                What to expect
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                {activity.fullDescription}
              </p>

              <ul className="mt-6 space-y-3">
                {activity.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-[#111418]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#F2551D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#053D1D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book {activity.title} on WhatsApp</span>
              </a>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full border border-[#111418] px-6 py-3.5 text-sm font-bold text-[#111418] hover:bg-[#111418] hover:text-white"
              >
                <span>Explore Ski Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm
              heading={`Enquire about ${activity.title}`}
              defaultSubject={
                activity.season === "summer"
                  ? activity.slug.includes("camp")
                    ? "Camping"
                    : "Trekking"
                  : activity.slug.includes("snowboard")
                  ? "Snowboarding package"
                  : activity.slug.includes("bike")
                  ? "Snow bike ride"
                  : "Skiing package"
              }
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#F6F7F9] px-4 py-16 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[1440px]">
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              More {activity.season} experiences
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/activities/${rel.slug}`}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-shadow hover:shadow-md"
                >
                  <h3 className="font-heading text-lg font-extrabold text-[#111418]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B5563]">
                    {rel.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
