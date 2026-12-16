import { ArrowDown, Database, FileText, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { site } from '../config/site.js';

const btnSecondary =
  'inline-flex items-center gap-2 rounded-lg border border-slate-300/80 bg-white/60 px-5 py-2.5 text-base font-medium backdrop-blur transition hover:border-slate-400 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:hover:border-white/30 dark:hover:bg-white/10';

export default function Hero({ projectCount, featuredCount, stats }) {
  const { links } = site;

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Ambient background: dot grid + two slow-floating gradient blobs */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent-500/20 blur-3xl dark:bg-accent-500/15"
      />
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -right-40 top-20 h-[26rem] w-[26rem] rounded-full bg-violet-glow/20 blur-3xl [animation-delay:-4s] dark:bg-violet-glow/10"
      />

      <div className="relative container-x pb-20 pt-20 sm:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div>
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          <Database className="h-3.5 w-3.5 text-accent-600 dark:text-accent-400" />
          {site.headline}
        </div>

        <h1 className="animate-fade-up mt-6 max-w-4xl text-5xl font-bold tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-7xl xl:text-8xl">
          <span className="text-gradient">{site.name}</span>
        </h1>

        <p className="animate-fade-up mt-6 max-w-3xl text-xl leading-relaxed text-slate-700 [animation-delay:160ms] dark:text-slate-300 sm:text-2xl">
          {site.tagline}
        </p>
        <p className="animate-fade-up mt-5 max-w-3xl text-base leading-relaxed text-slate-500 [animation-delay:240ms] sm:text-lg dark:text-slate-400">
          {site.bio}
        </p>
        {site.bioExtra && (
          <p className="animate-fade-up mt-4 max-w-3xl border-l-2 border-accent-500/60 pl-4 text-base leading-relaxed text-slate-600 [animation-delay:280ms] sm:text-lg dark:text-slate-300">
            {site.bioExtra}
          </p>
        )}

        <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3 [animation-delay:320ms]">
          <a
            href="#projects"
            className="btn-glow inline-flex items-center gap-2 rounded-lg bg-accent-500 px-5 py-2.5 text-base font-semibold text-slate-900 transition hover:bg-accent-400"
          >
            Explore {projectCount} projects
            <ArrowDown className="h-4 w-4" />
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className={btnSecondary}>
            <Github className="h-4 w-4" />
            GitHub
          </a>
          {links.linkedin && (
            <a href={links.linkedin} target="_blank" rel="noreferrer" className={btnSecondary}>
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          )}
          {links.email && (
            <a href={links.email} className={btnSecondary}>
              <Mail className="h-4 w-4" />
              Email
            </a>
          )}
          {links.resume && (
            <a href={links.resume} target="_blank" rel="noreferrer" className={btnSecondary}>
              <FileText className="h-4 w-4" />
              Resume
            </a>
          )}
        </div>

        {/* Terminal-style stat strip */}
        <div className="animate-fade-up mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 font-mono text-sm shadow-sm [animation-delay:400ms] dark:border-white/10 dark:bg-white/10 sm:grid-cols-4">
          <Stat label="featured" value={featuredCount} />
          <Stat label="curated" value={projectCount} />
          <Stat label="public repos" value={stats.publicRepos ?? '—'} />
          <Stat label="languages" value={stats.languages ?? '—'} />
        </div>

        {site.availability && (
          <p className="animate-fade-up mt-6 flex items-center gap-2 text-sm text-slate-500 [animation-delay:480ms] dark:text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {site.availability}
          </p>
        )}
        </div>

        {/* Portrait — first on mobile (above text), right column on desktop */}
        {site.photo && (
          <div className="animate-fade-up order-first flex justify-center [animation-delay:120ms] lg:order-none lg:justify-end">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent-500/40 via-violet-glow/20 to-transparent blur-2xl"
              />
              <div className="relative rounded-[2rem] bg-gradient-to-br from-accent-400 via-sky-300/60 to-violet-glow p-[2px] shadow-2xl shadow-accent-500/20">
                <img
                  src={`${import.meta.env.BASE_URL}${site.photo}`}
                  alt={`Portrait of ${site.name}`}
                  width="768"
                  height="1152"
                  fetchpriority="high"
                  decoding="async"
                  className="block h-72 w-56 rounded-[calc(2rem-2px)] object-cover object-top sm:h-96 sm:w-72 lg:h-[30rem] lg:w-[22rem] xl:h-[34rem] xl:w-[25rem]"
                />
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-200 bg-white/90 px-3 py-1 font-mono text-xs text-slate-600 shadow backdrop-blur dark:border-white/10 dark:bg-ink/90 dark:text-slate-300">
                @{site.githubUsername}
              </span>
            </div>
          </div>
        )}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white/80 px-5 py-4 backdrop-blur dark:bg-ink/80">
      <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
        <Terminal className="h-3 w-3" />
        {label}
      </div>
      <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">{value}</div>
    </div>
  );
}
