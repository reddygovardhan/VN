"use client";

import { useState } from "react";
import type { Project } from "@/types/contentful";

export default function PortfolioGallery({ projects }: { projects: Project[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`rounded-2xl px-5 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-brand-primary text-white dark:bg-brand-secondary dark:text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-brand-darkCard dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-brand-darkCard"
          >
            <div
              className="h-48 bg-cover bg-center bg-[linear-gradient(125deg,#122D5166,#2B939B66,#209A6566)]"
              style={
                item.imageUrl ? { backgroundImage: `url(${item.imageUrl})` } : undefined
              }
            />
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-cyan">
                {item.category}
              </span>
              <h3 className="mt-2 font-heading text-h3">{item.title}</h3>
              {item.description && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              )}
              {item.client && (
                <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Partner: {item.client}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
