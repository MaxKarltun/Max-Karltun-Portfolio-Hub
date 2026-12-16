import { skillGroups } from '../config/site.js';

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 border-y border-slate-200/70 bg-white/50 dark:border-white/[0.06] dark:bg-white/[0.02]">
      <div className="container-x py-20">
        <p className="font-mono text-sm text-accent-600 dark:text-accent-400">// stack</p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Technology</h2>
        <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
          Tools I use to move data from source systems to decision-ready dashboards.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <div
              key={group.title}
              className="card-surface card-hover animate-fade-up p-7"
              style={{ animationDelay: `${gi * 60}ms` }}
            >
              <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                <span className="font-mono text-sm text-slate-400">0{gi + 1}</span>
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {group.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-sm text-slate-700 transition hover:-translate-y-0.5 hover:border-accent-500/60 hover:text-accent-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-accent-400"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
