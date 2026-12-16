import { useEffect, useMemo, useState } from 'react';
import { fetchUserRepos } from '../lib/github.js';
import { CATEGORIES, GITHUB_USERNAME, PROJECTS } from '../config/projects.js';

const categoryLabel = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

/** Absolute URLs pass through; relative paths resolve inside /public under the Pages base path. */
function resolveImage(image) {
  if (!image) return '';
  if (/^https?:\/\//i.test(image)) return image;
  return `${import.meta.env.BASE_URL}${image.replace(/^\/+/, '')}`;
}

/**
 * Merges the curated PROJECTS config with live GitHub data.
 * Config always wins for description/demo when provided; GitHub fills gaps.
 */
export function useProjects() {
  const [remote, setRemote] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'live' | 'cached' | 'offline'

  useEffect(() => {
    let cancelled = false;
    fetchUserRepos(GITHUB_USERNAME).then((result) => {
      if (cancelled) return;
      if (!result) {
        setStatus('offline');
        return;
      }
      setRemote(result.repos);
      setStatus(result.fromCache ? 'cached' : 'live');
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const projects = useMemo(
    () =>
      PROJECTS.map((p, index) => {
        const gh = remote?.[p.repo];
        return {
          ...p,
          order: index,
          categoryLabel: categoryLabel[p.category] || p.category,
          url: gh?.html_url || `https://github.com/${GITHUB_USERNAME}/${p.repo}`,
          description:
            p.description || gh?.description || 'Source code and documentation available on GitHub.',
          language: gh?.language || null,
          demo: p.demo || gh?.homepage || '',
          image: resolveImage(p.image),
          topics: gh?.topics || [],
          stars: gh?.stargazers_count || 0,
          pushedAt: gh?.pushed_at || null,
        };
      }),
    [remote]
  );

  const stats = useMemo(() => {
    if (!remote) return {};
    const repos = Object.values(remote);
    return {
      publicRepos: repos.length,
      languages: new Set(repos.map((r) => r.language).filter(Boolean)).size,
    };
  }, [remote]);

  return { projects, status, stats };
}
