import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cancellationPolicy } from "@/data/cancellationPolicy";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions | Gulmarg Ski Mount Adventures",
  description:
    "Booking terms, cancellation & refund policy, weather & mountain safety policies, and rental guidelines for Gulmarg Ski Mount Adventures.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ LEGAL ]"
        title="Terms & Conditions"
        description={`Booking, cancellation, safety, and rental terms for trips with ${siteConfig.fullName}.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ]}
      />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-[#4B5563]">
          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              1. Bookings &amp; Custom Quotes
            </h2>
            <p className="mt-2">
              Package rates vary according to travel dates, group size,
              accommodation standard, and included services. Specific pricing
              and deposit schedules are confirmed in writing prior to booking
              confirmation. Guests must review our Cancellation &amp; Refund
              Policy before confirming their booking and making advance payment.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              2. Cancellation &amp; Refund Policy
            </h2>
            <p className="mt-2">
              Based on the published cancellation practices of Gulmarg skiing
              and adventure operators, the following refund schedule and
              conditions apply to bookings:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              {cancellationPolicy.refundTiers.map((tier) => (
                <li key={tier.id}>
                  <strong className="text-[#111418]">{tier.timeframe}:</strong>{" "}
                  {tier.refund}.
                </li>
              ))}
              {cancellationPolicy.rules.map((rule) => (
                <li key={rule.id}>{rule.description}</li>
              ))}
            </ul>
            <p className="mt-3">
              View full details on our{" "}
              <Link
                href="/cancellation-policy"
                className="font-semibold text-[#C94112] underline"
              >
                Cancellation &amp; Refund Policy
              </Link>{" "}
              page.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              3. Mountain Weather &amp; Safety
            </h2>
            <p className="mt-2">
              Skiing, snowboarding, backcountry touring, heli-skiing, and
              Himalayan trekking are weather- and snowpack-dependent activities.
              Our instructors and mountain guides reserve the right to adjust
              routes, Gondola zones, or daily schedules in the interest of guest
              safety. Weather-related changes and unavoidable circumstances will
              be handled fairly, subject to applicable laws and recoverable
              third-party costs.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              4. Equipment Rental Care
            </h2>
            <p className="mt-2">
              Rented skis, snowboards, boots, poles, helmets, and goggles must
              be returned at the end of the agreed rental period in normal
              operating condition. Guests are responsible for negligent loss or
              avoidable damage.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              5. Travel Insurance
            </h2>
            <p className="mt-2">
              We strongly advise all guests—especially intermediate, off-piste,
              and backcountry riders—to carry comprehensive travel insurance
              covering winter sports and mountain activities.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
