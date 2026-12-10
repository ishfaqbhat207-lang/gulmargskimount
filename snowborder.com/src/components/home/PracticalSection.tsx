import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { practicalItems } from "@/data/site";
import { MediaPanel } from "@/components/MediaPanel";
import { Reveal } from "@/components/MotionPrimitives";

export function PracticalSection() {
  return (
    <section
      id="practical"
      aria-labelledby="practical-heading"
      className="cv-section bg-[#F6F7F9] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
              (06) LOGISTICS &amp; RENTALS
            </p>
            <h2
              id="practical-heading"
              className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
            >
              Plan the practical side
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {practicalItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white transition-shadow hover:shadow-xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                  <MediaPanel
                    image={item.image}
                    alt={
                      item.imageAlt ||
                      `${item.title} in Gulmarg – Gulmarg Ski Mount Adventures`
                    }
                    iconName={item.iconName}
                    width={1200}
                    height={800}
                    className="h-full w-full"
                    imgClassName="card-zoom-img"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <span className="font-mono-label absolute left-4 top-4 rounded-full bg-[#0A0A0A]/80 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                    {item.subtitle}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-2xl font-extrabold tracking-tight text-[#111418]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-4">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2 text-sm text-[#111418]"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-[#F2551D]"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={item.href}
                      className="btn-lift btn-sport inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#111418] px-4 py-2.5 text-[13px] font-bold text-[#111418] hover:border-[#F2551D] hover:bg-[#F2551D] hover:text-[#0A0A0A]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
