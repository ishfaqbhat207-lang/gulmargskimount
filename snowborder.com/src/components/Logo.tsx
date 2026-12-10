import Image from "next/image";
import Link from "next/link";
import { Mountain } from "lucide-react";
import { siteConfig } from "@/data/site";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group ${className}`}
      aria-label={`${siteConfig.fullName} home`}
    >
      {siteConfig.logoPath ? (
        <Image
          src={siteConfig.logoPath}
          alt={`${siteConfig.fullName} logo`}
          width={48}
          height={48}
          className="h-11 w-11 shrink-0 rounded-full object-cover shadow-sm transition-transform duration-200 group-hover:scale-105"
          priority
        />
      ) : (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2551D] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
          <Mountain className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[15px] font-black tracking-[-0.03em] text-white sm:text-base">
          {siteConfig.brandShort}
        </span>
        <span className="font-mono-label mt-0.5 text-[10px] font-semibold tracking-[0.26em] text-[#F2551D]">
          {siteConfig.brandSubtitle}
        </span>
      </span>
    </Link>
  );
}
