import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProjectGrid from './components/ProjectGrid.jsx';
import Skills from './components/Skills.jsx';
import { useProjects } from './hooks/useProjects.js';
import { useTheme } from './hooks/useTheme.js';

export default function App() {
  const { theme, toggle } = useTheme();
  const { projects, status, stats } = useProjects();
  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-500 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900"
      >
        Skip to projects
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main className="flex-1">
        <Hero projectCount={projects.length} featuredCount={featuredCount} stats={stats} />
        <ProjectGrid projects={projects} status={status} />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
