import { useState } from 'react';
import {
  BarChart3,
  Bitcoin,
  Blocks,
  BrainCircuit,
  Clock,
  Code2,
  Database,
  ExternalLink,
  Github,
  Layers,
  LineChart,
  Star,
  Terminal,
  Workflow,
} from 'lucide-react';
import { timeAgo } from '../lib/github.js';

const LANGUAGE_COLORS = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  SQL: '#e38c00',
  DAX: '#f2c811',
  'C#': '#178600',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
};

/** Icon + gradient used when a project has no screenshot. */
const CATEGORY_ART = {
  'data-engineering': [Workflow, 'from-sky-500/30 via-cyan-500/10 to-transparent'],
  sql: [Database, 'from-amber-500/30 via-orange-500/10 to-transparent'],
  python: [Terminal, 'from-blue-500/30 via-yellow-400/10 to-transparent'],
  etl: [Workflow, 'from-emerald-500/30 via-teal-500/10 to-transparent'],
  'data-warehousing': [Layers, 'from-indigo-500/30 via-sky-500/10 to-transparent'],
  bi: [BarChart3, 'from-fuchsia-500/30 via-pink-500/10 to-transparent'],
  visualization: [LineChart, 'from-rose-500/30 via-orange-500/10 to-transparent'],
  'ai-ml': [BrainCircuit, 'from-violet-500/30 via-purple-500/10 to-transparent'],
  'full-stack': [Blocks, 'from-cyan-500/30 via-sky-500/10 to-transparent'],
  blockchain: [Bitcoin, 'from-yellow-500/30 via-amber-500/10 to-transparent'],
  web: [Code2, 'from-sky-500/30 via-indigo-500/10 to-transparent'],
  tools: [Terminal, 'from-slate-500/30 via-slate-400/10 to-transparent'],
  other: [Code2, 'from-slate-500/30 via-slate-400/10 to-transparent'],
};

function Thumbnail({ project }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [Icon, gradient] = CATEGORY_ART[project.category] || CATEGORY_ART.other;
  const showImage = project.image && !failed;

  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl border-b border-slate-200/70 bg-slate-100 dark:border-white/[0.06] dark:bg-white/[0.02]">
      {/* Placeholder art — always rendered so the image can fade in on top */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} aria-hidden="true" />
      <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
      {!showImage && (
        <Icon
          className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-slate-400/80 dark:text-white/30"
          aria-hidden="true"
        />
      )}

      {showImage && (
        <img
          src={project.image}
          alt={`Screenshot of ${project.title || project.repo}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={[
            'absolute inset-0 h-full w-full object-cover object-top transition duration-500',
            'group-hover:scale-[1.03]',
            loaded ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        />
      )}

      {/* Bottom fade keeps the transition into the card body smooth */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/90 to-transparent dark:from-ink/90"
        aria-hidden="true"
      />
    </div>
  );
}

export default function ProjectCard({ project }) {
  const { title, repo, description, categoryLabel, tech, featured, url, demo, language, stars, pushedAt } =
    project;
  const updated = timeAgo(pushedAt);

  return (
    <article className="card-surface card-hover group relative flex h-full flex-col overflow-hidden">
      <Thumbnail project={project} />

      {featured && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-ink/70 px-2.5 py-1 text-xs font-semibold text-accent-400 backdrop-blur">
          <Star className="h-3 w-3 fill-current" />
          Featured
        </span>
      )}

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {categoryLabel}
        </span>
        <h3 className="mt-1.5 text-xl font-semibold leading-snug tracking-tight">
          <a
            href={demo || url}
            target="_blank"
            rel="noreferrer"
            className="after:absolute after:inset-0 after:content-[''] hover:text-accent-600 dark:hover:text-accent-400"
          >
            {title || repo}
          </a>
        </h3>

        {/* Visible links directly under the title; z-10 keeps them above the card-wide overlay */}
        <div className="relative z-10 mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-accent-600 underline-offset-4 hover:underline dark:text-accent-400"
            >
              <ExternalLink className="h-4 w-4" />
              {demoLabel(demo)}
            </a>
          )}
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-300 dark:hover:text-white"
          >
            <Github className="h-4 w-4" />
            GitHub repo
          </a>
        </div>

        <p className="mt-3 line-clamp-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {tech.slice(0, 8).map((t) => (
            <li
              key={t}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-6 text-sm text-slate-500 dark:text-slate-400">
          {language && (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: LANGUAGE_COLORS[language] || '#94a3b8' }}
                aria-hidden="true"
              />
              {language}
            </span>
          )}
          {stars > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3" />
              {stars}
            </span>
          )}
          {updated && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {updated}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/** "Live site · streamlit.app", "Live site · maxkarltun.github.io", etc. */
function demoLabel(href) {
  try {
    const host = new URL(href).hostname.replace(/^www\./, '');
    if (host.endsWith('streamlit.app')) return 'Live app · Streamlit';
    if (host.endsWith('github.io')) return 'Live site · GitHub Pages';
    return `Live site · ${host}`;
  } catch {
    return 'Live site';
  }
}
