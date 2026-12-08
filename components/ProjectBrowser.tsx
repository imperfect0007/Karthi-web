"use client";

import { useState } from "react";
import type { Project } from "@/lib/content";
import { ProjectCard } from "@/components/ProjectCard";

const filters = [
  { id: "all", label: "All" },
  { id: "available", label: "Available" },
  { id: "completed", label: "Completed" },
] as const;

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = projects.filter((project) => filter === "all" || project.availability === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            key={item.id}
            className="filter"
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="empty">Nothing in this group.</p>
      ) : (
        <div className="cards two">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </>
  );
}
