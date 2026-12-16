import { useMemo, useState } from 'react';
import { FILTERS } from '../config/projects.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectFilters from './ProjectFilters.jsx';

const lower = (s) => String(s || '').toLowerCase();

function matchesFilter(project, filter) {
  if (filter.id === 'all') return true;
  if (filter.categories?.includes(project.category)) return true;
  const techSet = new Set(project.tech.map(lower));
  return (filter.tech || []).some((t) => techSet.has(lower(t)));
}

function matchesQuery(project, q) {
  if (!q) return true;
  const haystack = [
    project.title,
    project.repo,
    project.description,
    project.categoryLabel,
    project.language,
    ...project.tech,
    ...project.topics,
  ]
    .map(lower)
    .join(' ');
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export default function ProjectGrid({ projects, status }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const c = {};
    for (const f of FILTERS) c[f.id] = projects.filter((p) => matchesFilter(p, f)).length;
    return c;
  }, [projects]);

  const visible = useMemo(() => {
    const filter = FILTERS.find((f) => f.id === activeFilter) || FILTERS[0];
    const q = lower(query.trim());
    return projects.filter((p) => matchesFilter(p, filter) && matchesQuery(p, q));
  }, [projects, activeFilter, query]);

  return (
    <section id="projects" className="scroll-mt-20">
      <div className="container-x py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-sm text-accent-600 dark:text-accent-400">// projects</p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Featured Work</h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
              A curated selection of {projects.length} repositories, ordered by relevance to data engineering,
              SQL, Python, and business intelligence.
            </p>
          </div>
          <StatusBadge status={status} />
        </div>

        <ProjectFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          query={query}
          onQueryChange={setQuery}
          counts={counts}
        />

        {visible.length === 0 ? (
          <p className="mt-12 text-center text-base text-slate-500 dark:text-slate-400">
            No projects match “{query}”. Try a different term or clear the filter.
          </p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {visible.map((p, i) => (
              <li
                key={p.repo}
                className="animate-fade-up h-full"
                style={{ animationDelay: `${Math.min(i, 11) * 40}ms` }}
              >
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function StatusBadge({ status }) {
  const map = {
    loading: ['bg-slate-400', 'Syncing with GitHub…'],
    live: ['bg-emerald-500', 'Live data from GitHub'],
    cached: ['bg-emerald-500', 'GitHub data (cached)'],
    offline: ['bg-amber-500', 'Showing curated data — GitHub unavailable'],
  };
  const [dot, label] = map[status] || map.loading;
  return (
    <span className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400" role="status">
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </span>
  );
}
