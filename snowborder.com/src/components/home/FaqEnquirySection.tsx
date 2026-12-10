"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faq";
import { buildFaqSchema } from "@/lib/seo";
import { Reveal } from "@/components/MotionPrimitives";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";

export function FaqEnquirySection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="enquiry"
      aria-labelledby="faq-heading"
      className="cv-section bg-[#F6F7F9] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <JsonLd data={buildFaqSchema()} />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: FAQ Accordion */}
        <Reveal className="lg:col-span-6">
          <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
            (08) FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
          >
            Common questions
          </h2>

          <div className="mt-8 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-heading text-base font-bold text-[#111418] sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F2551D] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="border-t border-[#E5E7EB] px-6 py-4 text-sm leading-relaxed text-[#4B5563]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Right: Enquiry Card */}
        <Reveal delay={0.1} className="lg:col-span-6">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
