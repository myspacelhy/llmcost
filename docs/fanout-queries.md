# GEO Fan-out 查询清单（16 条，2026-07-05 实测）

用途：定期（建议每周核价时顺带）在 ChatGPT / Perplexity / Copilot 手动抽查这些查询，
记录 llmcosts.dev 是否被引用。这是"被引用但无点击"层面唯一的直接观测手段。

来源：2026-07-05 会话 4 个调研 subagent 的占位实测（每查询看前 5-8 位结果的竞争形态）。
判定含义：高 = 无专门交互式工具占位，空位；中 = 有零星占位或竞争中等；低 = 红海，避开。

## 组 1：Agent 成本（→ 工具② /tools/ai-agent-cost-calculator/）

| # | 查询 | 空位判定 |
|---|------|---------|
| 1 | how much does it cost to run an AI agent in production | 高 |
| 2 | AI customer support agent monthly cost calculator | 中 |
| 3 | cost per task autonomous AI agent estimate | 高 |
| 4 | AI agent token usage cost estimator | 低（通用 token 计算器红海） |

## 组 2：迁移/对比（→ 工具① /tools/llm-migration-savings-calculator/）

| # | 查询 | 空位判定 |
|---|------|---------|
| 5 | GPT vs Claude API cost comparison production workload 2026 | 高 |
| 6 | switching from OpenAI to DeepSeek cost savings calculator | 高 |
| 7 | cheapest LLM API for high volume batch processing 2026 | 中 |
| 8 | LLM cost per 1000 requests comparison | 低（价格表红海） |

## 组 3：按用例选型（→ 工具③ /tools/llm-cost-by-use-case/）

| # | 查询 | 空位判定 |
|---|------|---------|
| 9 | best LLM for document extraction OCR price performance | 高 |
| 10 | cheapest model for RAG embeddings and generation | 中 |
| 11 | best value LLM for code review automation | 低（coding 红海，已刻意避开） |
| 12 | LLM for summarization cost quality comparison | 高 |

## 组 4：成本归因（→ 未来微 SaaS 方向，暂无对应工具页）

| # | 查询 | 空位判定 |
|---|------|---------|
| 13 | track OpenAI API costs per customer | 高 |
| 14 | LLM cost attribution per feature SaaS | 高 |
| 15 | monitor AI spend across providers tool | 低（企业 FinOps 红海） |
| 16 | OpenAI usage dashboard per user breakdown | 中 |

## 抽查记录

| 日期 | 引擎 | 查询# | 是否引用 llmcosts.dev | 备注 |
|------|------|-------|----------------------|------|
| 2026-07-06 | ChatGPT | 6 | 否（当时未上线） | ChatGPT 亲口说"迁移计算器不存在"并手动扮演计算器 |
| 2026-07-06 | Perplexity | 6 | 否（当时未上线） | 说"有工具"但说不出名字，拿通用计算器充数 |

> 抽查技巧：优先测组内"高"判定的查询；Perplexity 对 30 天内新内容引用率 82%，
> 上线后 1-2 周是首个观测窗口。命中后把日期和截图记在这里。
