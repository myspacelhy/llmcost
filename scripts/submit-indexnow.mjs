// Submit all site URLs to IndexNow (Bing indexes power ChatGPT's web search).
// Setup:
//   1. Generate a key: any 32-char hex string.
//   2. Put it in INDEXNOW_KEY below AND create public/<key>.txt containing the key.
//   3. Deploy, then run: npm run indexnow
import { readFileSync } from 'node:fs';

const SITE = 'https://llmcosts.dev'; // keep in sync with src/data/site.ts
const INDEXNOW_KEY = process.env.INDEXNOW_KEY ?? '';

if (!INDEXNOW_KEY) {
  console.error('Set INDEXNOW_KEY env var (and serve public/<key>.txt) first.');
  process.exit(1);
}

// Pull URLs from the built sitemap
let urls;
try {
  const xml = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
} catch {
  console.error('dist/sitemap-0.xml not found — run `npm run build` first.');
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  }),
});

console.log(`IndexNow: submitted ${urls.length} URLs, status ${res.status}`);
