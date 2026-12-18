import { HeroSection } from "@/components/home/HeroSection";
import { CourseExplorer } from "@/components/home/CourseExplorer";
import { FeatureSection } from "@/components/home/FeatureSection";
import { FacultySection } from "@/components/home/FacultySection";
import { AcademyGallery } from "@/components/home/AcademyGallery";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CourseExplorer />
      <FeatureSection />
      <FacultySection />
      <AcademyGallery />
      <FinalCta />
    </>
  );
}
