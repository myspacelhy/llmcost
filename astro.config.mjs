import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/site';

// Static output: AI crawlers (GPTBot, ClaudeBot, PerplexityBot) do not execute
// JavaScript, so every answer this site provides must exist in the static HTML.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
