import { buildPageMetadata, buildReviewsSchema } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { JsonLd } from "@/components/JsonLd";
import { ReviewsPageClient } from "@/components/ReviewsPageClient";

export const metadata = buildPageMetadata({
  title: "Customer Reviews & Testimonials | Gulmarg Ski Mount Adventures",
  description:
    "Read verified 4.9-star customer reviews and testimonials from skiers, snowboarders, families, freeriders, and summer trekkers who explored Gulmarg with Gulmarg Ski Mount Adventures.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={buildReviewsSchema()} />
      <InnerPageHero
        eyebrow="[ CUSTOMER REVIEWS · VERIFIED GUEST STORIES ]"
        title="What our guests say about Gulmarg"
        description="Real feedback from first-time skiers, progressing snowboarders, families, backcountry freeriders, and summer trekkers who travelled with Gulmarg Ski Mount Adventures."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ]}
      />
      <ReviewsPageClient />
    </>
  );
}
