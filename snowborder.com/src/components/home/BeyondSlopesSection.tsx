import { beyondSlopesItems } from "@/data/site";
import { DynamicIcon } from "@/components/Icons";
import { Reveal } from "@/components/MotionPrimitives";

export function BeyondSlopesSection() {
  return (
    <section
      aria-labelledby="beyond-heading"
      className="cv-section border-t border-[#E5E7EB] bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
              GULMARG REGION
            </p>
            <h2
              id="beyond-heading"
              className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl"
            >
              Discover Gulmarg beyond the slopes
            </h2>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beyondSlopesItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/70 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2551D]/12 text-[#C94112]">
                  <DynamicIcon
                    name={item.iconName}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-heading mt-4 text-lg font-extrabold text-[#111418]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
