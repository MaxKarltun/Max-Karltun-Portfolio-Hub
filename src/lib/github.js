/**
 * GitHub REST API client (public, unauthenticated).
 *
 * Strategy:
 *   - ONE request fetches up to 100 repos for the user, then we match by name.
 *   - Results are cached in localStorage for CACHE_TTL_MS to stay far below
 *     the 60 requests/hour unauthenticated rate limit.
 *   - Any failure (offline, 403 rate limit, 404) resolves to `null` so the UI
 *     can keep rendering from the local config.
 */

const CACHE_KEY = 'gh-repos-cache-v1';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

function readCache(username) {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.username !== username) return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.repos;
  } catch {
    return null;
  }
}

function writeCache(username, repos) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ username, timestamp: Date.now(), repos }));
  } catch {
    // Storage full or disabled — caching is best-effort only.
  }
}

/** Keep only the fields the UI needs so the cache stays small. */
function slimRepo(r) {
  return {
    name: r.name,
    description: r.description || '',
    language: r.language || null,
    html_url: r.html_url,
    homepage: r.homepage || '',
    topics: Array.isArray(r.topics) ? r.topics : [],
    stargazers_count: r.stargazers_count || 0,
    pushed_at: r.pushed_at,
    archived: Boolean(r.archived),
  };
}

/**
 * @param {string} username
 * @returns {Promise<{repos: Record<string, object>, fromCache: boolean} | null>}
 */
export async function fetchUserRepos(username) {
  const cached = readCache(username);
  if (cached) return { repos: cached, fromCache: true };

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&type=owner&sort=pushed`,
      { headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!res.ok) return null;

    const list = await res.json();
    const byName = {};
    for (const r of list) byName[r.name] = slimRepo(r);

    writeCache(username, byName);
    return { repos: byName, fromCache: false };
  } catch {
    return null;
  }
}

/** "3 days ago", "2 months ago", etc. */
export function timeAgo(isoDate) {
  if (!isoDate) return null;
  const diff = Date.now() - new Date(isoDate).getTime();
  const units = [
    ['year', 365 * 24 * 3600 * 1000],
    ['month', 30 * 24 * 3600 * 1000],
    ['week', 7 * 24 * 3600 * 1000],
    ['day', 24 * 3600 * 1000],
    ['hour', 3600 * 1000],
  ];
  for (const [label, ms] of units) {
    const n = Math.floor(diff / ms);
    if (n >= 1) return `${n} ${label}${n > 1 ? 's' : ''} ago`;
  }
  return 'just now';
}
