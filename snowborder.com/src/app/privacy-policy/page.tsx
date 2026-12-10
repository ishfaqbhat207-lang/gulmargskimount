import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Gulmarg Ski Mount Adventures",
  description:
    "Privacy policy for Gulmarg Ski Mount Adventures (gulmargskimount.com) regarding enquiries, WhatsApp messages, and trip bookings.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ LEGAL ]"
        title="Privacy Policy"
        description={`How ${siteConfig.fullName} handles your enquiry and booking details.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-[#4B5563]">
          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              1. Information we collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry form or contact us by WhatsApp, phone,
              or email, we collect the contact and trip details you choose to
              share—such as your name, email address, phone number, preferred
              dates, guest count, and activity preferences.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              2. How we use your information
            </h2>
            <p className="mt-2">
              We use your details solely to reply to your questions, prepare
              custom ski, snowboard, rental, or trekking quotes, and coordinate
              your confirmed trip in Gulmarg, Jammu &amp; Kashmir. We do not sell
              or rent your personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              3. Third-party services
            </h2>
            <p className="mt-2">
              Clicking WhatsApp links connects you directly to WhatsApp under
              WhatsApp&apos;s own privacy policy. Embedded maps are provided by
              Google Maps.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              4. Contact us
            </h2>
            <p className="mt-2">
              To update or remove your enquiry details, contact{" "}
              <a
                href={siteConfig.contact.mailtoHref}
                className="font-semibold text-[#C94112] underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or call {siteConfig.contact.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
