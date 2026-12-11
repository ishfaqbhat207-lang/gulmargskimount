import { HeroEditorial } from "@/components/home/HeroEditorial";
import { TripMatcher } from "@/components/home/TripMatcher";
import { WinterCoursesSection } from "@/components/home/WinterCoursesSection";
import { ActivitiesSection } from "@/components/home/ActivitiesSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { TerrainSection } from "@/components/home/TerrainSection";
import { AboutSection } from "@/components/home/AboutSection";
import { TeamSection } from "@/components/home/TeamSection";
import { PracticalSection } from "@/components/home/PracticalSection";
import { GallerySection } from "@/components/home/GallerySection";
import { BeyondSlopesSection } from "@/components/home/BeyondSlopesSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqEnquirySection } from "@/components/home/FaqEnquirySection";

export default function HomePage() {
  return (
    <>
      <HeroEditorial />
      <TripMatcher />
      <WinterCoursesSection />
      <ActivitiesSection />
      <PackagesSection />
      <TerrainSection />
      <AboutSection />
      <TeamSection />
      <PracticalSection />
      <GallerySection />
      <BeyondSlopesSection />
      <ReviewsSection />
      <FaqEnquirySection />
    </>
  );
}
