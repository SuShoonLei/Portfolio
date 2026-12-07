import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { SpiralHoverAnchor } from "../SpiralHoverWrap.jsx";
import { Tag } from "../components/Tag.jsx";
import { SectionTitleDecrypt } from "../components/SectionTitleDecrypt.jsx";
import { useReveal } from "../components/useReveal.js";
import { PROJECTS, CATEGORY_ORDER } from "../data/portfolio.js";

const CHIP_CLASSES = ["tc", "ti", "tv", "tg", "ty", "tp"];
const PREVIEW_COUNT = 6;

function ProjectCard({ banner, bannerBg, hackathon, title, desc, tags, links, linksByTitle, status }) {
  const revealRef = useReveal();
  const resolvedLinks = linksByTitle?.[title] || links || [];
  const showInProgress = status && status !== "shipped";

  return (
    <div ref={revealRef} className="project-card" data-reveal>
      <div className="p-banner-wrap">
        <div className="p-banner" style={{ background: bannerBg }}>{banner}</div>
        {hackathon && <span className="hackathon-badge">🏆 Hackathon</span>}
        {showInProgress && <span className="status-badge">In progress</span>}
      </div>
      <div className="p-body">
        <div className="p-title">{title}</div>
        <p className="p-desc">{desc}</p>
        <div className="tags" style={{ marginBottom: ".8rem" }}>
          {tags.map(([l, c]) => <Tag key={l} label={l} cls={c} />)}
        </div>
        {resolvedLinks.length > 0 && (
          <div className="p-links">
            {resolvedLinks.map(({ label, cls, href }) => (
              <SpiralHoverAnchor key={label} href={href} target="_blank" rel="noreferrer" className={`pl ${cls}`} canvasW={300} canvasH={52} starCount={340}>
                {label}
              </SpiralHoverAnchor>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CategoryBlock({ category, items, linksByTitle, fullyExpanded }) {
  const [expanded, setExpanded] = useState(false);
  if (!items?.length) return null;

  const showAll = fullyExpanded || expanded;
  const shown = showAll ? items : items.slice(0, PREVIEW_COUNT);
  const remaining = items.length - PREVIEW_COUNT;

  return (
    <div className="projects-built-block">
      <div className="cat-heading">
        {category}
        <span className="cat-heading-count"> ({items.length})</span>
      </div>
      <div className="projects-grid">
        {shown.map(project => (
          <ProjectCard key={project.title} {...project} linksByTitle={linksByTitle} />
        ))}
      </div>
      {!fullyExpanded && remaining > 0 && !expanded && (
        <button type="button" className="show-more-btn" onClick={() => setExpanded(true)}>
          Show {remaining} more
        </button>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  const { config } = useOutletContext();
  const { allProjectsUrl, linksByTitle } = config.projects;
  const [filter, setFilter] = useState("All");

  const visibleProjects = useMemo(
    () => PROJECTS.filter(p => !p.hidden),
    []
  );

  const counts = useMemo(() => {
    const map = Object.fromEntries(CATEGORY_ORDER.map(c => [c, 0]));
    for (const p of visibleProjects) {
      if (map[p.category] != null) map[p.category] += 1;
    }
    return map;
  }, [visibleProjects]);

  const populatedCategories = CATEGORY_ORDER.filter(cat => counts[cat] > 0);

  const featured = useMemo(() => {
    const list = visibleProjects.filter(p => p.featured);
    return [...list].sort((a, b) => {
      if (a.status === "shipped" && b.status !== "shipped") return -1;
      if (b.status === "shipped" && a.status !== "shipped") return 1;
      return 0;
    });
  }, [visibleProjects]);

  const showFeatured = filter === "All" && featured.length > 0;
  const categoriesToShow = filter === "All"
    ? populatedCategories
    : populatedCategories.filter(c => c === filter);

  return (
    <section id="projects">
      <div className="sec-label">Things I've built</div>
      <SectionTitleDecrypt prefix="Featured" accent="Projects" />
      <div className="sec-divider" />

      <div className="cat-filters tags" role="group" aria-label="Filter by category">
        <button
          type="button"
          className={`tag tc cat-filter-chip${filter === "All" ? " is-active" : ""}`}
          onClick={() => setFilter("All")}
        >
          All ({visibleProjects.length})
        </button>
        {populatedCategories.map((cat, i) => (
          <button
            key={cat}
            type="button"
            className={`tag ${CHIP_CLASSES[i % CHIP_CLASSES.length]} cat-filter-chip${filter === cat ? " is-active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat} ({counts[cat]})
          </button>
        ))}
      </div>

      {showFeatured && (
        <div className="projects-grid projects-featured-grid">
          {featured.map(project => (
            <ProjectCard key={project.title} {...project} linksByTitle={linksByTitle} />
          ))}
        </div>
      )}

      {categoriesToShow.map(category => (
        <CategoryBlock
          key={category}
          category={category}
          items={visibleProjects.filter(p =>
            p.category === category && (filter !== "All" || !p.featured)
          )}
          linksByTitle={linksByTitle}
          fullyExpanded={filter !== "All"}
        />
      ))}

      <p style={{ textAlign: "center", marginTop: "2.2rem", fontSize: ".87rem", color: "var(--text3)" }}>
        See all projects on &nbsp;
        <SpiralHoverAnchor href={allProjectsUrl} target="_blank" rel="noreferrer" className="projects-all-gh" canvasW={280} canvasH={56} starCount={380}>
          GitHub ↗
        </SpiralHoverAnchor>
      </p>
    </section>
  );
}
