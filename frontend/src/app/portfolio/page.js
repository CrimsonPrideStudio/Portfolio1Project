import { getPublicData } from "../../lib/site-data.js";
import { SectionHeading, SiteFooter, SiteHeader } from "../../components/SiteChrome.js";
import PortfolioGallery from "../../components/PortfolioGallery.js";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Portfolio",
  description: "Portfolio gallery with filters, project images, and lightbox viewing."
};

export default async function PortfolioPage() {
  const { settings, projects } = await getPublicData();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="page-shell">
        <section className="section">
          <SectionHeading
            eyebrow="Portfolio"
            title="Show the work, then show the detail"
            description="Filter projects, inspect images, and present the agency's best output clearly."
          />
          <PortfolioGallery projects={projects} />
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
