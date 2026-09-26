import { useEffect, useState } from "react";
import { SiteChrome } from "./components/SiteChrome";
import { FEATURED_PROJECTS, GITHUB_USERNAME } from "./data/portfolio";
import { useNavigation } from "./hooks/useNavigation";
import { useRepositories } from "./hooks/useRepositories";
import { clamp, getHeaderOffset, subscribeToViewport } from "./lib/viewport";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";

export function App() {
  const route = useNavigation();
  const { repos, status, retry } = useRepositories();
  const [showMusicAwards, setShowMusicAwards] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const activeProject = route.kind === "project"
    ? FEATURED_PROJECTS.find((project) => project.slug === route.slug)
    : undefined;

  useEffect(() => subscribeToViewport(() => {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    setScrollProgress(clamp(window.scrollY / maxScroll, 0, 1));
  }), []);

  useEffect(() => {
    document.title = activeProject ? `${activeProject.title} | Kevin P Chen` : "Kevin P Chen";
  }, [activeProject]);

  return (
    <div className={`page fade-mask-page page-${route.kind}`}>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById("main-content");
        if (!main) return;
        main.focus({ preventScroll: true });
        window.scrollTo({
          top: Math.max(0, main.getBoundingClientRect().top + window.scrollY - getHeaderOffset()),
          behavior: "instant",
        });
      }}>
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
      <div className="viewport-fade viewport-fade-top" aria-hidden="true" />
      <div className="viewport-fade viewport-fade-bottom" aria-hidden="true" />
      <SiteChrome route={route} />

      <main className="main" id="main-content" tabIndex={-1}>
        {activeProject ? (
          <ProjectPage project={activeProject} />
        ) : (
          <HomePage
            repos={repos}
            status={status}
            retry={retry}
            showMusicAwards={showMusicAwards}
            onToggleMusicAwards={() => setShowMusicAwards((open) => !open)}
          />
        )}
      </main>

      <footer className="site-footer">
        <span>Kevin P Chen</span>
        <span>New York / Shanghai</span>
        <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </footer>
    </div>
  );
}
