import { PortfolioImage } from "../components/PortfolioImage";
import { FEATURED_PROJECTS } from "../data/portfolio";
import { HOME_HASH } from "../lib/navigation";
import type { Project } from "../types";

export function ProjectPage({ project }: { project: Project }) {
  const projectIndex = FEATURED_PROJECTS.findIndex((entry) => entry.slug === project.slug);
  const nextProject = FEATURED_PROJECTS[(projectIndex + 1) % FEATURED_PROJECTS.length];

  return (
    <>
      <section className="project-hero">
        <div className="project-hero-copy">
          <p className="eyebrow">{project.eyebrow}</p>
          <h1
            className={
              project.title.length > 30
                ? "project-title-long"
                : project.title.length > 18
                  ? "project-title-medium"
                  : undefined
            }
          >
            {project.title}
          </h1>
          <p className="hero-body">{project.summary}</p>

          <div className="project-trace-panel" aria-label="Project trace">
            <p className="project-trace-command">$ project.trace()</p>
            <dl className="project-trace-list">
              {project.trace.map((entry) => (
                <div className="project-trace-row" key={entry.label}>
                  <dt>{entry.label}</dt>
                  <dd>{entry.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="project-hero-summary">
            <div className="summary-item">
              <span>Years</span>
              <strong>{project.years}</strong>
            </div>
            <div className="summary-item">
              <span>Role</span>
              <strong>{project.role}</strong>
            </div>
            <div className="summary-item">
              <span>Status</span>
              <strong>{project.status}</strong>
            </div>
            <div className="summary-item">
              <span>Outcome</span>
              <strong>{project.outcome}</strong>
            </div>
          </div>
        </div>

        <figure className="project-lead-media">
          <PortfolioImage
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            priority
            style={
              project.heroImagePosition
                ? { objectPosition: project.heroImagePosition }
                : undefined
            }
          />
          <figcaption>{project.heroImage.caption}</figcaption>
        </figure>
      </section>

      <section className="section detail-section" id="story">
        <div className="section-heading">
          <p className="eyebrow">Story</p>
          <h2>What mattered, what I built, and what stayed with me.</h2>
        </div>

        <div className="detail-columns">
          {project.story.map((entry) => (
            <article className="detail-column" key={entry.title}>
              <h3>{entry.title}</h3>
              <p>{entry.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section detail-section">
        <div className="section-heading">
          <p className="eyebrow">Focus</p>
          <h2>The parts that stayed with me.</h2>
        </div>

        <ul className="focus-list">
          {project.focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section detail-section">
        <div className="section-heading">
          <p className="eyebrow">Outcomes</p>
          <h2>What came out of it.</h2>
        </div>

        <ul className="outcome-list">
          {project.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {project.links && project.links.length > 0 && (
          <div className="project-links">
            {project.links.map((link) => (
              <a
                className="button-link"
                href={link.href}
                key={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </section>

      <section className="section detail-section" id="gallery">
        <div className="section-heading">
          <p className="eyebrow">Gallery</p>
          <h2>{`Some moments from ${project.title}.`}</h2>
        </div>

        <div className="gallery-grid">
          {project.gallery.map((image) => (
            <figure className="gallery-item" key={image.src}>
              <PortfolioImage src={image.src} alt={image.alt} />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section next-project">
        <div>
          <p className="eyebrow">Next</p>
          <h2>{nextProject.title}</h2>
          <p className="body-copy">{nextProject.homeNote}</p>
        </div>
        <div className="hero-actions">
          <a className="button-link" href={`#/projects/${nextProject.slug}`}>
            Open next project
          </a>
          <a className="button-link button-link-muted" href={HOME_HASH}>
            Back to home
          </a>
        </div>
      </section>
    </>
  );
}
