import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { site } from '../config/site.js';

export default function Footer() {
  const { links } = site;
  const year = new Date().getFullYear();

  const contacts = [
    { href: links.github, label: 'GitHub', Icon: Github, external: true },
    { href: links.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
    { href: links.email, label: 'Email', Icon: Mail, external: false },
    { href: links.resume, label: 'Resume', Icon: FileText, external: true },
  ].filter((c) => c.href);

  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgb(56_189_248/0.14),transparent_65%)]"
      />
      <div className="container-x relative py-24">
        <p className="font-mono text-sm text-accent-600 dark:text-accent-400">// contact</p>
        <h2 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Let's build something <span className="text-gradient">data-driven</span>.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-400">
          {site.availability}. The fastest way to reach me is through the links below.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {contacts.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              className="card-surface card-hover group inline-flex items-center gap-2 px-5 py-3 text-base font-medium"
            >
              <Icon className="h-4 w-4 text-accent-600 dark:text-accent-400" />
              {label}
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-500" />
            </a>
          ))}
        </div>

        {/* Status-bar style bottom line */}
        <div className="mt-16 flex flex-col gap-2 border-t border-slate-200 pt-6 font-mono text-xs text-slate-500 dark:border-white/10 dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.name} · portfolio layer over{' '}
            <a href={links.github} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
              github.com/{site.githubUsername}
            </a>
          </span>
          <span>React · Vite · Tailwind · GitHub Pages</span>
        </div>
      </div>
    </footer>
  );
}
