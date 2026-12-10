"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryItems, siteConfig } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

export function GallerySection({ showHeading = true }: { showHeading?: boolean }) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const close = useCallback(() => setSelectedIdx(null), []);
  const prev = useCallback(
    () =>
      setSelectedIdx((i) =>
        i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length
      ),
    []
  );
  const next = useCallback(
    () =>
      setSelectedIdx((i) =>
        i === null ? null : (i + 1) % galleryItems.length
      ),
    []
  );

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIdx, close, prev, next]);

  const activeItem = selectedIdx !== null ? galleryItems[selectedIdx] : null;

  return (
    <section
      id="gallery"
      aria-labelledby={showHeading ? "gallery-heading" : undefined}
      className="cv-section bg-white px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {showHeading && (
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C94112]">
                  (07) GALLERY
                </p>
                <h2
                  id="gallery-heading"
                  className="font-heading mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#111418] sm:text-3xl lg:text-[36px]"
                >
                  Moments on the mountain
                </h2>
              </div>

              <a
                href={siteConfig.social.instagram}
                target={siteConfig.social.instagram === "#" ? undefined : "_blank"}
                rel={
                  siteConfig.social.instagram === "#"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="btn-lift btn-sport inline-flex items-center gap-1.5 rounded-lg border border-[#111418] px-5 py-2.5 text-[13px] font-bold text-[#111418] hover:border-[#F2551D] hover:bg-[#F2551D] hover:text-[#0A0A0A]"
              >
                <span>Follow on Instagram</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        )}

        {/* Bento Grid: 4 columns, 240px rows; first & last span 2 columns */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-4">
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`group relative h-60 overflow-hidden rounded-[20px] bg-[#0A0A0A] text-left lg:h-full ${
                item.spanWide ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.spanWide ? 1400 : 1000}
                height={800}
                loading="lazy"
                sizes={
                  item.spanWide
                    ? "(max-width: 1024px) 100vw, 50vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                }
                className="card-zoom-img h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#F2551D]">
                    {item.category}
                  </p>
                  <p className="font-heading mt-0.5 text-base font-bold">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery photo: ${activeItem.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/95 p-4 backdrop-blur-md"
          onClick={close}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F2551D]">
                  {selectedIdx + 1} / {galleryItems.length} · {activeItem.category}
                </p>
                <p className="font-heading text-lg font-bold">
                  {activeItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#141414] text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#141414]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#141414] px-5 text-sm font-semibold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#141414] px-5 text-sm font-semibold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
