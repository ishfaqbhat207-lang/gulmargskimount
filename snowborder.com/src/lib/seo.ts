import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { faqs } from "@/data/faq";
import type { SkiPackage } from "@/data/packages";
import { teamMembers } from "@/data/team";
import { computeReviewStats, customerReviews } from "@/data/reviews";

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = siteConfig.ogImage,
}: PageSeoInput): Metadata {
  const canonicalUrl = `${siteConfig.domain}${path === "/" ? "" : path}`;
  const fullOgImage = ogImage.startsWith("http")
    ? ogImage
    : `${siteConfig.domain}${ogImage}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: siteConfig.fullName,
      title,
      description,
      images: [
        {
          url: fullOgImage,
          width: 1200,
          height: 630,
          alt: `${title} – ${siteConfig.fullName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullOgImage],
    },
  };
}

export function buildLocalBusinessSchema() {
  const sameAs = Object.values(siteConfig.social).filter(
    (link) => link && link !== "#"
  );

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "SportsActivityLocation"],
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.fullName,
    alternateName: siteConfig.brandShort,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/icons/icon-512.png`,
    image: `${siteConfig.domain}/images/gulmarg-ski-jump-hero.webp`,
    description:
      "Local skiing, snowboarding, ski touring, equipment rental, snow bike rides, trekking and camping company in Gulmarg, Jammu & Kashmir, India.",
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mullabengil, Tangmarg",
      addressLocality: "Gulmarg",
      addressRegion: "Jammu & Kashmir",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.contact.coordinates.lat,
      longitude: siteConfig.contact.coordinates.lng,
    },
    areaServed: [
      { "@type": "Place", name: "Gulmarg, Jammu & Kashmir" },
      { "@type": "Place", name: "Kashmir, India" },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.domain}/#website`,
    url: siteConfig.domain,
    name: siteConfig.fullName,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteConfig.domain}/#organization`,
    },
  };
}

export function buildFaqSchema(items = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.domain}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildPackageProductSchema(pkg: SkiPackage) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${pkg.title} – Gulmarg Ski Mount Adventures`,
    description: pkg.summary,
    image: pkg.image
      ? `${siteConfig.domain}${pkg.image}`
      : `${siteConfig.domain}${siteConfig.ogImage}`,
    brand: {
      "@type": "Brand",
      name: siteConfig.fullName,
    },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.domain}/packages/${pkg.slug}`,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      ...(typeof pkg.price === "number" ? { price: pkg.price } : {}),
      seller: {
        "@id": `${siteConfig.domain}/#organization`,
      },
    },
  };
}

export function buildTeamSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Our Team – Ski & Snowboard Instructors | ${siteConfig.fullName}`,
    itemListElement: teamMembers.map((member, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: member.name,
        jobTitle: member.role,
        description: member.bio,
        image: `${siteConfig.domain}${member.photo}`,
        worksFor: {
          "@id": `${siteConfig.domain}/#organization`,
        },
        knowsAbout: [...member.qualifications, ...member.specialties],
      },
    })),
  };
}

export function buildReviewsSchema() {
  const stats = computeReviewStats(customerReviews);

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "SportsActivityLocation"],
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.fullName,
    url: `${siteConfig.domain}/reviews`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: stats.averageRating.toFixed(1),
      bestRating: "5",
      worstRating: "1",
      reviewCount: stats.totalCount,
    },
    review: customerReviews.map((rev) => ({
      "@type": "Review",
      name: rev.title,
      reviewBody: rev.quote,
      datePublished: rev.dateISO,
      author: {
        "@type": "Person",
        name: rev.name,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: rev.rating,
        bestRating: "5",
        worstRating: "1",
      },
    })),
  };
}
