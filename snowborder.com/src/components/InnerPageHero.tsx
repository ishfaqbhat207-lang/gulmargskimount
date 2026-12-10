import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo";

interface InnerPageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function InnerPageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: InnerPageHeroProps) {
  return (
    <section className="border-b border-white/12 bg-[#0A0A0A] px-4 pb-16 pt-32 text-white sm:px-6 lg:px-10 lg:pb-20 lg:pt-36">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <div className="mx-auto max-w-[1440px]">
        <Breadcrumbs items={breadcrumbs} dark />
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-[#F2551D]">
          {eyebrow}
        </p>
        <h1 className="font-heading mt-2.5 max-w-4xl text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
