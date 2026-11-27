import { ASSETS } from "../data/siteContent";
import { HeroSection } from "../components/HeroSection";
import { AnnouncementBar } from "../components/AnnouncementBar";
import { AboutSection } from "../components/AboutSection";
import { AcademicsSection } from "../components/AcademicsSection";
import { AdvantageSection } from "../components/AdvantageSection";
import { CampusGallerySection } from "../components/CampusGallerySection";
import { ResearchSection } from "../components/ResearchSection";
import { SplitFeatureSection } from "../components/SplitFeatureSection";
import { NewsSection } from "../components/NewsSection";
import { AdmissionBand } from "../components/AdmissionBand";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AnnouncementBar />
      <AboutSection />
      <AcademicsSection />
      <AdvantageSection />
      <CampusGallerySection />
      <ResearchSection />
      <SplitFeatureSection
        id="student-life"
        imagePosition="left"
        eyebrow="Life beyond the classroom"
        titleFirstLine="Find your people."
        titleSecondLine="Discover your passions."
        copy="Celebrate culture, take the field, join a community, and make memories. Campus life offers opportunities to connect, nurture talents, and serve others."
        ctaLabel="Experience Student Life"
        ctaHref="/student-life"
        image={ASSETS.students}
        imageAlt="Ganpat University student community"
      />
      <SplitFeatureSection
        id="placements"
        muted
        imagePosition="right"
        eyebrow="Careers & Industry Connections"
        titleFirstLine="From learning"
        titleSecondLine="to making your mark."
        copy="Industry-oriented education, practical experience and university placement support connect your academic journey with your professional ambitions."
        ctaLabel="Explore Career Opportunities"
        ctaHref="/placements"
        image={ASSETS.indiaStudents}
        imageAlt="Students preparing for their future at Ganpat University"
      />
      <NewsSection />
      <AdmissionBand />
    </>
  );
}
