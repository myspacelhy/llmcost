import type { ModelPricing } from '../data/models';

// Single source of truth for the cost model: the static worked examples on the
// tool page are computed at build time with the exact same function the
// client-side calculator ships to the browser.

export interface Workload {
  /** End-user requests per month */
  requestsPerMonth: number;
  /** LLM calls per request — agent chains multiply this (typical agents: 3-10) */
  callsPerRequest: number;
  /** Average input tokens per LLM call */
  inputTokensPerCall: number;
  /** Average output tokens per LLM call */
  outputTokensPerCall: number;
  /** Share of input tokens served from prompt cache, 0..1 */
  cacheHitRate: number;
  /** Route traffic through the provider's batch API where available */
  useBatch: boolean;
}

export interface CostBreakdown {
  inputCost: number;
  outputCost: number;
  total: number;
  /** Effective blended input price per 1M tokens after cache + batch */
  effectiveInputPer1M: number;
  /** Effective output price per 1M tokens after batch */
  effectiveOutputPer1M: number;
  batchApplied: boolean;
}

export function monthlyCost(m: ModelPricing, w: Workload): CostBreakdown {
  const calls = w.requestsPerMonth * w.callsPerRequest;
  const inputM = (calls * w.inputTokensPerCall) / 1_000_000;
  const outputM = (calls * w.outputTokensPerCall) / 1_000_000;

  const blendedInput = (1 - w.cacheHitRate) * m.input + w.cacheHitRate * m.cachedInput;
  const batchApplied = w.useBatch && m.batchDiscount > 0;
  // Providers that stack batch on cache reads (Anthropic, OpenAI, Google) apply
  // the batch discount to the already-cache-discounted rate.
  const batchFactor = batchApplied ? 1 - m.batchDiscount : 1;

  const effectiveInputPer1M = blendedInput * batchFactor;
  const effectiveOutputPer1M = m.output * batchFactor;

  const inputCost = inputM * effectiveInputPer1M;
  const outputCost = outputM * effectiveOutputPer1M;

  return {
    inputCost,
    outputCost,
    total: inputCost + outputCost,
    effectiveInputPer1M,
    effectiveOutputPer1M,
    batchApplied,
  };
}

export interface SavingsRow {
  model: ModelPricing;
  cost: CostBreakdown;
  savingsUsd: number;
  savingsPct: number;
}

/** Compare a baseline model against every other model for the same workload. */
export function savingsTable(baseline: ModelPricing, models: ModelPricing[], w: Workload): SavingsRow[] {
  const base = monthlyCost(baseline, w).total;
  return models
    .filter((m) => m.id !== baseline.id)
    .map((model) => {
      const cost = monthlyCost(model, w);
      return {
        model,
        cost,
        savingsUsd: base - cost.total,
        savingsPct: base > 0 ? ((base - cost.total) / base) * 100 : 0,
      };
    })
    .sort((a, b) => a.cost.total - b.cost.total);
}

export function fmtUsd(n: number): string {
  if (n >= 1000) return '$' + Math.round(n).toLocaleString('en-US');
  if (n >= 100) return '$' + n.toFixed(0);
  if (n >= 1) return '$' + n.toFixed(2);
  return '$' + n.toFixed(3);
}

export function fmtPct(n: number): string {
  return (n >= 0 ? '' : '−') + Math.abs(n).toFixed(n >= 99 || Math.abs(n) < 10 ? 1 : 0) + '%';
}
