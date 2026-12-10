import { buildPageMetadata } from "@/lib/seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { PackagesPageClient } from "@/components/PackagesPageClient";
import { CancellationPolicyCard } from "@/components/CancellationPolicyCard";

export const metadata = buildPageMetadata({
  title: "Gulmarg Ski Packages | Beginner, Private, Family & Powder Weeks",
  description:
    "Compare Gulmarg ski and snowboard packages: 7-day group beginner courses, private coaching, family holidays, powder weeks, backcountry expeditions, and heli-skiing.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="[ CUSTOMISABLE GULMARG PACKAGES ]"
        title="Gulmarg Ski & Snowboard Packages"
        description="Complete local packages combining certified instruction or guiding, fitted equipment, slope-side stays, and Srinagar transfers."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Packages", path: "/packages" },
        ]}
      />
      <PackagesPageClient />
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <CancellationPolicyCard variant="full" />
        </div>
      </section>
    </>
  );
}
