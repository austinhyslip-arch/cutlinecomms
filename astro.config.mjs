import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

// Sitemap "last modified" dates, so crawlers know which pages changed.
// Articles use the date in their frontmatter. Every other page uses the last git commit that touched
// its page file or the data it's built from. Uncommitted changes count as today.
const lastCommit = (files) => {
  const real = files.filter((f) => existsSync(f));
  if (!real.length) return null;
  const list = real.map((f) => `"${f}"`).join(' ');
  try {
    const dirty = execSync(`git status --porcelain -- ${list}`, { encoding: 'utf8' }).trim();
    if (dirty) return new Date();
    const out = execSync(`git log -1 --format=%cI -- ${list}`, { encoding: 'utf8' }).trim();
    return out ? new Date(out) : null;
  } catch {
    return null;
  }
};

const articleDate = (slug) => {
  const file = `src/content/insights/${slug}.md`;
  if (!existsSync(file)) return null;
  const front = readFileSync(file, 'utf8').split('---')[1] ?? '';
  const pick = (key) => front.match(new RegExp(`^${key}:\\s*(\\S+)`, 'm'))?.[1];
  const d = pick('updated') ?? pick('date');
  return d ? new Date(d) : null;
};

const filesFor = (path) => {
  const dynamic = {
    services: ['src/pages/services/[slug].astro', 'src/data/services.js', 'src/data/pricing.js'],
    work: ['src/pages/work/[slug].astro', 'src/data/cases.js', 'src/data/samples.js'],
    industries: ['src/pages/industries/[slug].astro', 'src/data/industries.js'],
    templates: ['src/pages/templates/[slug].astro', 'src/data/templates.js'],
  };
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 2 && dynamic[parts[0]]) return dynamic[parts[0]];
  if (parts[0] === 'insights') return ['src/pages/insights/index.astro', 'src/content/insights'];
  const base = parts.length ? parts.join('/') : 'index';
  return [`src/pages/${base}.astro`, `src/pages/${base}/index.astro`];
};

export default defineConfig({
  site: 'https://cutlinecomms.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const article = path.match(/^\/insights\/([^/]+)\/$/);
        const date = article ? articleDate(article[1]) : lastCommit(filesFor(path));
        if (date) item.lastmod = date.toISOString();
        return item;
      },
    }),
  ],
});
