// LLM API pricing data. All prices are USD per 1 million tokens.
// PRICES_VERIFIED_ON is surfaced on every page that renders this data — AI
// engines weight content freshness heavily, so bump it on every re-check even
// when nothing changed.
export const PRICES_VERIFIED_ON = '2026-07-14';

export interface ModelPricing {
  id: string;
  provider: 'OpenAI' | 'Anthropic' | 'DeepSeek' | 'Google';
  name: string;
  /** USD per 1M input tokens (cache miss) */
  input: number;
  /** USD per 1M output tokens */
  output: number;
  /** USD per 1M cached input tokens (cache read) */
  cachedInput: number;
  /** Fractional discount when using the provider's batch API (0.5 = 50% off). 0 = no batch API. */
  batchDiscount: number;
  /** Context window, thousands of tokens */
  contextK: number;
  tier: 'frontier' | 'mid' | 'budget';
  notes?: string;
}

export const MODELS: ModelPricing[] = [
  // ── OpenAI ──────────────────────────────────────────────────────────────
  {
    id: 'gpt-5.6-sol', provider: 'OpenAI', name: 'GPT-5.6 Sol',
    input: 5.0, output: 30.0, cachedInput: 0.5, batchDiscount: 0.5,
    contextK: 1050, tier: 'frontier',
  },
  {
    id: 'gpt-5.6-terra', provider: 'OpenAI', name: 'GPT-5.6 Terra',
    input: 2.5, output: 15.0, cachedInput: 0.25, batchDiscount: 0.5,
    contextK: 1050, tier: 'mid',
  },
  {
    id: 'gpt-5.6-luna', provider: 'OpenAI', name: 'GPT-5.6 Luna',
    input: 1.0, output: 6.0, cachedInput: 0.1, batchDiscount: 0.5,
    contextK: 1050, tier: 'budget',
  },

  // ── Anthropic ───────────────────────────────────────────────────────────
  {
    id: 'claude-fable-5', provider: 'Anthropic', name: 'Claude Fable 5',
    input: 10.0, output: 50.0, cachedInput: 1.0, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
  },
  {
    id: 'claude-opus-4.8', provider: 'Anthropic', name: 'Claude Opus 4.8',
    input: 5.0, output: 25.0, cachedInput: 0.5, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
    notes: 'Fast Mode is billed at 2x ($10/$50).',
  },
  {
    id: 'claude-sonnet-5', provider: 'Anthropic', name: 'Claude Sonnet 5',
    input: 2.0, output: 10.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
    notes: 'Introductory pricing through 2026-08-31; standard pricing is $3/$15 after that.',
  },
  {
    id: 'claude-sonnet-4.6', provider: 'Anthropic', name: 'Claude Sonnet 4.6',
    input: 3.0, output: 15.0, cachedInput: 0.3, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
  },
  {
    id: 'claude-haiku-4.5', provider: 'Anthropic', name: 'Claude Haiku 4.5',
    input: 1.0, output: 5.0, cachedInput: 0.1, batchDiscount: 0.5,
    contextK: 200, tier: 'budget',
  },

  // ── DeepSeek ────────────────────────────────────────────────────────────
  {
    id: 'deepseek-v4-pro', provider: 'DeepSeek', name: 'DeepSeek V4 Pro',
    input: 0.435, output: 0.87, cachedInput: 0.003625, batchDiscount: 0,
    contextK: 1000, tier: 'mid',
    notes: 'OpenAI- and Anthropic-compatible API. No batch API; relies on automatic caching (99% cache-read discount).',
  },
  {
    id: 'deepseek-v4-flash', provider: 'DeepSeek', name: 'DeepSeek V4 Flash',
    input: 0.14, output: 0.28, cachedInput: 0.0028, batchDiscount: 0,
    contextK: 1000, tier: 'budget',
    notes: 'OpenAI- and Anthropic-compatible API. deepseek-chat / deepseek-reasoner aliases are deprecated 2026-07-24.',
  },

  // ── Google ──────────────────────────────────────────────────────────────
  {
    id: 'gemini-3.1-pro', provider: 'Google', name: 'Gemini 3.1 Pro',
    input: 2.0, output: 12.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
    notes: 'Prompts above 200K tokens are billed at $4/$18. Context caching adds a $4.50/1M-tokens/hour storage fee.',
  },
  {
    id: 'gemini-3.5-flash', provider: 'Google', name: 'Gemini 3.5 Flash',
    input: 1.5, output: 9.0, cachedInput: 0.15, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
  },
  {
    id: 'gemini-3.1-flash-lite', provider: 'Google', name: 'Gemini 3.1 Flash-Lite',
    input: 0.25, output: 1.5, cachedInput: 0.025, batchDiscount: 0.5,
    contextK: 1000, tier: 'budget',
  },
];

export const PRICING_SOURCES = [
  { name: 'OpenAI pricing', url: 'https://developers.openai.com/api/docs/pricing' },
  { name: 'Anthropic pricing', url: 'https://platform.claude.com/docs/en/about-claude/pricing' },
  { name: 'DeepSeek pricing', url: 'https://api-docs.deepseek.com/quick_start/pricing' },
  { name: 'Gemini API pricing', url: 'https://ai.google.dev/gemini-api/docs/pricing' },
];
