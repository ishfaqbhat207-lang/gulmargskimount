import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { GallerySection } from "@/components/home/GallerySection";

export const metadata = buildPageMetadata({
  title: "Gallery | Moments in Gulmarg – Gulmarg Ski Mount Adventures",
  description:
    "Photos from skiing slopes, Gulmarg Gondola rides, pine forests, family snow holidays, and our local guiding team in Kashmir.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ PHOTO GALLERY ]"
        title="Moments on the mountain"
        description="Real winter mornings, Gondola ascents, pine forests, and ski sessions in Gulmarg, Jammu & Kashmir."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />
      <GallerySection showHeading={false} />
    </>
  );
}
