import Image from "next/image";
import { DynamicIcon, type IconName } from "./Icons";

interface MediaPanelProps {
  image?: string | null;
  alt: string;
  iconName?: IconName;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  fill?: boolean;
}

/**
 * Renders a real WebP photo via next/image when available, or a bespoke
 * dark radial-gradient panel with a faint mountain silhouette and orange
 * Lucide line icon when no photo exists yet.
 */
export function MediaPanel({
  image,
  alt,
  iconName = "MountainSnow",
  width = 1200,
  height = 800,
  priority = false,
  className = "",
  imgClassName = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  fill = false,
}: MediaPanelProps) {
  if (image) {
    if (fill) {
      return (
        <div className={`relative overflow-hidden ${className}`}>
          <Image
            src={image}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className={`object-cover ${imgClassName}`}
          />
        </div>
      );
    }

    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={image}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(circle at 70% 20%, #1F1F1F, #0A0A0A 70%)",
      }}
      role="img"
      aria-label={alt}
    >
      {/* Faint mountain silhouette */}
      <svg
        viewBox="0 0 800 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 w-full opacity-[0.07]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 400L125 225L210 295L350 110L470 250L575 155L700 280L800 185V400H0Z"
          fill="#FFFFFF"
        />
        <path
          d="M350 110L395 190L365 215L320 175L350 110Z"
          fill="#F2551D"
          fillOpacity="0.45"
        />
      </svg>

      {/* Subtle grid line texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center gap-3 p-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F2551D]/30 bg-[#F2551D]/10 text-[#F2551D]">
          <DynamicIcon name={iconName} className="h-8 w-8" strokeWidth={1.6} />
        </div>
      </div>
    </div>
  );
}
