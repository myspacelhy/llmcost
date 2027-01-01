// LLM API pricing data. All prices are USD per 1 million tokens.
// PRICES_VERIFIED_ON is surfaced on every page that renders this data — AI
// engines weight content freshness heavily, so bump it on every re-check even
// when nothing changed.
export const PRICES_VERIFIED_ON = '2027-01-01';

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
  // Prices are the "Short" (<=272K input tokens) rates; Long-context rates apply above that.
  {
    id: 'gpt-6.3-astra', provider: 'OpenAI', name: 'GPT-6.3 Astra',
    input: 8.0, output: 40.0, cachedInput: 0.4, batchDiscount: 0.5,
    contextK: 1050, tier: 'frontier',
    notes: 'Above 272K input tokens the whole request is billed at $16/$60.',
  },
  {
    id: 'gpt-6.2-sol', provider: 'OpenAI', name: 'GPT-6.2 Sol',
    input: 2.0, output: 10.0, cachedInput: 0.1, batchDiscount: 0.5,
    contextK: 1050, tier: 'mid',
    notes: 'Above 272K input tokens billed at $4/$15.',
  },
  {
    id: 'gpt-6.1-terra', provider: 'OpenAI', name: 'GPT-6.1 Terra',
    input: 1.0, output: 5.0, cachedInput: 0.05, batchDiscount: 0.5,
    contextK: 1050, tier: 'mid',
    notes: 'Above 272K input tokens billed at $2/$7.50.',
  },
  {
    id: 'gpt-6-luna', provider: 'OpenAI', name: 'GPT-6 Luna',
    input: 0.1, output: 0.5, cachedInput: 0.01, batchDiscount: 0.5,
    contextK: 1050, tier: 'budget',
    notes: 'Above 272K input tokens billed at $0.20/$0.75.',
  },
  {
    id: 'gpt-5.6-sol', provider: 'OpenAI', name: 'GPT-5.6 Sol',
    input: 5.0, output: 30.0, cachedInput: 0.5, batchDiscount: 0.5,
    contextK: 1050, tier: 'frontier',
    notes: 'Above 272K input tokens billed at $10/$45.',
  },
  {
    id: 'gpt-5.6-terra', provider: 'OpenAI', name: 'GPT-5.6 Terra',
    input: 2.0, output: 12.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1050, tier: 'mid',
    notes: 'Above 272K input tokens billed at $4/$18.',
  },
  {
    id: 'gpt-5.6-luna', provider: 'OpenAI', name: 'GPT-5.6 Luna',
    input: 0.2, output: 1.2, cachedInput: 0.02, batchDiscount: 0.5,
    contextK: 1050, tier: 'budget',
    notes: 'Above 272K input tokens billed at $0.40/$1.80.',
  },

  // ── Anthropic ───────────────────────────────────────────────────────────
  {
    id: 'claude-fable-5.2', provider: 'Anthropic', name: 'Claude Fable 5.2',
    input: 8.0, output: 40.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
    notes: 'Fast Mode is billed at $16/$80.',
  },
  {
    id: 'claude-fable-5', provider: 'Anthropic', name: 'Claude Fable 5',
    input: 10.0, output: 50.0, cachedInput: 1.0, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
  },
  {
    id: 'claude-opus-5.6', provider: 'Anthropic', name: 'Claude Opus 5.6',
    input: 4.0, output: 20.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
    notes: 'Fast Mode is billed at $8/$40.',
  },
  {
    id: 'claude-opus-5.5', provider: 'Anthropic', name: 'Claude Opus 5.5',
    input: 4.0, output: 20.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
    notes: 'Fast Mode is billed at $8/$40.',
  },
  {
    id: 'claude-opus-4.8', provider: 'Anthropic', name: 'Claude Opus 4.8',
    input: 5.0, output: 25.0, cachedInput: 0.5, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
  },
  {
    id: 'claude-sonnet-5.6', provider: 'Anthropic', name: 'Claude Sonnet 5.6',
    input: 2.0, output: 10.0, cachedInput: 0.1, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
  },
  {
    id: 'claude-sonnet-5.5', provider: 'Anthropic', name: 'Claude Sonnet 5.5',
    input: 2.0, output: 10.0, cachedInput: 0.1, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
  },
  {
    id: 'claude-sonnet-5', provider: 'Anthropic', name: 'Claude Sonnet 5',
    input: 2.0, output: 10.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
    notes: 'The $2/$10 launch price became the standard price; the scheduled increase to $3/$15 was cancelled.',
  },
  {
    id: 'claude-sonnet-4.6', provider: 'Anthropic', name: 'Claude Sonnet 4.6',
    input: 3.0, output: 15.0, cachedInput: 0.3, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
  },
  {
    id: 'claude-haiku-5.5', provider: 'Anthropic', name: 'Claude Haiku 5.5',
    input: 0.1, output: 0.5, cachedInput: 0.01, batchDiscount: 0.5,
    contextK: 200, tier: 'budget',
    notes: 'Prompts over 100K tokens are billed at $0.50/$2.50 (cache reads $0.05).',
  },
  {
    id: 'claude-haiku-4.5', provider: 'Anthropic', name: 'Claude Haiku 4.5',
    input: 1.0, output: 5.0, cachedInput: 0.1, batchDiscount: 0.5,
    contextK: 200, tier: 'budget',
  },

  // ── DeepSeek ────────────────────────────────────────────────────────────
  // Peak-hour prices. Off-peak (all hours except weekdays 01:00-04:00 and
  // 06:00-10:00 UTC) is billed at 50% of these.
  {
    id: 'deepseek-v4-pro', provider: 'DeepSeek', name: 'DeepSeek V4 Pro',
    input: 1.32, output: 3.96, cachedInput: 0.044, batchDiscount: 0,
    contextK: 1000, tier: 'mid',
    notes: 'Peak-hour price; off-peak is 50% off ($0.66/$1.98). OpenAI- and Anthropic-compatible API. No batch API; relies on automatic caching.',
  },
  {
    id: 'deepseek-flash', provider: 'DeepSeek', name: 'DeepSeek V4.1 Flash',
    input: 0.3, output: 1.2, cachedInput: 0.006, batchDiscount: 0,
    contextK: 1000, tier: 'budget',
    notes: 'Peak-hour price; off-peak is 50% off ($0.15/$0.60). Model name deepseek-flash; the legacy deepseek-v4-flash name is served by V4.1 Flash. No batch API.',
  },

  // ── Google ──────────────────────────────────────────────────────────────
  // Gemini 4 models: implicit caching, no storage fee. From 2027-01-12 cache
  // writes on all Gemini 4 models cost 1.25x the base input rate.
  {
    id: 'gemini-4-carbon', provider: 'Google', name: 'Gemini Carbon',
    input: 4.0, output: 20.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
    notes: 'Model ID gemini-4-carbon. Implicit caching only. From 2027-01-12 cache writes cost 1.25x the input rate.',
  },
  {
    id: 'gemini-4-neon', provider: 'Google', name: 'Gemini Neon',
    input: 3.0, output: 15.0, cachedInput: 0.15, batchDiscount: 0.5,
    contextK: 1000, tier: 'frontier',
    notes: 'Model ID gemini-4-neon. From 2027-01-12 cache writes cost 1.25x the input rate.',
  },
  {
    id: 'gemini-4-hydrogen', provider: 'Google', name: 'Gemini Hydrogen',
    input: 1.5, output: 7.5, cachedInput: 0.075, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
    notes: 'Model ID gemini-4-hydrogen. From 2027-01-12 cache writes cost 1.25x the input rate.',
  },
  {
    id: 'gemini-3.1-pro', provider: 'Google', name: 'Gemini 3.1 Pro Preview',
    input: 2.0, output: 12.0, cachedInput: 0.2, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
    notes: 'Preview model. Prompts above 200K tokens are billed at $4/$18. Context caching adds a $4.50/1M-tokens/hour storage fee.',
  },
  {
    id: 'gemini-3.8-flash', provider: 'Google', name: 'Gemini 3.8 Flash',
    input: 1.5, output: 7.5, cachedInput: 0.15, batchDiscount: 0.5,
    contextK: 1000, tier: 'mid',
    notes: 'Price doubled on 2027-01-01 (was $0.75/$3.75). Context caching adds a $1.00/1M-tokens/hour storage fee.',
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
  { name: 'Gemini API pricing', url: 'https://aistudio.google.com/docs/pricing' },
];
