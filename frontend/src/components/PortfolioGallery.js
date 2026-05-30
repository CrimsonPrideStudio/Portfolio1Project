"use client";

import { useMemo, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ProjectCard } from "./SiteChrome.js";
import MediaRenderer from "./MediaRenderer.js";

export default function PortfolioGallery({ projects = [], featuredOnly = false }) {
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(projects.map((project) => project.category).filter(Boolean))
    );
    return ["All", ...uniqueCategories];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [mounted, setMounted] = useState(false);

  // Safely mount portal in Next.js CSR
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Keyboard navigation and background scroll lock
  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightbox(null);
      }
      
      const imagesList = lightbox.project.images || [];
      if (imagesList.length <= 1) return;

      if (event.key === "ArrowRight") {
        const nextIndex = (lightbox.imageIndex + 1) % imagesList.length;
        setLightbox({ ...lightbox, imageIndex: nextIndex });
      }
      if (event.key === "ArrowLeft") {
        const prevIndex = (lightbox.imageIndex - 1 + imagesList.length) % imagesList.length;
        setLightbox({ ...lightbox, imageIndex: prevIndex });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // Prevent double scrolling

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const filteredProjects = useMemo(() => {
    if (featuredOnly) {
      return projects.slice(0, 3); // show only top 3 featured projects on homepage
    }
    return activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory, featuredOnly]);

  const activeProject = lightbox?.project;
  const activeImage = activeProject?.images?.[lightbox?.imageIndex || 0] || null;

  return (
    <div className="portfolio-gallery">
      {!featuredOnly && (
        <div className="chip-row chip-row--filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`chip ${activeCategory === category ? "is-active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project._id || project.slug || project.title}
            project={project}
            onOpen={(p) => setLightbox({ project: p, imageIndex: 0 })}
          />
        ))}
      </div>

      {lightbox && mounted
        ? createPortal(
            <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
              {/* Floating Circle Close Button */}
              <button
                type="button"
                className="lightbox__close-btn"
                onClick={() => setLightbox(null)}
                aria-label="Close Gallery"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              <div className="lightbox__panel" onClick={(event) => event.stopPropagation()}>
                {/* Main Viewport Stage */}
                <div className="lightbox__stage">
                  {/* Left Arrow */}
                  {activeProject?.images?.length > 1 && (
                    <button
                      type="button"
                      className="lightbox__arrow-btn lightbox__arrow-btn--left"
                      onClick={() => {
                        const prevIndex = (lightbox.imageIndex - 1 + activeProject.images.length) % activeProject.images.length;
                        setLightbox({ ...lightbox, imageIndex: prevIndex });
                      }}
                      aria-label="Previous image"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                  )}

                  <div className="lightbox__hero-wrapper">
                    <MediaRenderer
                      src={activeImage?.url || activeProject?.coverImage}
                      alt={activeImage?.alt || activeProject?.title}
                    />
                    {activeImage?.caption && (
                      <span className="lightbox__caption">{activeImage.caption}</span>
                    )}
                  </div>

                  {/* Right Arrow */}
                  {activeProject?.images?.length > 1 && (
                    <button
                      type="button"
                      className="lightbox__arrow-btn lightbox__arrow-btn--right"
                      onClick={() => {
                        const nextIndex = (lightbox.imageIndex + 1) % activeProject.images.length;
                        setLightbox({ ...lightbox, imageIndex: nextIndex });
                      }}
                      aria-label="Next image"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* Editorial Split Grid Info */}
                <div className="lightbox__content">
                  <div className="lightbox__info">
                    <p className="eyebrow eyebrow--pill">{activeProject?.category || "Project"}</p>
                    <h3>{activeProject?.title}</h3>
                    <p className="lightbox__desc">{activeProject?.summary || activeProject?.description}</p>
                    {activeProject?.link && (
                      <a className="lightbox__visit-link" href={activeProject.link} target="_blank" rel="noreferrer">
                        Visit Live Project ↗
                      </a>
                    )}
                  </div>

                  <div className="lightbox__right-col">
                    <div className="chip-row">
                      {(activeProject.stack || []).map((item) => (
                        <span className="chip" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Navigation Thumbs Strip */}
                    {activeProject?.images?.length > 0 && (
                      <div className="lightbox__thumbs-track">
                        {activeProject.images.map((image, index) => (
                          <button
                            key={`${image.url}-${index}`}
                            type="button"
                            className={`lightbox__thumb-item ${index === lightbox.imageIndex ? "is-active" : ""}`}
                            onClick={() => setLightbox({ project: activeProject, imageIndex: index })}
                            aria-label={`View image ${index + 1}`}
                          >
                            <img src={image.url} alt={image.alt || `Thumbnail ${index + 1}`} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
