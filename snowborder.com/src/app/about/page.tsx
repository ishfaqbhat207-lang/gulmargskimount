import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { AboutSection } from "@/components/home/AboutSection";
import { TeamSection } from "@/components/home/TeamSection";
import { BeyondSlopesSection } from "@/components/home/BeyondSlopesSection";

export const metadata = buildPageMetadata({
  title: "About Us | Gulmarg Ski Mount Adventures",
  description:
    "Meet Ishfaq Ahmad Bhat and our local Gulmarg ski and snowboard instructors in Jammu & Kashmir. Safe, professionally guided mountain experiences.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ ABOUT OUR LOCAL TEAM ]"
        title="Born in the Gulmarg mountains"
        description="Local ski instructors, mountain guides, and outdoor hosts based in Mullabengil, Tangmarg, Gulmarg, Jammu & Kashmir."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <AboutSection />
      <TeamSection eyebrow="OUR SKI & SNOWBOARD INSTRUCTORS" />
      <BeyondSlopesSection />
      <section className="bg-[#F6F7F9] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 rounded-[24px] border border-[#E5E7EB] bg-white p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-2xl font-black text-[#111418]">
              Ready to plan your Gulmarg trip?
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Explore our seasonal ski packages or message our team directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/packages"
              className="btn-lift inline-flex items-center gap-2 rounded-full bg-[#F2551D] px-6 py-3 text-sm font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
            >
              <span>View Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#111418] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#111418] hover:text-white"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
