import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { WinterCoursesSection } from "@/components/home/WinterCoursesSection";
import { TerrainSection } from "@/components/home/TerrainSection";
import { FaqEnquirySection } from "@/components/home/FaqEnquirySection";

export const metadata = buildPageMetadata({
  title:
    "Winter 2026–27 Skiing Courses & Batch Schedule | Gulmarg Ski Mount Adventures",
  description:
    "Join Gulmarg Ski Mount Adventures Winter 2026–27 Snow Skiing Courses starting 20 December 2026. 6 Nights / 7 Days all-inclusive package at ₹39,000 per person. Book directly on WhatsApp +91 9797969932.",
  path: "/winter-courses",
});

export default function WinterCoursesPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ WINTER 2026–27 · STARTING 20 DECEMBER 2026 ]"
        title="Winter 2026–27 Skiing Courses & Batch Schedule"
        description="6 Nights / 7 Days Snow Skiing Courses in Gulmarg at ₹39,000 per person — accommodation, meals, complete ski equipment, and certified local ski instructors included."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Winter 2026–27 Courses", path: "/winter-courses" },
        ]}
      />

      <WinterCoursesSection />
      <TerrainSection />
      <FaqEnquirySection />
    </>
  );
}
