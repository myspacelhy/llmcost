import { MODELS, type ModelPricing } from '../data/models';
import { monthlyCost, type Workload } from './cost';

// Provider-vs-provider comparison pages. Everything here runs at build time and
// reuses the single cost model in cost.ts, so every number on a /compare/ page
// reproduces in the migration calculator.

export type Provider = ModelPricing['provider'];
export type Tier = ModelPricing['tier'];

export const PROVIDERS: { id: Provider; slug: string; family: string }[] = [
  { id: 'OpenAI', slug: 'openai', family: 'GPT' },
  { id: 'Anthropic', slug: 'anthropic', family: 'Claude' },
  { id: 'Google', slug: 'google', family: 'Gemini' },
  { id: 'DeepSeek', slug: 'deepseek', family: 'DeepSeek' },
];

export const TIERS: Tier[] = ['frontier', 'mid', 'budget'];

export const TIER_LABEL: Record<Tier, string> = {
  frontier: 'Frontier',
  mid: 'Mid tier',
  budget: 'Budget',
};

export interface CompareWorkload {
  slug: string;
  title: string;
  desc: string;
  workload: Workload;
}

// The same workload shapes used across the site's tools.
export const WORKLOADS: CompareWorkload[] = [
  {
    slug: 'support-chatbot',
    title: 'Customer-support chatbot',
    desc: '100,000 conversations/month, 2 calls each, 1,200 input / 300 output tokens per call, 60% cache hit, real-time',
    workload: { requestsPerMonth: 100_000, callsPerRequest: 2, inputTokensPerCall: 1200, outputTokensPerCall: 300, cacheHitRate: 0.6, useBatch: false },
  },
  {
    slug: 'rag-feature',
    title: 'RAG SaaS feature',
    desc: '1,000,000 queries/month, 1 call each, 3,000 input / 500 output tokens, 70% cache hit, real-time',
    workload: { requestsPerMonth: 1_000_000, callsPerRequest: 1, inputTokensPerCall: 3000, outputTokensPerCall: 500, cacheHitRate: 0.7, useBatch: false },
  },
  {
    slug: 'agent',
    title: 'Production AI agent',
    desc: '50,000 tasks/month, 5 LLM calls per task, 2,500 input / 400 output tokens per call, 70% cache hit, real-time',
    workload: { requestsPerMonth: 50_000, callsPerRequest: 5, inputTokensPerCall: 2500, outputTokensPerCall: 400, cacheHitRate: 0.7, useBatch: false },
  },
  {
    slug: 'batch-documents',
    title: 'Overnight document pipeline',
    desc: '2,000,000 documents/month, 1 call each, 4,000 input / 800 output tokens, 30% cache hit, batch API where available',
    workload: { requestsPerMonth: 2_000_000, callsPerRequest: 1, inputTokensPerCall: 4000, outputTokensPerCall: 800, cacheHitRate: 0.3, useBatch: true },
  },
];

/** Pricing-structure differences, restricted to facts already stated in models.ts notes and the methodology page. */
export const PROVIDER_TRAITS: Record<Provider, string[]> = {
  OpenAI: [
    'Batch API at 50% off, applied on top of cached-input rates.',
    'Long-context pricing: above 272K input tokens the whole request is billed at higher "Long" rates.',
  ],
  Anthropic: [
    'Batch API at 50% off, stacking with cache reads (a cached read in a batch costs 5% of list input price).',
    'Cache writes are billed at 1.25× (5-minute TTL) or 2× (1-hour TTL) the input price, so cache-churn-heavy workloads cost more than the cache-read price suggests.',
    'Claude Haiku 5.5 bills prompts over 100K tokens at 5× its base rates.',
  ],
  Google: [
    'Batch API at 50% off, applied on top of cached-input rates.',
    'Gemini 3.x context caching adds a storage fee ($4.50 per 1M tokens per hour on 3.1 Pro) on top of the cache-read price; Gemini 4 models have no storage fee.',
    'From 2027-01-12, cache writes on all Gemini 4 models cost 1.25× the base input rate.',
    'Gemini 3.1 Pro bills prompts above 200K tokens at higher rates; Gemini 3.8 Flash doubled to $1.50/$7.50 on 2027-01-01.',
  ],
  DeepSeek: [
    'No batch API: batch-eligible workloads get no 50% discount.',
    'Automatic prompt caching with cache reads at roughly 2–3% of the input price and no cache-write or storage fees.',
    'Time-of-day pricing: peak hours (weekdays 01:00–04:00 and 06:00–10:00 UTC) cost 2× off-peak. We list peak prices, so off-peak-heavy workloads cost up to 50% less than shown.',
    'OpenAI- and Anthropic-compatible API endpoints.',
  ],
};

