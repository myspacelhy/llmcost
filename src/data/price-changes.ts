// Log of LLM API price changes, newest first. Rendered at /llm-api-price-changes/.
//
// Rules for entries (the weekly price check appends here too):
// - Only record changes confirmed against the provider's official pricing page.
// - `date` is the provider's stated effective date when one is published.
//   Otherwise set `detectedBetween` to [previous check, check that found it]
//   and `date` to the later of the two.
// - A future `date` is shown under "Scheduled changes" until it passes.
// - Prices are USD per 1M tokens, written as "input / output" (plus cache when relevant).

export type ChangeKind = 'increase' | 'decrease' | 'restructure' | 'cancelled';

export interface PriceChange {
  date: string;
  detectedBetween?: [string, string];
  provider: 'OpenAI' | 'Anthropic' | 'DeepSeek' | 'Google';
  models: string;
  kind: ChangeKind;
  summary: string;
  before?: string;
  after?: string;
  source: string;
}

const SRC = {
  OpenAI: 'https://developers.openai.com/api/docs/pricing',
  Anthropic: 'https://platform.claude.com/docs/en/about-claude/pricing',
  DeepSeek: 'https://api-docs.deepseek.com/quick_start/pricing',
  Google: 'https://aistudio.google.com/docs/pricing',
} as const;

export const PRICE_CHANGES: PriceChange[] = [
  {
    date: '2027-03-01', provider: 'OpenAI', models: 'GPT-6.2 Astra, GPT-6.2 Sol (Ultrafast tier)',
    kind: 'increase',
    summary: 'Promotional Ultrafast pricing ends on February 28, 2027; from March 1, Ultrafast costs 6× the Standard rate. Standard, Batch and Flex prices are unchanged.',
    source: SRC.OpenAI,
  },
  {
    date: '2027-01-12', provider: 'Google', models: 'All Gemini 4 models',
    kind: 'increase',
    summary: 'Cache writes start costing 1.25× the service tier\'s base input rate. Cache-read prices are unchanged.',
    source: SRC.Google,
  },
  {
    date: '2027-01-01', provider: 'Google', models: 'Gemini 3.8 Flash',
    kind: 'increase',
    summary: 'All token prices doubled, including Batch, Flex, Priority, context caching and cache storage.',
    before: '$0.75 / $3.75 (cache $0.075)', after: '$1.50 / $7.50 (cache $0.15)',
    source: SRC.Google,
  },
  {
    date: '2027-01-01', provider: 'Google', models: 'Gemini 3.6 Flash',
    kind: 'increase',
    summary: 'All token prices doubled, including context caching and cache storage.',
    before: '$0.75 / $3.75 (cache $0.075)', after: '$1.50 / $7.50 (cache $0.15)',
    source: SRC.Google,
  },
  {
    date: '2026-12-16', detectedBetween: ['2026-07-14', '2026-12-16'], provider: 'DeepSeek', models: 'DeepSeek V4 Pro',
    kind: 'restructure',
    summary: 'Moved to peak / off-peak pricing. Peak hours (weekdays 01:00–04:00 and 06:00–10:00 UTC) cost 2× off-peak.',
    before: '$0.435 / $0.87', after: '$1.32 / $3.96 peak, $0.66 / $1.98 off-peak',
    source: SRC.DeepSeek,
  },
  {
    date: '2026-12-16', detectedBetween: ['2026-07-14', '2026-12-16'], provider: 'DeepSeek', models: 'DeepSeek V4 Flash → V4.1 Flash',
    kind: 'increase',
    summary: 'V4 Flash was retired; the deepseek-v4-flash name is now served and billed as V4.1 Flash (model name deepseek-flash), with peak / off-peak pricing.',
    before: '$0.14 / $0.28', after: '$0.30 / $1.20 peak, $0.15 / $0.60 off-peak',
    source: SRC.DeepSeek,
  },
  {
    date: '2026-12-16', detectedBetween: ['2026-07-14', '2026-12-16'], provider: 'OpenAI', models: 'GPT-5.6 Terra',
    kind: 'decrease',
    summary: 'Price cut.',
    before: '$2.50 / $15.00', after: '$2.00 / $12.00',
    source: SRC.OpenAI,
  },
  {
    date: '2026-12-16', detectedBetween: ['2026-07-14', '2026-12-16'], provider: 'OpenAI', models: 'GPT-5.6 Luna',
    kind: 'decrease',
    summary: 'Price cut by 80%.',
    before: '$1.00 / $6.00', after: '$0.20 / $1.20',
    source: SRC.OpenAI,
  },
  {
    date: '2026-09-01', provider: 'Anthropic', models: 'Claude Sonnet 5',
    kind: 'cancelled',
    summary: 'The scheduled increase to $3 / $15 did not happen. The $2 / $10 launch price, announced as introductory through August 31, 2026, became the standard price.',
    before: '$2 / $10 (introductory)', after: '$2 / $10 (standard)',
    source: SRC.Anthropic,
  },
];
