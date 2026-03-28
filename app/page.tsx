import { HeroSection } from "@/components/home/HeroSection";
import { ProgramsSticky } from "@/components/home/ProgramsSticky";
import { ImpactSticky } from "@/components/home/ImpactSticky";
import { FacilitiesSticky } from "@/components/home/FacilitiesSticky";
import { BlogPreview } from "@/components/home/BlogPreview";
import { GetInvolvedSection } from "@/components/home/GetInvolvedSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProgramsSticky />
      <ImpactSticky />
      <FacilitiesSticky />
      <BlogPreview />
      <GetInvolvedSection />
    </>
  );
}
