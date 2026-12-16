import type { ModelPricing } from '../data/models';
import { monthlyCost, type CostBreakdown } from './cost';

// Use-case cost model: translate natural units (pages, articles, queries)
// into token workloads and price them with the same function as every other
// tool on the site (src/lib/cost.ts).

export interface UseCaseProfile {
  id: string;
  /** Natural unit this use case is priced in */
  unit: 'page' | 'article' | 'query';
  name: string;
  /** Tokens per unit — documented on the page and editable in the calculator */
  inputTokensPerUnit: number;
  outputTokensPerUnit: number;
  /** Share of input tokens served from prompt cache (templates, system prompt, static chunks) */
  cacheHitRate: number;
  /** Whether this workload is typically async and batch-eligible */
  useBatch: boolean;
  /** Default monthly volume used for the static tables */
  defaultVolume: number;
}

export const USE_CASES: UseCaseProfile[] = [
  {
    id: 'ocr',
    unit: 'page',
    name: 'Document extraction (OCR)',
    // One scanned page ≈ 1,100 image tokens + 150 tokens of instructions;
    // output ≈ 650 tokens of structured text. Providers bill page images at
    // (roughly) standard input-token rates — see methodology for caveats.
    inputTokensPerUnit: 1250,
    outputTokensPerUnit: 650,
    cacheHitRate: 0.1,
    useBatch: true,
    defaultVolume: 50_000,
  },
  {
    id: 'summarization',
    unit: 'article',
    name: 'Summarization',
    // ~2,200-word article ≈ 3,000 tokens + 200 tokens of instructions;
    // a 200-word summary ≈ 300 output tokens.
    inputTokensPerUnit: 3200,
    outputTokensPerUnit: 300,
    cacheHitRate: 0.05,
    useBatch: true,
    defaultVolume: 100_000,
  },
  {
    id: 'rag',
    unit: 'query',
    name: 'RAG generation',
    // System prompt 400 + retrieved chunks 2,800 + user question 300 tokens in;
    // 400 tokens of grounded answer out. System prompt and hot chunks cache well.
    inputTokensPerUnit: 3500,
    outputTokensPerUnit: 400,
    cacheHitRate: 0.6,
    useBatch: false,
    defaultVolume: 100_000,
  },
];

export interface UseCaseInputs {
  inputTokensPerUnit: number;
  outputTokensPerUnit: number;
  cacheHitRate: number;
  useBatch: boolean;
  monthlyVolume: number;
}

export function inputsFromProfile(p: UseCaseProfile): UseCaseInputs {
  return {
    inputTokensPerUnit: p.inputTokensPerUnit,
    outputTokensPerUnit: p.outputTokensPerUnit,
    cacheHitRate: p.cacheHitRate,
    useBatch: p.useBatch,
    monthlyVolume: p.defaultVolume,
  };
}

export interface UseCaseRow {
  model: ModelPricing;
  /** USD per 1,000 units (pages / articles / queries) */
  per1K: number;
  /** USD per month at the given volume */
  monthly: number;
  detail: CostBreakdown;
}

export function per1KUnits(m: ModelPricing, u: UseCaseInputs): CostBreakdown {
  return monthlyCost(m, {
    requestsPerMonth: 1000,
    callsPerRequest: 1,
    inputTokensPerCall: u.inputTokensPerUnit,
    outputTokensPerCall: u.outputTokensPerUnit,
    cacheHitRate: u.cacheHitRate,
    useBatch: u.useBatch,
  });
}

/** Every model priced for the use case, cheapest first. */
export function useCaseTable(models: ModelPricing[], u: UseCaseInputs): UseCaseRow[] {
  return models
    .map((model) => {
      const detail = per1KUnits(model, u);
      return { model, per1K: detail.total, monthly: (detail.total * u.monthlyVolume) / 1000, detail };
    })
    .sort((a, b) => a.per1K - b.per1K);
}
