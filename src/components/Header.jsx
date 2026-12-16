import { Github, Moon, Sun } from 'lucide-react';
import { site } from '../config/site.js';

const NAV = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/80 backdrop-blur dark:border-white/10 dark:bg-ink/80">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          {site.photo ? (
            <img
              src={`${import.meta.env.BASE_URL}${site.photo}`}
              alt=""
              width="36"
              height="36"
              className="h-9 w-9 shrink-0 rounded-full object-cover object-top ring-2 ring-accent-500/60"
            />
          ) : (
            <span className="grid h-8 w-8 place-items-center rounded-md bg-accent-500 font-mono text-sm font-bold text-slate-900">
              MK
            </span>
          )}
          <span className="hidden text-lg sm:inline">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-md px-3.5 py-2 text-base text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
            >
              {n.label}
            </a>
          ))}
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="rounded-md p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="rounded-md p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
