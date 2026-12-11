import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="cv-section bg-[#0A0A0A] text-white">
      {/* Final CTA Banner */}
      <section className="border-b border-white/12 px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="font-mono-label mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2551D]">
            [ GULMARG · KASHMIR · WINTER &amp; SUMMER ]
          </p>
          <h2 className="font-heading text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-5xl lg:text-[64px]">
            READY FOR THE{" "}
            <span className="text-[#F2551D]">SNOW?</span>
          </h2>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#F2551D] px-5 py-2.5 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
            >
              <span>Book your adventure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={siteConfig.contact.whatsappDefaultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-5 py-2.5 text-[13px] font-bold text-[#053D1D]"
            >
              <span>WhatsApp {siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer Columns */}
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand + Social */}
          <div className="space-y-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-white/65">
              Local skiing, snowboarding, ski touring, equipment rentals, snow
              bike rides, and Himalayan summer treks in Gulmarg, Jammu &amp;
              Kashmir.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.facebook}
                target={siteConfig.social.facebook === "#" ? undefined : "_blank"}
                rel={
                  siteConfig.social.facebook === "#"
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label="Gulmarg Ski Mount Adventures on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.instagram}
                target={siteConfig.social.instagram === "#" ? undefined : "_blank"}
                rel={
                  siteConfig.social.instagram === "#"
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label="Gulmarg Ski Mount Adventures on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={siteConfig.social.youtube}
                aria-label="Gulmarg Ski Mount Adventures on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23 12s0-3.5-.4-5.1c-.2-.9-.9-1.6-1.8-1.8C19.2 4.7 12 4.7 12 4.7s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 8.5 1 12 1 12s0 3.5.4 5.1c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-5.1.4-5.1zM9.8 15.1V8.9l5.9 3.1-5.9 3.1z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Winter */}
          <div>
            <h3 className="font-mono-label mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
              Winter
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <Link
                  href="/winter-courses"
                  prefetch={false}
                  className="font-semibold text-[#F2551D] transition-colors hover:text-white"
                >
                  Winter 2026–27 Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/activities/skiing-courses"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Skiing Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/activities/snowboarding"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Snowboarding
                </Link>
              </li>
              <li>
                <Link
                  href="/ski-school"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Private Lessons
                </Link>
              </li>
              <li>
                <Link
                  href="/equipment-rental"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Equipment Rental
                </Link>
              </li>
              <li>
                <Link
                  href="/activities/snow-bike-rides"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Snow Bike Rides
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Summer & Info */}
          <div>
            <h3 className="font-mono-label mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
              Summer &amp; Info
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <Link
                  href="/activities/trekking-and-hiking"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Trekking &amp; Hiking
                </Link>
              </li>
              <li>
                <Link
                  href="/activities/camping"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Camping
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Our Team &amp; Instructors
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Custom Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/cancellation-policy"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Cancellation &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  prefetch={false}
                  className="transition-colors hover:text-[#F2551D]"
                >
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="font-mono-label mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F2551D]"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li>
                <a
                  href={siteConfig.contact.telHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F2551D]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.mailtoHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F2551D]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#F2551D]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.googleMapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#F2551D] underline-offset-4 hover:underline"
                >
                  Open in Google Maps →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="font-mono-label mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © 2026 {siteConfig.fullName} · gulmargskimount.com
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/admin"
              className="rounded-md border border-white/20 px-2.5 py-1 text-[11px] font-semibold text-[#F2551D] transition-colors hover:border-[#F2551D] hover:bg-[#F2551D] hover:text-[#0A0A0A]"
            >
              Admin Panel
            </Link>
            <a
              href={siteConfig.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {siteConfig.credit.text}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
