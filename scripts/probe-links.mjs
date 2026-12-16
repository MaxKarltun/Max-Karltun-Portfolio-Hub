import { PROJECTS, GITHUB_USERNAME } from "../src/config/projects.js";
const names = ["README.md","readme.md","Readme.md","README.MD"];
async function ok(url) { try { const r = await fetch(url, { method: "GET", redirect: "follow" }); return r.ok; } catch { return false; } }
async function readme(repo) { for (const n of names) { const r = await fetch(`https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo}/HEAD/${n}`); if (r.ok) return await r.text(); } return ""; }
const skip = /shields\.io|badge|github\.com|githubusercontent|img\.|\.png|\.jpg|\.gif|localhost|nodejs\.org|npmjs|expressjs|reactjs|react\.dev|vite\.dev|python\.org|streamlit\.io|pandas\.|plotly\.com|mongodb\.com|mysql\.com|sequelize|mongoosejs|tailwindcss|iso\.org|opensource\.org|choosealicense|w3\.org|developer\.mozilla|getbootstrap|jquery|day\.js|fonts\.google|licdn|linkedin|youtube|wikipedia|heroku\.com\/?$|render\.com\/?$|netlify\.com\/?$|vercel\.com\/?$|ionicframework|capacitorjs|microsoft\.com|nuget\.org|dotnet|visualstudio|handlebarsjs|graphql\.org|apollographql|jestjs|inquirer|openweathermap\.org\/?$|google\.com\/?$|docs\.|learn\./i;
const out = [];
for (const p of PROJECTS) {
  const pages = `https://${GITHUB_USERNAME.toLowerCase()}.github.io/${p.repo}/`;
  const hasPages = await ok(pages);
  const md = await readme(p.repo);
  const links = [...new Set((md.match(/https?:\/\/[^\s)<>"'\]]+/g) || []).map(u => u.replace(/[.,;:]+$/, "")).filter(u => !skip.test(u)))];
  out.push({ repo: p.repo, configDemo: p.demo || "", pages: hasPages ? pages : "", readmeLinks: links.slice(0, 4) });
  console.log(p.repo.padEnd(42), hasPages ? "PAGES" : "-    ", (p.demo ? "cfg:" + p.demo : ""), links.length ? "| " + links.slice(0, 4).join(" , ") : "");
}

