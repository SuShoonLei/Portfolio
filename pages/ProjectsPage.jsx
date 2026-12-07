import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { SpiralHoverAnchor } from "../SpiralHoverWrap.jsx";
import { Tag } from "../components/Tag.jsx";
import { SectionTitleDecrypt } from "../components/SectionTitleDecrypt.jsx";
import { PROJECTS, CATEGORY_ORDER } from "../data/portfolio.js";

const STATUS_LABEL = {
  "in-progress": "In progress",
  planned: "Planned",
};

const CHIP_CLASSES = ["tc", "ti", "tv", "tg", "ty", "tp"];

function ProjectCard({ banner, bannerBg, hackathon, title, desc, tags, links, linksByTitle, status }) {
  const resolvedLinks = linksByTitle?.[title] || links || [];
  const statusLabel = status && status !== "shipped" ? STATUS_LABEL[status] : null;

  return (
    <div className="project-card">
      <div className="p-banner-wrap">
        <div className="p-banner" style={{ background: bannerBg }}>{banner}</div>
        {hackathon && <span className="hackathon-badge">🏆 Hackathon</span>}
        {statusLabel && <span className="status-badge">{statusLabel}</span>}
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

function CategoryBlock({ category, items, linksByTitle }) {
  if (!items?.length) return null;
  return (
    <div className="projects-built-block">
      <div className="cat-heading">{category}</div>
      <div className="projects-grid">
        {items.map(project => (
          <ProjectCard key={project.title} {...project} linksByTitle={linksByTitle} />
        ))}
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const { config } = useOutletContext();
  const { allProjectsUrl, linksByTitle } = config.projects;
  const [filter, setFilter] = useState("All");

  const populatedCategories = CATEGORY_ORDER.filter(cat =>
    PROJECTS.some(p => p.category === cat)
  );
  const featured = PROJECTS.filter(
    p => p.featured && p.status !== "planned" && (filter === "All" || p.category === filter)
  );
  const categoriesToShow = filter === "All" ? populatedCategories : populatedCategories.filter(c => c === filter);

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
          All
        </button>
        {populatedCategories.map((cat, i) => (
          <button
            key={cat}
            type="button"
            className={`tag ${CHIP_CLASSES[i % CHIP_CLASSES.length]} cat-filter-chip${filter === cat ? " is-active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <div className="projects-grid">
          {featured.map(project => (
            <ProjectCard key={project.title} {...project} linksByTitle={linksByTitle} />
          ))}
        </div>
      )}

      {categoriesToShow.map(category => (
        <CategoryBlock
          key={category}
          category={category}
          items={PROJECTS.filter(p => p.category === category)}
          linksByTitle={linksByTitle}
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
