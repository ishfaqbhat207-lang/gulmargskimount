import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata = buildPageMetadata({
  title: "Contact Us | Book Skiing & Adventures in Gulmarg",
  description:
    "Contact Gulmarg Ski Mount Adventures in Mullabengil, Tangmarg, Gulmarg. Call or WhatsApp +91 97979 69932 or email ishfaqbhat207@gmail.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ CONTACT OUR TEAM ]"
        title="Plan your Gulmarg adventure"
        description="Speak directly with Ishfaq Ahmad Bhat and our local Gulmarg team for ski courses, rentals, stays, and custom itineraries."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <section className="bg-[#F6F7F9] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-black text-[#111418]">
                Direct contact details
              </h2>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono-label text-xs uppercase tracking-wider text-[#4B5563]">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={siteConfig.contact.telHref}
                      className="mt-0.5 block text-base font-bold text-[#111418] hover:text-[#C94112]"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono-label text-xs uppercase tracking-wider text-[#4B5563]">
                      Email
                    </p>
                    <a
                      href={siteConfig.contact.mailtoHref}
                      className="mt-0.5 block text-base font-bold text-[#111418] hover:text-[#C94112]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono-label text-xs uppercase tracking-wider text-[#4B5563]">
                      Address
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-[#111418]">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-7">
                <a
                  href={siteConfig.contact.whatsappDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-bold text-[#053D1D]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white">
              <iframe
                title="Gulmarg Ski Mount Adventures Location Map"
                src={siteConfig.contact.googleMapEmbedUrl}
                width="600"
                height="340"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