/**
 * The model that represents each provider in each tier on the /compare/ pages.
 * Chosen explicitly (current generation, closest list price to the other
 * providers' picks) so that adding a model to models.ts never silently changes
 * a comparison. A missing tier means the provider has no model in that tier.
 */
export const TIER_PICKS: Record<Provider, Partial<Record<Tier, string>>> = {
  OpenAI: { frontier: 'gpt-6.3-astra', mid: 'gpt-6.2-sol', budget: 'gpt-6-luna' },
  Anthropic: { frontier: 'claude-fable-5.2', mid: 'claude-sonnet-5.6', budget: 'claude-haiku-5.5' },
  Google: { frontier: 'gemini-4-carbon', mid: 'gemini-4-hydrogen', budget: 'gemini-3.1-flash-lite' },
  DeepSeek: { mid: 'deepseek-v4-pro', budget: 'deepseek-flash' },
};

export function tierModel(provider: Provider, tier: Tier): ModelPricing | undefined {
  const id = TIER_PICKS[provider][tier];
  if (!id) return undefined;
  const m = MODELS.find((x) => x.id === id);
  if (!m || m.provider !== provider || m.tier !== tier) throw new Error(`TIER_PICKS: bad pick ${id} for ${provider}/${tier}`);
  return m;
}

export function cheapestModel(provider: Provider, w: Workload): { model: ModelPricing; total: number } {
  return MODELS.filter((m) => m.provider === provider)
    .map((model) => ({ model, total: monthlyCost(model, w).total }))
    .sort((a, b) => a.total - b.total)[0]!;
}

export interface TierRow {
  workload: CompareWorkload;
  tier: Tier;
  a: { model: ModelPricing; total: number };
  b: { model: ModelPricing; total: number };
  /** Which side is cheaper, and by how much relative to the more expensive side */
  cheaper: 'a' | 'b' | 'tie';
  diffPct: number;
}

function side(model: ModelPricing, w: Workload) {
  return { model, total: monthlyCost(model, w).total };
}

export function tierRows(a: Provider, b: Provider): TierRow[] {
  const rows: TierRow[] = [];
  for (const workload of WORKLOADS) {
    for (const tier of TIERS) {
      const ma = tierModel(a, tier);
      const mb = tierModel(b, tier);
      if (!ma || !mb) continue;
      const sa = side(ma, workload.workload);
      const sb = side(mb, workload.workload);
      const hi = Math.max(sa.total, sb.total);
      const diffPct = hi > 0 ? (Math.abs(sa.total - sb.total) / hi) * 100 : 0;
      rows.push({
        workload, tier, a: sa, b: sb, diffPct,
        cheaper: diffPct < 0.5 ? 'tie' : sa.total < sb.total ? 'a' : 'b',
      });
    }
  }
  return rows;
}

export interface Pair {
  slug: string;
  a: (typeof PROVIDERS)[number];
  b: (typeof PROVIDERS)[number];
}

export const PAIRS: Pair[] = PROVIDERS.flatMap((a, i) =>
  PROVIDERS.slice(i + 1).map((b) => ({ slug: `${a.slug}-vs-${b.slug}`, a, b })),
);

/** Tier used for the headline answer: mid tier if both have one, else the first shared tier. */
export function headlineTier(a: Provider, b: Provider): Tier {
  return (['mid', 'budget', 'frontier'] as Tier[]).find((t) => tierModel(a, t) && tierModel(b, t))!;
}

/** "Anthropic Claude Sonnet 5.5", but "DeepSeek V4 Pro" rather than "DeepSeek DeepSeek V4 Pro". */
export function label(m: ModelPricing): string {
  return m.name.startsWith(m.provider) ? m.name : m.provider + ' ' + m.name;
}

/** One clause per shared tier, e.g. "mid tier: DeepSeek cheaper on 3 of 4 workloads". */
export function tierSummary(rows: TierRow[], a: Provider, b: Provider): string {
  return TIERS.map((tier) => {
    const rs = rows.filter((r) => r.tier === tier);
    if (rs.length === 0) return '';
    const aW = rs.filter((r) => r.cheaper === 'a').length;
    const bW = rs.filter((r) => r.cheaper === 'b').length;
    const name = TIER_LABEL[tier].toLowerCase();
    if (aW === 0 && bW === 0) return name + ': same cost on all ' + rs.length + ' workloads';
    if (aW === bW) return name + ': split ' + aW + '–' + bW;
    const [winner, n] = aW > bW ? [a, aW] : [b, bW];
    return name + ': ' + winner + ' cheaper on ' + n + ' of ' + rs.length + ' workloads';
  }).filter(Boolean).join('; ');
}
