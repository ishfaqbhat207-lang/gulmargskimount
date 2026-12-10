import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cancellationPolicy } from "@/data/cancellationPolicy";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { CancellationPolicyCard } from "@/components/CancellationPolicyCard";

export const metadata = buildPageMetadata({
  title: "Cancellation & Refund Policy | Gulmarg Ski Mount Adventures",
  description:
    "Cancellation and refund schedule for Gulmarg skiing courses, packages, and adventure bookings with Gulmarg Ski Mount Adventures.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ LEGAL · BOOKING POLICY ]"
        title={cancellationPolicy.title}
        description={`Clear cancellation tiers, refund timelines, and weather terms for bookings with ${siteConfig.fullName}.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Cancellation & Refund Policy", path: "/cancellation-policy" },
        ]}
      />

      <section className="bg-[#F6F7F9] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8">
          <CancellationPolicyCard variant="full" showFullPolicyLink={false} />

          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              Detailed Policy Terms
            </h2>

            <div className="mt-6 space-y-6 text-base leading-relaxed text-[#4B5563]">
              <div>
                <h3 className="font-heading text-lg font-extrabold text-[#111418]">
                  1. Cancellation &amp; Refund Schedule
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
                  {cancellationPolicy.refundTiers.map((tier) => (
                    <li key={tier.id}>
                      <strong className="text-[#111418]">
                        {tier.timeframe}:
                      </strong>{" "}
                      {tier.refund}.
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading text-lg font-extrabold text-[#111418]">
                  2. How to Submit a Cancellation Request
                </h3>
                <p className="mt-2">
                  Cancellation requests must be submitted in writing. Please
                  email us at{" "}
                  <a
                    href={siteConfig.contact.mailtoHref}
                    className="font-semibold text-[#C94112] underline"
                  >
                    {siteConfig.contact.email}
                  </a>{" "}
                  or send a written message on our official WhatsApp desk at{" "}
                  <a
                    href={siteConfig.contact.whatsappDefaultHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#C94112] underline"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>{" "}
                  with your booking name, batch or travel dates, and payment
                  reference. The date we receive your written request determines
                  the applicable refund tier.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-lg font-extrabold text-[#111418]">
                  3. Refund Processing Timeline
                </h3>
                <p className="mt-2">
                  Approved refunds will be processed within{" "}
                  <strong className="text-[#111418]">
                    7–14 working days
                  </strong>{" "}
                  to the original payment method or mutually confirmed bank
                  account.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-lg font-extrabold text-[#111418]">
                  4. Company-Initiated Cancellation
                </h3>
                <p className="mt-2">
                  If {siteConfig.fullName} cancels the entire course and the
                  customer does not accept an alternative date, a{" "}
                  <strong className="text-[#111418]">full refund</strong> will
                  be provided.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-lg font-extrabold text-[#111418]">
                  5. Weather &amp; Unavoidable Circumstances
                </h3>
                <p className="mt-2">
                  Weather-related changes and unavoidable circumstances will be
                  handled fairly, subject to applicable laws and recoverable
                  third-party costs (such as hotel reservations, Gondola passes,
                  or transport commitments).
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={siteConfig.contact.mailtoHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#111418] hover:text-[#C94112]"
                >
                  <Mail className="h-4 w-4 text-[#F2551D]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.telHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#111418] hover:text-[#C94112]"
                >
                  <Phone className="h-4 w-4 text-[#F2551D]" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/terms-and-conditions"
                  className="text-sm font-semibold text-[#4B5563] hover:text-[#C94112] hover:underline"
                >
                  Terms &amp; Conditions
                </Link>
                <a
                  href={siteConfig.contact.whatsappDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-bold text-[#053D1D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Contact Booking Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
