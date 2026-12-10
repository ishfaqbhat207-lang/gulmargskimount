import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { aboutCopy, buildWhatsAppUrl, siteConfig } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

export function AboutSection() {
  const talkToIshfaqHref = buildWhatsAppUrl(
    `Hi ${siteConfig.founder.name}, I'd like to plan a ski/adventure trip to Gulmarg with Gulmarg Ski Mount Adventures.`
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="cv-section bg-white px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Overlapping Photos */}
        <Reveal className="lg:col-span-6">
          <div className="relative pb-6 pr-4 sm:pb-8 sm:pr-8">
            <div className="relative overflow-hidden rounded-[24px] bg-[#0A0A0A]">
              <Image
                src="/images/gulmarg-ski-mount-group.webp"
                alt="Gulmarg Ski Mount Adventures local ski instructors and guests smiling together on snowy Gulmarg slopes"
                width={1024}
                height={612}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Small White Badge */}
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111418] shadow-md">
              <MapPin className="h-3.5 w-3.5 text-[#F2551D]" aria-hidden="true" />
              <span>{siteConfig.contact.shortLocation}</span>
            </div>

            {/* Overlapping Small Team Photo */}
            <div className="absolute bottom-0 right-0 w-48 overflow-hidden rounded-2xl border-8 border-white bg-[#0A0A0A] shadow-2xl sm:w-64">
              <Image
                src="/images/gulmarg-ski-mount-team.webp"
                alt="Gulmarg Ski Mount Adventures mountain guiding team in Kashmir"
                width={900}
                height={700}
                loading="lazy"
                sizes="(max-width: 640px) 192px, 256px"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Right Editorial Copy + Founder Card */}
        <Reveal delay={0.1} className="lg:col-span-6">
          <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
            {aboutCopy.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
          >
            {aboutCopy.heading}
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-[#4B5563]">
            {aboutCopy.paragraph}
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {aboutCopy.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm font-semibold text-[#111418]"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#F2551D]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Founder Card */}
          <div className="mt-9 flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              {siteConfig.founder.photo ? (
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#F2551D] bg-[#0A0A0A]">
                  <Image
                    src={siteConfig.founder.photo}
                    alt={siteConfig.founder.name}
                    fill
                    sizes="56px"
                    className="object-cover object-[50%_24%]"
                  />
                </div>
              ) : (
                <div className="font-heading flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-lg font-black text-white">
                  {siteConfig.founder.initials}
                </div>
              )}
              <div>
                <p className="font-heading text-lg font-extrabold text-[#111418]">
                  {siteConfig.founder.name}
                </p>
                <p className="text-sm text-[#4B5563]">
                  {siteConfig.founder.role}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={talkToIshfaqHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift btn-sport inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F2551D] px-4 py-2.5 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
              >
                <span>Talk to Ishfaq</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/team"
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#111418]/20 bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#111418] transition-colors hover:border-[#F2551D] hover:text-[#C94112]"
              >
                <span>Our Team</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
