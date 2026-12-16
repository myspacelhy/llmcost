import type { ModelPricing } from '../data/models';
import { monthlyCost } from './cost';

// Agent cost model, built on top of the same token cost function as the
// migration calculator (src/lib/cost.ts). One attempt = one full run of the
// agent chain; a failed attempt is retried from scratch up to maxAttempts.

export interface AgentWorkload {
  /** Tasks handed to the agent per month */
  tasksPerMonth: number;
  /** LLM calls per attempt: planning + tool calls + validation (typical: 3-15) */
  stepsPerTask: number;
  /** Average input tokens per step (accumulated context included) */
  inputTokensPerStep: number;
  /** Average output tokens per step */
  outputTokensPerStep: number;
  /** Share of input tokens served from prompt cache, 0..1 */
  cacheHitRate: number;
  /** Route through the provider's batch API where available */
  useBatch: boolean;
  /** Probability a single attempt completes the task, 0..1 */
  successRate: number;
  /** Total attempts before giving up (1 = no retries) */
  maxAttempts: number;
  /** Minutes of human time per task the agent fails after all attempts */
  humanMinutesPerEscalation: number;
  /** Fully-loaded hourly cost of that human, USD */
  humanHourlyRate: number;
}

export interface AgentCostBreakdown {
  /** LLM cost of one full chain run */
  costPerAttempt: number;
  /** Expected attempts per task given retry-until-success-or-maxAttempts */
  expectedAttempts: number;
  /** Share of tasks the agent resolves within maxAttempts */
  taskSuccessRate: number;
  /** Expected LLM spend per task, failed attempts included */
  llmCostPerTask: number;
  monthlyLlmCost: number;
  /** Tasks per month that exhaust all attempts and go to a human */
  escalatedTasksPerMonth: number;
  monthlyHumanCost: number;
  monthlyTotalCost: number;
  /** monthlyLlmCost / agent-resolved tasks. Infinity when successRate is 0. */
  costPerSuccessfulTask: number;
  /** (LLM + human fallback) / all tasks */
  fullyLoadedCostPerTask: number;
  /** How much costPerSuccessfulTask exceeds the naive single-attempt estimate, % */
  retryPremiumPct: number;
}

export function agentCost(m: ModelPricing, w: AgentWorkload): AgentCostBreakdown {
  const costPerAttempt = monthlyCost(m, {
    requestsPerMonth: 1,
    callsPerRequest: w.stepsPerTask,
    inputTokensPerCall: w.inputTokensPerStep,
    outputTokensPerCall: w.outputTokensPerStep,
    cacheHitRate: w.cacheHitRate,
    useBatch: w.useBatch,
  }).total;

  const p = Math.min(Math.max(w.successRate, 0), 1);
  const n = Math.max(1, Math.round(w.maxAttempts));
  // Attempt k happens iff the first k-1 attempts failed:
  // E[attempts] = sum_{k=1..n} (1-p)^(k-1) = (1 - (1-p)^n) / p
  const taskSuccessRate = 1 - Math.pow(1 - p, n);
  const expectedAttempts = p > 0 ? taskSuccessRate / p : n;

  const llmCostPerTask = expectedAttempts * costPerAttempt;
  const monthlyLlmCost = w.tasksPerMonth * llmCostPerTask;

  const resolvedTasks = w.tasksPerMonth * taskSuccessRate;
  const escalatedTasksPerMonth = w.tasksPerMonth - resolvedTasks;
  const monthlyHumanCost =
    escalatedTasksPerMonth * (w.humanMinutesPerEscalation / 60) * w.humanHourlyRate;

  const costPerSuccessfulTask = resolvedTasks > 0 ? monthlyLlmCost / resolvedTasks : Infinity;

  return {
    costPerAttempt,
    expectedAttempts,
    taskSuccessRate,
    llmCostPerTask,
    monthlyLlmCost,
    escalatedTasksPerMonth,
    monthlyHumanCost,
    monthlyTotalCost: monthlyLlmCost + monthlyHumanCost,
    costPerSuccessfulTask,
    fullyLoadedCostPerTask:
      w.tasksPerMonth > 0 ? (monthlyLlmCost + monthlyHumanCost) / w.tasksPerMonth : 0,
    retryPremiumPct:
      costPerAttempt > 0 && Number.isFinite(costPerSuccessfulTask)
        ? (costPerSuccessfulTask / costPerAttempt - 1) * 100
        : 0,
  };
}

export interface AgentRow {
  model: ModelPricing;
  cost: AgentCostBreakdown;
}

/** Every model under the same agent workload, cheapest cost-per-successful-task first. */
export function agentTable(models: ModelPricing[], w: AgentWorkload): AgentRow[] {
  return models
    .map((model) => ({ model, cost: agentCost(model, w) }))
    .sort((a, b) => a.cost.costPerSuccessfulTask - b.cost.costPerSuccessfulTask);
}
