import { useEffect, useState } from "react";
import { PortfolioImage } from "../components/PortfolioImage";
import { ProjectLink } from "../components/ProjectLink";
import { ScrollFadeSection } from "../components/ScrollFadeSection";
import {
  EXPERIENCE_ITEMS,
  FEATURED_PROJECTS,
  GITHUB_USERNAME,
  MUSIC_JOURNEY_PARAGRAPHS,
  MUSIC_MILESTONES,
  RESUME_PATH,
} from "../data/portfolio";
import type { Repository, RepositoryStatus } from "../data/repositories";
import type { StaggerStyle } from "../types";

type HomePageProps = {
  repos: Repository[];
  status: RepositoryStatus;
  retry: () => void;
  showMusicAwards: boolean;
  onToggleMusicAwards: () => void;
};

const REPOSITORY_STATUS_COPY: Partial<Record<RepositoryStatus, string>> = {
  loading: "Loading repositories.",
  partial: "Some live repository details could not be refreshed.",
  offline: "Live repository details are unavailable.",
};

export function HomePage({
  repos,
  status,
  retry,
  showMusicAwards,
  onToggleMusicAwards,
}: HomePageProps) {
  const [hasOpenedMusicAwards, setHasOpenedMusicAwards] = useState(showMusicAwards);

  useEffect(() => {
    if (showMusicAwards) {
      setHasOpenedMusicAwards(true);
    }
  }, [showMusicAwards]);

  const repositoryStatusCopy = REPOSITORY_STATUS_COPY[status];
  const shouldRenderMusicAwards = showMusicAwards || hasOpenedMusicAwards;

  return (
    <>
      <ScrollFadeSection>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="hero-prompt">
              <span>$ connect</span>
              <span>portfolio.init()</span>
              <span className="cursor">_</span>
            </p>
            <h1>
              <span>#</span> Kevin P Chen
            </h1>
            <p className="hero-subtitle">Backend / ML Systems Builder</p>
            <p className="hero-body">
              Building backend and ML systems with the precision and discipline shaped by over a
              decade of music.
            </p>
            <p className="hero-body">
              Focused on backend infrastructure, distributed systems, and applied machine learning.
            </p>
            <div className="hero-actions">
              <a className="button-link" href={RESUME_PATH} target="_blank" rel="noreferrer">
                Resume
              </a>
              <a
                className="button-link button-link-muted"
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a className="button-link button-link-muted" href="#/projects/alphadomi">
                Featured projects
              </a>
            </div>
          </div>

          <div className="hero-signal-strip" aria-label="At a glance">
            <div className="hero-signal-item">
              <span className="hero-signal-label">SYSTEMS</span>
              <p>
                Internal tools, APIs, data services, and infrastructure built for people who
                actually depend on them.
                <span className="hero-signal-meta">
                  Python / REST / SQL / MongoDB / Docker / Kubernetes
                </span>
              </p>
            </div>
            <div className="hero-signal-item">
              <span className="hero-signal-label">AI</span>
              <p>
                Applied AI for scientific and language systems, from AF3 antibody scoring to
                LLM-based morpheme segmentation.
                <span className="hero-signal-meta">
                  AF3 / LLMs / PyTorch / Bioinformatics / NLP
                </span>
              </p>
            </div>
            <div className="hero-signal-item">
              <span className="hero-signal-label">INTERFACE</span>
              <p>
                Making complex technical systems easier to understand, debug, and trust for the
                people who actually use them.
                <span className="hero-signal-meta">
                  Systems UX / Feedback / Workflows
                </span>
              </p>
            </div>
          </div>

          <figure className="hero-media hero-portrait-frame">
            <PortfolioImage
              className="hero-portrait-image"
              src="/media/hero-portrait.webp"
              alt="Portrait of Kevin Chen."
              priority
            />
            <figcaption className="hero-portrait-caption">
              <span>NYU Tandon CS</span>
              <span>New York / Shanghai</span>
            </figcaption>
          </figure>
        </section>
      </ScrollFadeSection>

      <ScrollFadeSection>
        <section className="section about-section" aria-label="About">
          <div className="terminal-section-heading">
            <span>01. ABOUT</span>
            <em>// systems, music, and engineering discipline</em>
          </div>
          <div className="about-grid">
            <div className="about-lead">
              <p className="body-copy about-lead-copy">
                I care most about systems that are measurable, calm under load, and usable by the
                people who depend on them.
              </p>
              <p className="body-copy">
                A lot of my work sits at the intersection of infrastructure, research, and
                communication. I like building things that are technically solid, but I care just
                as much about whether they stay understandable to the people around them.
              </p>
            </div>
            <div className="about-facts">
              <div className="about-fact">
                <span>SCHOOL</span>
                <strong>Computer Science at NYU Tandon</strong>
              </div>
              <div className="about-fact">
                <span>MINORS</span>
                <strong>Mathematics and Game Engineering</strong>
              </div>
              <div className="about-fact">
                <span>EXPERIENCE</span>
                <strong>Biotech, travel, internal tools, and research infrastructure</strong>
              </div>
            </div>
          </div>
        </section>
      </ScrollFadeSection>

      <ScrollFadeSection>
        <section className="section" id="work">
          <div className="section-heading">
            <div className="terminal-section-heading">
              <span>02. PROJECTS</span>
              <em>// selected work and case studies</em>
            </div>
            <h2>Three projects that explain how I think.</h2>
          </div>

          <div className="project-list">
            {FEATURED_PROJECTS.map((project, index) => {
              const cardImage = project.cardImage ?? project.heroImage;

              return (
                <article
                  className="project-row stagger-reveal"
                  key={project.slug}
                  style={{ "--stagger-index": index } as StaggerStyle}
                >
                  <div className="project-number">{project.index}</div>
                  <div className="project-thumb">
                    <PortfolioImage
                      src={cardImage.src}
                      alt={cardImage.alt}
                      style={
                        project.cardImagePosition
                          ? { objectPosition: project.cardImagePosition }
                          : undefined
                      }
                    />
                  </div>
                  <div className="project-copy">
                    <p className="project-eyebrow">{project.eyebrow}</p>
                    <h3>{project.title}</h3>
                    <p className="body-copy">{project.homeNote}</p>
                    <div className="project-meta">
                      <span>{project.role}</span>
                      <span>{project.outcome}</span>
                    </div>
                  </div>
                  <div className="project-action">
                    <ProjectLink label="Open project" slug={project.slug} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollFadeSection>

      <ScrollFadeSection>
        <section className="section section-split" id="experience">
          <div className="section-heading">
            <div className="terminal-section-heading">
              <span>03. EXPERIENCE</span>
              <em>// internships, research, and backend systems</em>
            </div>
            <h2>Internships and research in backend and ML.</h2>
          </div>

          <div className="timeline">
            {EXPERIENCE_ITEMS.map((item) => (
              <article className="timeline-item" key={`${item.company}-${item.period}`}>
                <div className="timeline-meta">
                  <p>{item.period}</p>
                  <span>{item.location}</span>
                </div>
                <div className="timeline-copy">
                  <h3>
                    {item.title}
                    <span>
                      @ {item.companyUrl ? (
                        <a className="inline-link" href={item.companyUrl} target="_blank" rel="noreferrer">
                          {item.company}
                        </a>
                      ) : item.company}
                    </span>
                  </h3>
                  <ul>
                    {item.points.map((point, index) => (
                      <li key={index}>
                        {typeof point === "string" ? point : point.map((part) =>
                          typeof part === "string" ? part : (
                            <a key={part.href} className="inline-link" href={part.href} target="_blank" rel="noreferrer">
                              {part.label}
                            </a>
                          )
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollFadeSection>

      <ScrollFadeSection>
        <section className="section section-split">
          <div className="section-heading">
            <div className="terminal-section-heading">
              <span>04. GITHUB</span>
              <em>// selected repositories and active work</em>
            </div>
            <h2>Selected repositories from GitHub.</h2>
          </div>

          {repositoryStatusCopy && (
            <div className="hero-actions">
              <p className="body-copy muted-copy" role="status">
                {repositoryStatusCopy}
              </p>
              {status !== "loading" && (
                <button
                  type="button"
                  className="button-link button-link-muted"
                  onClick={retry}
                >
                  Retry
                </button>
              )}
            </div>
          )}

          <div className="repo-list">
            {repos.map((repo, index) => (
              <a
                className="repo-row stagger-reveal"
                href={repo.htmlUrl}
                key={repo.id}
                target="_blank"
                rel="noreferrer"
                style={{ "--stagger-index": index } as StaggerStyle}
              >
                <div>
                  <h3>{repo.displayName ?? repo.name}</h3>
                  {repo.description && <p>{repo.description}</p>}
                </div>
                <div className="repo-meta">
                  <span>{repo.language ?? "Unknown"}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </ScrollFadeSection>

      <ScrollFadeSection>
        <section className="section" id="music-journey">
          <div className="section-heading">
            <div className="terminal-section-heading">
              <span>05. MUSIC</span>
              <em>// performance, composition, and awards</em>
            </div>
            <h2>Before code, there was music.</h2>
          </div>

          <div className="music-journey-layout">
            <figure className="music-journey-media">
              <PortfolioImage
                src="/media/hero-award.webp"
                alt="Kevin Chen receiving a music award."
              />
            </figure>

            <div className="music-journey-copy">
              {MUSIC_JOURNEY_PARAGRAPHS.map((paragraph) => (
                <p className="body-copy" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              <p className="body-copy">
                I have also been composing since high school. One piece,{" "}
                <a
                  className="inline-link"
                  href="https://youtu.be/RlcAyMlH_Yk"
                  target="_blank"
                  rel="noreferrer"
                >
                  Rhapsody by Kevin P Chen
                </a>
                , won first prize in a UK international competition.
              </p>
              <p className="body-copy">
                I also performed{" "}
                <a
                  className="inline-link"
                  href="https://youtu.be/4kc013im1gA"
                  target="_blank"
                  rel="noreferrer"
                >
                  Vaclav Pichl Double Bass Concerto in C Major, I. Allegro moderato
                </a>{" "}
                at the Shanghai Oriental Art Center.
              </p>
            </div>
          </div>
        </section>
      </ScrollFadeSection>

      <ScrollFadeSection className="awards-scroll-block">
        <div className="awards-toggle-row">
          <button
            type="button"
            className="button-link button-link-muted awards-toggle"
            aria-expanded={showMusicAwards}
            aria-controls="music-awards-panel"
            onClick={onToggleMusicAwards}
          >
            {showMusicAwards ? "Hide Awards ▴" : "View Awards ▾"}
          </button>
        </div>

        <div
          id="music-awards-panel"
          className={`awards-panel ${showMusicAwards ? "is-open" : ""}`}
          aria-hidden={!showMusicAwards}
        >
          <div className="awards-panel-inner">
            {shouldRenderMusicAwards && (
              <div className="archive-grid awards-grid">
                {MUSIC_MILESTONES.map((item, index) => (
                  <article
                    className="archive-item stagger-reveal"
                    key={`${item.title}-${item.year}`}
                    style={{ "--stagger-index": index } as StaggerStyle}
                  >
                    <PortfolioImage src={item.image.src} alt={item.image.alt} />
                    <div className="archive-copy">
                      <p className="archive-year">{item.year}</p>
                      <h3>{item.title}</h3>
                      <p>{item.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </ScrollFadeSection>

      <ScrollFadeSection>
        <section className="section contact-section" id="contact">
          <div className="contact-grid">
            <div className="contact-copy">
              <div className="section-heading">
                <div className="terminal-section-heading">
                  <span>06. CONTACT</span>
                  <em>// backend, ML, research, and everything adjacent</em>
                </div>
                <h2>
                  Whether it’s backend, ML, research,
                  <br />
                  or something unconventional,
                  <br />
                  I’d love to hear about it.
                </h2>
              </div>

              <p className="body-copy">
                The easiest way to reach me is by email. I&apos;m especially interested
                in software engineering internships and research-adjacent work where
                strong infrastructure and thoughtful product thinking overlap.
              </p>
            </div>

            <div className="contact-links">
              <a className="button-link" href="mailto:kevin.p.chen@nyu.edu">
                kevin.p.chen@nyu.edu
              </a>
              <a
                className="button-link button-link-muted"
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="button-link button-link-muted"
                href="https://www.linkedin.com/in/kevinpchen628"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </ScrollFadeSection>
    </>
  );
}
