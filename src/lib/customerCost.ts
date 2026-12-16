import type { ModelPricing } from '../data/models';
import { monthlyCost } from './cost';

// Per-customer cost attribution model: the unit economics of an AI-powered
// SaaS feature. Built on the same token cost function as every other tool
// (src/lib/cost.ts). The distribution insight: usage is never uniform — a
// small share of power users drives most of the LLM bill, so the *average*
// customer cost understates what your top accounts actually cost you.

export interface CustomerWorkload {
  /** Active customers on the AI feature */
  customers: number;
  /** AI requests per average customer per month */
  requestsPerCustomer: number;
  /** LLM calls per request (agent chains multiply this) */
  callsPerRequest: number;
  inputTokensPerCall: number;
  outputTokensPerCall: number;
  /** Share of input tokens served from prompt cache, 0..1 */
  cacheHitRate: number;
  /** Share of customers that are power users, 0..1 (typical: 0.1) */
  powerUserShare: number;
  /** How many times the average usage a power user consumes (typical: 5-10x) */
  powerUserMultiplier: number;
  /** Monthly subscription price per customer, USD (0 = skip margin math) */
  pricePerCustomer: number;
}

export interface CustomerCostBreakdown {
  /** LLM cost of one average request (all chain calls included) */
  costPerRequest: number;
  /** Monthly LLM cost of the average customer */
  avgCustomerCost: number;
  /** Monthly LLM cost of a power user */
  powerUserCost: number;
  /** Monthly LLM cost of a regular (non-power) user */
  regularUserCost: number;
  /** Share of total LLM spend consumed by power users, 0..1 */
  powerUserSpendShare: number;
  monthlyTotalCost: number;
  /** LLM cost as a share of subscription price, 0..1 (NaN if price = 0) */
  avgCostToPriceRatio: number;
  powerUserCostToPriceRatio: number;
  /** Requests per month at which LLM cost equals the subscription price */
  breakEvenRequests: number;
  /** True if a power user's LLM cost exceeds what they pay */
  powerUserUnderwater: boolean;
}

export function customerCost(m: ModelPricing, w: CustomerWorkload): CustomerCostBreakdown {
  // Real-time SaaS traffic: batch API does not apply here.
  const costPerRequest = monthlyCost(m, {
    requestsPerMonth: 1,
    callsPerRequest: w.callsPerRequest,
    inputTokensPerCall: w.inputTokensPerCall,
    outputTokensPerCall: w.outputTokensPerCall,
    cacheHitRate: w.cacheHitRate,
    useBatch: false,
  }).total;

  const avgCustomerCost = costPerRequest * w.requestsPerCustomer;

  // Split average usage into power users (share s at k× regular usage) and
  // regular users so that the blended mean stays requestsPerCustomer:
  //   s·k·r + (1−s)·r = avg  →  r = avg / (1 + s(k−1))
  const s = Math.min(Math.max(w.powerUserShare, 0), 1);
  const k = Math.max(w.powerUserMultiplier, 1);
  const regularRequests = w.requestsPerCustomer / (1 + s * (k - 1));
  const regularUserCost = costPerRequest * regularRequests;
  const powerUserCost = regularUserCost * k;

  const monthlyTotalCost = avgCustomerCost * w.customers;
  const powerUserSpendShare = avgCustomerCost > 0 ? (s * powerUserCost) / avgCustomerCost : 0;

  const price = w.pricePerCustomer;
  const breakEvenRequests = costPerRequest > 0 && price > 0 ? price / costPerRequest : Infinity;

  return {
    costPerRequest,
    avgCustomerCost,
    powerUserCost,
    regularUserCost,
    powerUserSpendShare,
    monthlyTotalCost,
    avgCostToPriceRatio: price > 0 ? avgCustomerCost / price : NaN,
    powerUserCostToPriceRatio: price > 0 ? powerUserCost / price : NaN,
    breakEvenRequests,
    powerUserUnderwater: price > 0 && powerUserCost > price,
  };
}

export interface CustomerRow {
  model: ModelPricing;
  cost: CustomerCostBreakdown;
}

/** Every model under the same per-customer workload, cheapest average first. */
export function customerTable(models: ModelPricing[], w: CustomerWorkload): CustomerRow[] {
  return models
    .map((model) => ({ model, cost: customerCost(model, w) }))
    .sort((a, b) => a.cost.avgCustomerCost - b.cost.avgCustomerCost);
}
