"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/content/projects";

type Filter = "All" | "Development Management" | "Design Management & Cost Control" | "Ongoing" | "Completed";
const FILTERS: Filter[] = ["All", "Development Management", "Design Management & Cost Control", "Ongoing", "Completed"];

function match(p: Project, f: Filter) {
  if (f === "All") return true;
  if (f === "Ongoing") return p.phase !== "Completed";
  if (f === "Completed") return p.phase === "Completed";
  return p.engagement === f;
}

/**
 * Filterable grid. Cards are rendered on the server and passed in as children
 * (keyed by slug) so images and review notes stay server components.
 */
export default function ProjectExplorer({
  projects,
  cards,
}: {
  projects: Pick<Project, "slug" | "phase" | "engagement">[];
  cards: Record<string, React.ReactNode>;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f, projects.filter((p) => match(p as Project, f)).length])),
    [projects]
  );
  const visible = projects.filter((p) => match(p as Project, filter));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
            <span className="count">{counts[f]}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>
      <div className="project-grid">
        {visible.map((p) => (
          <div key={p.slug} style={{ display: "contents" }}>
            {cards[p.slug]}
          </div>
        ))}
      </div>
    </>
  );
}
