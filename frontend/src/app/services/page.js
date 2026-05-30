import { getPublicData } from "../../lib/site-data.js";
import { SectionHeading, ServiceCard, SiteFooter, SiteHeader } from "../../components/SiteChrome.js";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Services",
  description: "Website development, web app development, UI/UX design, and maintenance."
};

export default async function ServicesPage() {
  const { settings, services } = await getPublicData();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="page-shell">
        <section className="section">
          <SectionHeading
            eyebrow="Services"
            title="Everything the agency can offer"
            description="Use this page to explain deliverables, pricing, and how customers can engage the team."
          />
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service._id || service.slug || service.title} service={service} />
            ))}
          </div>
        </section>

        <section className="section section-muted">
          <SectionHeading
            eyebrow="Next step"
            title="Need something custom?"
            description="We can scope it together and turn it into a practical project plan."
            align="center"
          />
          <div style={{ display: "grid", placeItems: "center" }}>
            <Link className="button" href="/contact">
              Request a quote
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
