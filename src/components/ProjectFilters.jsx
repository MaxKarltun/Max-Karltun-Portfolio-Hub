import { Search, X } from 'lucide-react';
import { FILTERS } from '../config/projects.js';

export default function ProjectFilters({ activeFilter, onFilterChange, query, onQueryChange, counts }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = f.id === activeFilter;
          const count = counts[f.id] || 0;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onFilterChange(f.id)}
              disabled={count === 0 && f.id !== 'all'}
              className={[
                'inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition',
                active
                  ? 'border-accent-500 bg-accent-500 text-slate-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white',
                'disabled:cursor-not-allowed disabled:opacity-40',
              ].join(' ')}
            >
              {f.label}
              <span className={active ? 'opacity-70' : 'opacity-50'}>{count}</span>
            </button>
          );
        })}
      </div>

      <label className="relative block w-full lg:w-80">
        <span className="sr-only">Search projects</span>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search projects…"
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-base placeholder:text-slate-400 focus:border-accent-500 focus:outline-none dark:border-white/10 dark:bg-white/5"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </label>
    </div>
  );
}
