import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/site';
import { PRICES_VERIFIED_ON } from './src/data/models';

// Static output: AI crawlers (GPTBot, ClaudeBot, PerplexityBot) do not execute
// JavaScript, so every answer this site provides must exist in the static HTML.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  // lastmod tracks the price re-verification date: every page renders from that data.
  integrations: [sitemap({ lastmod: new Date(PRICES_VERIFIED_ON) })],
});
