import { useEffect, useState } from "react";
import { FEATURED_PROJECTS } from "../data/portfolio";
import { HOME_HASH, type Route } from "../lib/navigation";
import { getHeaderOffset, getStableDocumentTop, scrollToSection, subscribeToViewport } from "../lib/viewport";

function HomeButton({ label, onClick, active = false }: {
  label: string; onClick: () => void; active?: boolean;
}) {
  return <button type="button" className={`nav-button ${active ? "is-active" : ""}`}
    onClick={onClick} aria-current={active ? "location" : undefined}>{label}</button>;
}

export function SiteChrome({ route }: { route: Route }) {
  const [activeSection, setActiveSection] = useState("home");
  const project = route.kind === "project"
    ? FEATURED_PROJECTS.find((entry) => entry.slug === route.slug) : undefined;

  useEffect(() => {
    if (route.kind !== "home") return;
    return subscribeToViewport(() => {
      let current = "home";
      // Allow for subpixel rounding when scrolling to the exact section offset.
      const position = window.scrollY + getHeaderOffset() + 2;
      ["home", "work", "experience", "music-journey", "contact"].forEach((id) => {
        const section = document.getElementById(id);
        if (section && getStableDocumentTop(section) <= position) current = id;
      });
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      if (maxScroll - window.scrollY <= 2) current = "contact";
      setActiveSection(current);
    });
  }, [route.kind]);

  return (
    <header className="site-header">
      <a className="brand" href={HOME_HASH}>~/kevinpchen</a>
      {route.kind === "home" ? (
        <nav className="site-nav" aria-label="Primary">
          <HomeButton label="./ projects" onClick={() => scrollToSection("work")} active={activeSection === "work"} />
          <HomeButton label="./ experience" onClick={() => scrollToSection("experience")} active={activeSection === "experience"} />
          <HomeButton label="./ music" onClick={() => scrollToSection("music-journey")} active={activeSection === "music-journey"} />
          <HomeButton label="./ contact" onClick={() => scrollToSection("contact")} active={activeSection === "contact"} />
          <span className="header-status">ONLINE</span>
        </nav>
      ) : (
        <nav className="site-nav" aria-label="Project navigation">
          <a className="nav-link" href={HOME_HASH}>./ home</a>
          <HomeButton label="./ story" onClick={() => scrollToSection("story")} />
          <HomeButton label="./ gallery" onClick={() => scrollToSection("gallery")} />
          <span className="project-chip">{project?.index}</span>
        </nav>
      )}
    </header>
  );
}
