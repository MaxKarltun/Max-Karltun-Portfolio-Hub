// Helper: find the first non-badge image in each featured repo's README and
// print a JSON map you can paste into src/config/projects.js as `image` fields.
//
//   node scripts/find-readme-images.mjs
//
// Uses raw.githubusercontent.com (not the REST API) so it never consumes
// GitHub API rate limit.
import { PROJECTS, GITHUB_USERNAME } from '../src/config/projects.js';

const README_NAMES = ['README.md', 'readme.md', 'Readme.md', 'README.MD', 'README'];
const BADGE_HOSTS = /shields\.io|badge|img\.shields|badgen|travis-ci|codecov|forthebadge|visitor-badge|komarev|githubusercontent\.com\/u\//i;

async function fetchReadme(repo) {
  for (const name of README_NAMES) {
    const url = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo}/HEAD/${name}`;
    const res = await fetch(url);
    if (res.ok) return await res.text();
  }
  return null;
}

function extractImages(md) {
  const out = [];
  const mdImg = /!\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  const htmlImg = /<img[^>]+src=["']([^"']+)["']/gi;
  let m;
  while ((m = mdImg.exec(md))) out.push({ src: m[1], index: m.index });
  while ((m = htmlImg.exec(md))) out.push({ src: m[1], index: m.index });
  return out.sort((a, b) => a.index - b.index).map((x) => x.src);
}

function resolve(repo, src) {
  if (/^https?:\/\//i.test(src)) {
    return src.replace(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\//i, 'https://raw.githubusercontent.com/$1/$2/');
  }
  const clean = src.replace(/^\.?\//, '');
  return `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo}/HEAD/${encodeURI(clean)}`;
}

async function isImage(url) {
  try {
    const res = await fetch(url);
    const type = res.headers.get('content-type') || '';
    return res.ok && type.startsWith('image/');
  } catch {
    return false;
  }
}

const results = {};
for (const p of PROJECTS) {
  const md = await fetchReadme(p.repo);
  if (!md) {
    results[p.repo] = null;
    console.log(`${p.repo.padEnd(42)} (no README)`);
    continue;
  }
  const candidates = extractImages(md).filter((s) => !BADGE_HOSTS.test(s) && !/\.svg(\?|$)/i.test(s));
  let chosen = null;
  for (const c of candidates) {
    const url = resolve(p.repo, c);
    if (await isImage(url)) {
      chosen = url;
      break;
    }
  }
  results[p.repo] = chosen;
  console.log(`${p.repo.padEnd(42)} ${chosen || '(none)'}`);
}

console.log('\nJSON:\n' + JSON.stringify(results, null, 2));
