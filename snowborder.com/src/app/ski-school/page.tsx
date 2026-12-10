import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { TeamSection } from "@/components/home/TeamSection";
import { TerrainSection } from "@/components/home/TerrainSection";
import { WinterCoursesSection } from "@/components/home/WinterCoursesSection";

export const metadata = buildPageMetadata({
  title: "Gulmarg Ski School | Ski & Snowboard Lessons in Gulmarg",
  description:
    "Learn skiing and snowboarding in Gulmarg with patient local instructors. Group beginner courses, private 1-on-1 coaching, and family ski lessons.",
  path: "/ski-school",
});

const LEVELS = [
  {
    level: "01 · First-Timers",
    title: "Complete Beginner Foundation",
    summary:
      "Never worn ski boots before? Start on gentle Gulmarg Valley slopes learning balance, snowplough braking, safe falling, and your first linked turns.",
    points: [
      "Boot & binding orientation",
      "Speed control and stopping safely",
      "Confidence on gentle nursery runs",
    ],
  },
  {
    level: "02 · Developing",
    title: "Intermediate & Carving",
    summary:
      "Transition from wedge turns to parallel skiing or confident heel-toe snowboard linking on Kongdori runs and steeper pitches.",
    points: [
      "Parallel turn rhythm & pole timing",
      "Dynamic edge control on steeper pistes",
      "Chairlift and Gondola slope readiness",
    ],
  },
  {
    level: "03 · Advanced",
    title: "Powder & Off-Piste Coaching",
    summary:
      "Adapt your stance and turn shape for deep Himalayan powder, variable mountain snow, and steeper terrain around Mary's Shoulder and Apharwat.",
    points: [
      "Deep snow balance and rhythm",
      "Line choice & mountain awareness",
      "Guided progression into backcountry terrain",
    ],
  },
];

export default function SkiSchoolPage() {
  const waHref = buildWhatsAppUrl(
    "Hi Gulmarg Ski Mount, I'd like to book ski or snowboard lessons at your Gulmarg Ski School."
  );

  return (
    <>
      <InnerPageHero
        eyebrow="[ GULMARG SKI SCHOOL ]"
        title="Learn with local Gulmarg instructors"
        description="Patient, safety-first ski and snowboard instruction for first-timers, families, and advancing mountain riders."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Ski School", path: "/ski-school" },
        ]}
      />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] bg-[#0A0A0A]">
                <Image
                  src="/images/gulmarg-private-ski-coaching.webp"
                  alt="Private ski instructor coaching on snow slopes in Gulmarg – Gulmarg Ski Mount Adventures"
                  width={1200}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                COACHING PHILOSOPHY
              </p>
              <h2 className="font-heading mt-2 text-3xl font-black tracking-tight text-[#111418] sm:text-4xl">
                Structured progression at your pace
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Our Gulmarg ski school pairs local mountain familiarity with clear
                step-by-step coaching. Whether you choose a 7-day group beginner
                course or dedicated 1-on-1 private ski lessons, every session
                focuses on control, posture, and genuine enjoyment on snow.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#053D1D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book Ski School on WhatsApp</span>
                </a>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111418] px-6 py-3.5 text-sm font-bold text-[#111418] hover:bg-[#111418] hover:text-white"
                >
                  <span>Compare Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LEVELS.map((item) => (
              <div
                key={item.level}
                className="rounded-[22px] border border-[#E5E7EB] bg-[#F6F7F9] p-7"
              >
                <p className="font-mono-label text-xs font-semibold uppercase tracking-widest text-[#C94112]">
                  {item.level}
                </p>
                <h3 className="font-heading mt-2 text-2xl font-extrabold text-[#111418]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  {item.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#E5E7EB] pt-4">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-sm font-medium text-[#111418]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#F2551D]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WinterCoursesSection showInstructors={false} />

      <TeamSection
        eyebrow="MEET YOUR INSTRUCTORS"
        showCtaBanner={false}
      />

      <TerrainSection />
    </>
  );
}
