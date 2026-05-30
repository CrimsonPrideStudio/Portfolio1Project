import Link from "next/link";
import { getPublicData } from "../lib/site-data.js";
import MediaRenderer from "../components/MediaRenderer.js";
import {
  ProcessTimeline,
  SectionHeading,
  ServiceCard,
  SiteFooter,
  SiteHeader,
  TestimonialCard,
  ProjectCard
} from "../components/SiteChrome.js";
import HeroMockup3D from "../components/HeroMockup3D.js";
import ScrollReveal from "../components/ScrollReveal.js";
import InteractiveCTA from "../components/InteractiveCTA.js";
import PortfolioGallery from "../components/PortfolioGallery.js";

export const dynamic = "force-dynamic";

export const metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME || "NewTech Agency",
  description: "A modern agency website for showcasing services, portfolio, and inquiries."
};

// SVG icons
const SparkleIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-sparkle">
    <path d="M24 0C24 13.2548 34.7452 24 48 24C34.7452 24 24 34.7452 24 48C24 34.7452 13.2548 24 0 24C13.2548 24 24 13.2548 24 0Z" fill="#B28EE6" />
  </svg>
);

const LightningIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-lightning">
    <path d="M38.8 3.2C38.4 2.8 37.8 2.6 37.2 2.6H17.6C16.6 2.6 15.8 3.2 15.4 4.2L5.8 33.2C5.4 34.2 5.8 35.4 6.6 36L22.6 48L14.6 58.6C14.2 59.4 14.4 60.4 15.2 61C15.8 61.4 16.6 61.4 17.2 61L48.2 38.6C48.8 38.2 49 37.4 48.8 36.6C48.4 35.8 47.8 35.4 47 35.4H28.4L39.8 4.6C40.2 4 40 3.2 38.8 3.2Z" fill="#E8D9FF" stroke="#2B144E" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

export default async function HomePage() {
  const { settings, services, projects, testimonials } = await getPublicData();
  const featuredServices = services.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <div className="hero-wrapper">
        <SiteHeader settings={settings} theme="dark" />

        <section className="hero">
          <SparkleIcon />
          <LightningIcon />

          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-title-arrow">&gt;</span> Innovating Your<br />Digital World With Us
            </h1>
            <p className="hero-copy">
              Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum<br />
              Has Been The Industry's Standard Dummy Text Ever Since The 1500s,.
            </p>
            <div className="hero-actions">
              <Link className="hero-button" href="/contact">
                Get Started <span className="arrow-icon">↗</span>
              </Link>
            </div>
          </div>

          <HeroMockup3D />

        </section>
      </div>

      {settings.techLogos && settings.techLogos.length > 0 && (
        <div className="tech-marquee-wrapper">
          <div className="tech-marquee-track">
            {[...settings.techLogos, ...settings.techLogos, ...settings.techLogos].map((logo, index) => (
              <div key={index} className="tech-logo-item">
                <MediaRenderer src={logo.url} alt={logo.alt || "Tech Logo"} />
              </div>
            ))}
          </div>
        </div>
      )}

      <main className="page-shell page-shell--offset">
        <ScrollReveal>
          <section className="section section--services">
            <SectionHeading
              eyebrow="Services"
              title={<><span className="text-accent">{">"}</span> We Offer A Wide Range Of Design Services.</>}
              align="center"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredServices.map((service) => (
                <ServiceCard key={service._id || service.slug || service.title} service={service} />
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className="section section-muted">
            <SectionHeading
              eyebrow="Work"
              title="Recent projects"
              description="A few example styles of work the agency can present to customers."
            />
            <PortfolioGallery projects={projects} featuredOnly={true} />
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className="section">
            <SectionHeading
              eyebrow="Process"
              title="How we work"
              description="A clear path from discovery to launch that keeps the project moving."
            />
            <ProcessTimeline steps={settings.processSteps} />
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className="section section-muted">
            <SectionHeading
              eyebrow="Social proof"
              title="Clients say it feels easy to work with us"
              description="A few sample testimonials to set the tone for the agency site."
              align="center"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} />
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <InteractiveCTA />
        </ScrollReveal>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
