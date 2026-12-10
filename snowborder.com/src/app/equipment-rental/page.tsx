import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata = buildPageMetadata({
  title: "Ski Equipment Rental in Gulmarg | Skis, Snowboards & Gear",
  description:
    "Quality ski and snowboard equipment rental in Gulmarg, Kashmir. Properly fitted skis, boards, boots, poles, helmets, and goggles for all levels.",
  path: "/equipment-rental",
});

const GEAR_CATEGORIES = [
  {
    title: "Alpine Skis & Boots",
    description:
      "All-mountain and beginner-friendly skis tuned for groomed valley pistes and variable mountain snow, matched with comfortable fitted ski boots and poles.",
    items: [
      "Beginner & intermediate carving skis",
      "Wide-waist powder & freeride skis",
      "Warm, sanitized ski boots in full size range",
    ],
  },
  {
    title: "Snowboards & Bindings",
    description:
      "Forgiving all-mountain snowboards set up to your preferred regular or goofy stance with responsive strap bindings and supportive boots.",
    items: [
      "Beginner progression & all-mountain boards",
      "Powder-ready directional boards",
      "Custom stance angle & width adjustment",
    ],
  },
  {
    title: "Helmets, Goggles & Safety",
    description:
      "Essential mountain protection so you stay warm, visible, and protected across changing Himalayan light and snow conditions.",
    items: [
      "Impact-rated ski & snowboard helmets",
      "Anti-fog snow goggles for sun and flat light",
      "Poles and local fitting assistance",
    ],
  },
];

export default function EquipmentRentalPage() {
  const waHref = buildWhatsAppUrl(
    "Hi Gulmarg Ski Mount, I'd like to reserve ski or snowboard equipment rental in Gulmarg."
  );

  return (
    <>
      <InnerPageHero
        eyebrow="[ SKI & SNOWBOARD RENTALS ]"
        title="Properly fitted gear in Gulmarg"
        description="Travel light to Kashmir. Rent maintained skis, snowboards, boots, poles, helmets, and goggles sized personally for you."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Equipment Rental", path: "/equipment-rental" },
        ]}
      />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] bg-[#0A0A0A]">
              <Image
                src="/images/ski-equipment-and-gear.webp"
                alt="Ski equipment rental rack with skis, snowboards, boots and helmets in Gulmarg – Gulmarg Ski Mount Adventures"
                width={1200}
                height={800}
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="space-y-6">
              {GEAR_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9]/70 p-6"
                >
                  <h2 className="font-heading text-2xl font-extrabold text-[#111418]">
                    {cat.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {cat.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#111418]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#F2551D]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#053D1D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Reserve Gear on WhatsApp</span>
              </a>
              <Link
                href="/ski-school"
                className="inline-flex items-center gap-2 rounded-full border border-[#111418] px-6 py-3.5 text-sm font-bold text-[#111418] hover:bg-[#111418] hover:text-white"
              >
                <span>Add Ski Lessons</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <EnquiryForm
                heading="Reserve equipment"
                defaultSubject="Equipment rental"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
