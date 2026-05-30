"use client";

import Link from "next/link";
import { useState } from "react";
import MediaRenderer from "./MediaRenderer.js";
import styles from "./SiteChrome.module.css";

const navItems = [
  { href: "/portfolio", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/pages", label: "Pages" }
];

function getBrandFallback(settings) {
  const source = settings?.shortName || settings?.agencyName || process.env.NEXT_PUBLIC_SITE_NAME || "NT";
  return source.slice(0, 2).toUpperCase();
}

export function BrandLogo({ settings, variant = "site", className = "" }) {
  const logo =
    variant === "collapsed"
      ? settings?.sidebarCollapsedLogo?.url || settings?.siteLogo?.url || "/logo.png"
      : settings?.siteLogo?.url || "/logo.png";
  const alt =
    variant === "collapsed"
      ? settings?.sidebarCollapsedLogo?.alt || settings?.shortName || settings?.agencyName || process.env.NEXT_PUBLIC_SITE_NAME || "Brand logo"
      : settings?.siteLogo?.alt || settings?.shortName || settings?.agencyName || process.env.NEXT_PUBLIC_SITE_NAME || "Brand logo";

  return (
    <span className={`brand-mark brand-mark--${variant} ${className}`.trim()}>
      {logo ? (
        <MediaRenderer src={logo} alt={alt} className="brand-logo-image" />
      ) : (
        <span className="brand-mark__fallback" aria-hidden="true">
          {getBrandFallback(settings)}
        </span>
      )}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`section-heading ${align === "center" ? "is-centered" : ""}`}>
      {eyebrow ? <p className="eyebrow eyebrow--pill">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export function SiteHeader({ settings, theme = "light" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const brandName = settings?.shortName || settings?.agencyName || process.env.NEXT_PUBLIC_SITE_NAME || "NewTech";

  return (
    <header className={`site-header site-header--${theme}`}>
      <Link href="/" className="site-header__brand" style={{ textDecoration: 'none', color: 'inherit' }}>
        <BrandLogo settings={settings} variant={theme === "dark" ? "site" : "light"} />
        <div>
          <strong>{brandName}</strong>
        </div>
      </Link>

      <nav className={`site-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
            {item.label}
          </Link>
        ))}
        <div className="site-nav__mobile-cta">
          <Link className="button button-secondary" href="/contact" onClick={() => setMobileMenuOpen(false)}>
            Let's talk &rarr;
          </Link>
        </div>
      </nav>

      <div className="site-header__cta">
        <Link className="button button-secondary" href="/contact">
          Let's talk &rarr;
        </Link>
      </div>

      <button
        className="mobile-menu-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle Menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {mobileMenuOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>
    </header>
  );
}

export function SiteFooter({ settings }) {
  const brandName = settings?.agencyName || settings?.shortName || process.env.NEXT_PUBLIC_SITE_NAME || "NewTech";
  const footerNote = settings?.footerNote || settings?.description || "";

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer-top">
          <Link href="/" className="footer-brand" style={{ textDecoration: 'none', color: 'inherit' }}>
            <BrandLogo settings={settings} variant="site" />
            <div>
              <strong style={{ color: '#fff' }}>{brandName}</strong>
            </div>
            <p className="footer-description" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{footerNote}</p>
          </Link>

          <div className="footer-contact">
            <strong>{settings?.contactEmail || "hello@newtechagency.com"}</strong>
            <span>{settings?.address || "Remote-first, India"}</span>
          </div>

          <div className="footer-phone">
            <strong>{settings?.contactPhone || "+91 98765 43210"}</strong>
            <span>{settings?.tagline || "Free Online Video Call"}</span>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>(c) {brandName}, All Rights Reserved.</p>
          <div className="footer-legal">
          </div>
        </div>
      </div>
    </footer>
  );
}

export function StatStrip({ stats = [] }) {
  return (
    <div className="stat-strip">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

function ServiceIcon({ type }) {
  const t = (type || "").toLowerCase();
  if (t.includes("app")) {
    return (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <path d="M9 10l-2 2 2 2" />
        <path d="M15 10l2 2-2 2" />
        <path d="M13 8l-2 8" />
      </svg>
    );
  }
  if (t.includes("web")) {
    return (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
        <line x1="3" y1="8" x2="21" y2="8" />
        <path d="M9 12l-2 2 2 2" />
        <path d="M15 12l2 2-2 2" />
        <path d="M13 11l-2 6" />
      </svg>
    );
  }
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <circle cx="12" cy="10" r="3" />
      <path d="M12 13v4" />
      <path d="M8 17h8" />
    </svg>
  );
}

export function ServiceCard({ service }) {
  const isFeatured = service.featured;
  return (
    <article className={`service-card ${isFeatured ? "service-card--featured" : ""}`}>
      <div className="service-card__icon-wrapper">
        <ServiceIcon type={service.title} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link href="/contact" className="service-card__link">
        Get Started &rarr;
      </Link>
    </article>
  );
}

export function ProjectCard({ project, onOpen }) {
  return (
    <article className={styles.projectCard}>
      {onOpen ? (
        <button type="button" className={styles.projectCardMedia} onClick={() => onOpen(project, 0)}>
          <span className={styles.projectCardCategoryBadge}>{project.category || "Project"}</span>
          <MediaRenderer src={project.coverImage} alt={project.title} />
        </button>
      ) : (
        <div className={styles.projectCardMedia}>
          <span className={styles.projectCardCategoryBadge}>{project.category || "Project"}</span>
          <MediaRenderer src={project.coverImage} alt={project.title} />
        </div>
      )}
      <div className={styles.projectCardBody}>
        <div className={styles.projectCardTopline}>
          <span>{project.client || "Client work"}</span>
          <span>Featured Work</span>
        </div>
        <h3 className={styles.projectCardTitle}>{project.title}</h3>
        <p className={styles.projectCardDescription}>{project.summary}</p>
        <div className={styles.chipRow}>
          {(project.stack || []).map((item) => (
            <span className={styles.chip} key={item}>
              {item}
            </span>
          ))}
        </div>
        <div className={styles.projectCardFooter}>
          {onOpen ? (
            <button type="button" className={styles.textLink} onClick={() => onOpen?.(project, 0)}>
              View gallery &rarr;
            </button>
          ) : (
            <span className={styles.hint}>Featured project</span>
          )}
          {project.link ? (
            <a className={styles.textLink} href={project.link} target="_blank" rel="noreferrer">
              Visit live &rarr;
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function TestimonialCard({ testimonial }) {
  return (
    <article className={styles.testimonialCard}>
      <p className={styles.testimonialCardQuote}>"{testimonial.quote}"</p>
      <div className={styles.testimonialCardMeta}>
        <strong>{testimonial.name}</strong>
        <span>
          {testimonial.role} | {testimonial.company}
        </span>
      </div>
    </article>
  );
}

export function ProcessTimeline({ steps = [] }) {
  return (
    <div className={styles.timelineGrid}>
      {steps.map((step, index) => (
        <article className={styles.timelineCard} key={step.title}>
          <span className={styles.timelineIndex}>0{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </article>
      ))}
    </div>
  );
}
