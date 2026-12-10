"use client";

import { HorizontalSliderNav } from "./HorizontalSliderNav";

export function PackagesSliderNav() {
  return (
    <HorizontalSliderNav
      trackId="packages-slider-track"
      filterEventName="gsm:packages-filter-changed"
      prevLabel="Previous packages"
      nextLabel="Next packages"
    />
  );
}
