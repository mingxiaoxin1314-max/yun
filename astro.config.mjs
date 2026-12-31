import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://yunjichang.vip';

function loadPostDates() {
  const postsDir = path.resolve('./src/content/posts');
  const map = new Map();
  let latestDate = null;

  if (fs.existsSync(postsDir)) {
    for (const file of fs.readdirSync(postsDir)) {
      if (!file.endsWith('.md')) continue;
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
      const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fmMatch) continue;
      const fm = fmMatch[1];
      const updatedM = fm.match(/^updatedDate:\s*["']?(\d{4}-\d{2}-\d{2})["']?\s*$/m);
      const pubM = fm.match(/^pubDate:\s*["']?(\d{4}-\d{2}-\d{2})["']?\s*$/m);
      const dateStr = updatedM ? updatedM[1] : (pubM ? pubM[1] : null);
      if (dateStr) {
        map.set(`${SITE_URL}/posts/${slug}/`, dateStr);
        if (!latestDate || dateStr > latestDate) latestDate = dateStr;
      }
    }
  }

  return { map, latestDate };
}

const { map: postDates, latestDate } = loadPostDates();

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/go/'),
      serialize(item) {
        const lastmod = postDates.get(item.url) || latestDate;
        if (lastmod) {
          item.lastmod = lastmod;
        }
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
