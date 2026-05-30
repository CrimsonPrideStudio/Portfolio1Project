import { getPublicData } from "../../lib/site-data.js";
import { SectionHeading, SiteFooter, SiteHeader } from "../../components/SiteChrome.js";
import ContactForm from "../../components/ContactForm.js";
import { Button } from "@/components/ui/button.js";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact",
  description: "Contact form for inquiries, quotes, and project discussions."
};

export default async function ContactPage() {
  const { settings, services } = await getPublicData();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="page-shell">
        <section className="section">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us about your project"
            description="We will save the inquiry, notify the team, and reply with a practical next step."
          />
          <div className="admin-two-column">
            <div className="panel">
              <h2>Agency details</h2>
              <p>{settings.description}</p>
              
              <div style={{ marginTop: "18px", marginBottom: "28px" }}>
                <Button variant="default" className="w-full bg-[#b28ee6] hover:bg-[#9E6FE3] text-white font-bold tracking-wide rounded-xl py-3 shadow-md hover:shadow-lg transition-all duration-300">
                  Ready to start a project?
                </Button>
              </div>

              <div className="stack-list">
                <article className="stack-row">
                  <div>
                    <strong>Email</strong>
                    <p>{settings.contactEmail}</p>
                  </div>
                </article>
                <article className="stack-row">
                  <div>
                    <strong>Phone</strong>
                    <p>{settings.contactPhone}</p>
                  </div>
                </article>
                <article className="stack-row">
                  <div>
                    <strong>Location</strong>
                    <p>{settings.address}</p>
                  </div>
                </article>
              </div>
            </div>

            <ContactForm services={services} settings={settings} />
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
