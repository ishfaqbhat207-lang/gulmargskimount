import Link from "next/link";
import { ArrowRight, Award, Compass, ShieldCheck, Users } from "lucide-react";
import { buildPageMetadata, buildTeamSchema } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { TeamSection } from "@/components/home/TeamSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildPageMetadata({
  title: "Our Team | Ski & Snowboard Instructors in Gulmarg",
  description:
    "Meet our experienced local Gulmarg ski and snowboard instructors — National Ski Players, National Ski Mountaineering athlete, Former IISM instructor, and veteran mountain coaches.",
  path: "/team",
});

const TEAM_PILLARS = [
  {
    icon: Award,
    title: "National-Level Athletes",
    description:
      "Learn directly from National Ski Players and a National Ski Mountaineering Player who bring competitive snow discipline to everyday coaching.",
  },
  {
    icon: ShieldCheck,
    title: "IISM & Safety-First Coaching",
    description:
      "From former IISM institutional standards to local snowpack awareness, every lesson prioritizes safe progression and clear fundamentals.",
  },
  {
    icon: Compass,
    title: "Born on Gulmarg's Slopes",
    description:
      "Decades of living and riding in Gulmarg mean our coaches know where the best snow sits at every hour and elevation.",
  },
  {
    icon: Users,
    title: "Tailored for Every Rider",
    description:
      "Whether it is your first morning in ski boots, a family snowboard holiday, or high-alpine powder riding, we match you with the right coach.",
  },
];

export default function TeamPage() {
  return (
    <>
      <JsonLd data={buildTeamSchema()} />
      <InnerPageHero
        eyebrow="[ OUR TEAM · SKI & SNOWBOARD INSTRUCTORS ]"
        title="The local experts behind every run"
        description="Meet the seven experienced ski instructors, snowboard coaches, national-level athletes, and mountain adventure specialists who power Gulmarg Ski Mount Adventures."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Our Team", path: "/team" },
        ]}
      />

      <TeamSection
        eyebrow="COMPLETE INSTRUCTOR ROSTER"
        showPageLink={false}
        showCtaBanner={true}
      />

      {/* Why Train With Our Team */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
              OUR BIGGEST STRENGTH
            </p>
            <h2 className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]">
              Why riders trust Gulmarg Ski Mount Adventures
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/75 p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2551D]/12 text-[#C94112]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading mt-4 text-lg font-extrabold text-[#111418]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[#E5E7EB] bg-[#F6F7F9] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="font-heading text-2xl font-extrabold text-[#111418]">
                Ready to ride with our Gulmarg team?
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Compare our complete ski &amp; snowboard packages or reach out
                for a custom coaching schedule.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/packages"
                className="btn-lift btn-sport inline-flex items-center gap-2 rounded-lg bg-[#F2551D] px-5 py-3 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
              >
                <span>View Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-lift btn-sport inline-flex items-center gap-2 rounded-lg border border-[#111418] px-5 py-3 text-[13px] font-bold text-[#111418] hover:bg-[#111418] hover:text-white"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
