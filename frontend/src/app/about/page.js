import { getPublicData } from "../../lib/site-data.js";
import { SectionHeading, SiteFooter, SiteHeader } from "../../components/SiteChrome.js";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About",
  description: "About the small agency team, approach, and delivery mindset."
};

const team = [
  {
    role: "Founder & Strategy",
    name: "You",
    description: "Owns client communication, direction, and delivery coordination."
  },
  {
    role: "Frontend / UI",
    name: "Friend 1",
    description: "Builds responsive interfaces, interactions, and polished layouts."
  },
  {
    role: "Backend / Data",
    name: "Friend 2",
    description: "Handles APIs, databases, authentication, and admin workflows."
  }
];

export default async function AboutPage() {
  const { settings } = await getPublicData();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="page-shell">
        <section className="section">
          <SectionHeading
            eyebrow="About"
            title="A small team with a focused delivery style"
            description="The site can tell the story of three people working together like a compact agency."
          />
          <div className="service-grid">
            {team.map((member) => (
              <article className="service-card" key={member.role}>
                <span className="service-card__icon">TL</span>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <p>{member.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-muted">
          <SectionHeading
            eyebrow="Approach"
            title="Why this setup works"
            description="The agency site stays lightweight, maintainable, and simple to update."
            align="center"
          />
          <div className="timeline-grid">
            {settings.processSteps.map((step, index) => (
              <article className="timeline-card" key={step.title}>
                <span className="timeline-index">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
