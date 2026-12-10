"use client";

import { useLivePackages } from "@/lib/adminStore";

export function LivePackagePrice({
  slug,
  fallback,
}: {
  slug: string;
  fallback: string;
}) {
  const packages = useLivePackages();
  const match = packages.find((p) => p.slug === slug);
  return <>{match ? match.startingPrice : fallback}</>;
}
