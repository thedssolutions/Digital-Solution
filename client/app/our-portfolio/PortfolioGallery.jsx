"use client";

import { useEffect, useRef, useState } from "react";

export default function PortfolioGallery({ projects }) {
  const [activeProject, setActiveProject] = useState(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!activeProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") setActiveProject(null);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeProject]);

  return (
    <>
      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <button
            className="portfolio-card"
            key={project.slug}
            type="button"
            aria-haspopup="dialog"
            aria-label={`View ${project.title}: ${project.summary}`}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveProject(project);
            }}
          >
            <span className="portfolio-card-image">
              <img
                src={project.image}
                alt={`${project.title}: ${project.summary}`}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
              />
              <span className="portfolio-card-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </span>
            <span className="portfolio-card-copy">
              <span className="portfolio-card-title">{project.title}</span>
              <span className="portfolio-card-summary">{project.summary}</span>
              <span className="portfolio-card-open" aria-hidden="true">
                ↗
              </span>
            </span>
          </button>
        ))}
      </div>

      {activeProject && (
        <div
          className="portfolio-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activeProject.title}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          <button
            ref={closeButtonRef}
            className="portfolio-lightbox-close"
            type="button"
            aria-label="Close image preview"
            onClick={() => setActiveProject(null)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
          <img
            className="portfolio-lightbox-image"
            src={activeProject.image}
            alt={`${activeProject.title}: ${activeProject.summary}`}
          />
        </div>
      )}
    </>
  );
}
