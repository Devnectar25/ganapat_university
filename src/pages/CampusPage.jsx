import { ASSETS } from "../data/siteContent";
import { PageBanner } from "../components/PageBanner";
import { CampusGallerySection } from "../components/CampusGallerySection";
import { AdvantageSection } from "../components/AdvantageSection";
import { AdmissionBand } from "../components/AdmissionBand";

export function CampusPage() {
  return (
    <>
      <PageBanner
        image={ASSETS.campusDay}
        alt="Ganpat University Campus"
        breadcrumb={[{ label: "Campus & Infrastructure" }]}
        title="Campus & Infrastructure"
        subtitle="Libraries, sports facilities, residence halls, and dedicated spaces for hands-on learning in Ganpat Vidyanagar, Gujarat."
      />
      <CampusGallerySection />
      <AdvantageSection />
      <AdmissionBand />
    </>
  );
}
