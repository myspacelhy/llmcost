# 站外分发素材包（YouTube + Reddit）

战略依据：GEO 打法中站外信号占引用权重的重要部分；执行原则 **1:10**——每 1 次带链接的推广，
配 10 次不带链接的真实参与。发布动作由用户执行，本文件是可直接取用的素材。

素材语言为英文（发布用），操作说明为中文。

---

## Part 1 — YouTube 演示脚本（4 条，每条 2-3 分钟）

通用规格：
- 形式：屏幕录制 + 旁白（无需露脸），OBS 免费录制即可
- 结构：钩子（15 秒）→ 演示（90 秒）→ 一个反直觉结论（30 秒）→ CTA（10 秒）
- 每条描述区第一行放工具直链；标题带数字和年份（YouTube 搜索 = 第二个 GEO 面）
- 视频内口播域名一次："llmcosts dot dev"

### 视频 1：迁移计算器

- **标题**:How Much Do You Save Switching from GPT-5.5 to DeepSeek? (Real 2026 Numbers)
- **钩子**："Everyone says DeepSeek is 30x cheaper. For YOUR workload, that number is probably wrong — here's how to get the real one in 60 seconds."
- **演示**：输入支持机器人场景（100K conversations、60% cache）→ 展示排名表 → 拖动 cache 滑块看排名变化
- **反直觉结论**："The batch API discount can make a nominally pricier model cheaper than DeepSeek — cache and batch matter more than list price."
- **CTA**："Calculator is free, no signup, prices re-verified weekly — llmcosts dot dev."

### 视频 2：Agent 成本计算器

- **标题**:What an AI Agent Really Costs per Task in Production (Chain Depth × Retries)
- **钩子**："Your agent demo costs $0.02 per run. In production it'll cost 5x that. Here's the math nobody shows you."
- **演示**：5 步链、90% 成功率、2 次尝试 → cost per successful task vs naive 估算 → 把成功率拉到 60% 看成本爆炸
- **反直觉结论**："Below ~70% first-attempt success, prompt engineering beats switching to a cheaper model — and human fallback minutes are usually your biggest line item, not tokens."
- **CTA**：同上

### 视频 3：按用例选型器

- **标题**:Cheapest LLM for OCR, Summarization & RAG — Priced per 1,000 Pages (2026)
- **钩子**："Same OCR job: $0.34 on one model, $22 on another. 65x spread. Which tier do you actually need?"
- **演示**：三个用例切换 → 每千页/千篇/月成本排名 → 展示 batch 让 GPT-5.4 nano 反超 DeepSeek 的翻转
- **反直觉结论**："For RAG, don't buy a frontier model — spend the difference on better retrieval. The generator mostly rephrases what you feed it."
- **CTA**：同上

### 视频 4：每客户成本计算器

- **标题**:Is Your $29/mo AI Feature Losing Money on Power Users? (Unit Economics Calculator)
- **钩子**："Your average customer costs you $2 in LLM spend. Your top 10% cost $10 each. One of these numbers decides whether you're profitable."
- **演示**：1,000 客户、$29 定价 → 平均 vs power user 成本 → 盈亏平衡请求数表 → ⚠ underwater 标记
- **反直觉结论**："Price for the tail, not the average — the top decile eats most of your LLM bill on a flat subscription."
- **CTA**：同上 + "building a per-customer cost dashboard, link in description"（waitlist 引流）

---

## Part 2 — Reddit 渗透 Playbook

### 目标版块（按优先级）

| Subreddit | 对口工具 | 参与角度 |
|---|---|---|
| r/LLMDevs | 全部 | 成本/选型问题日经，最对口 |
| r/AI_Agents | 工具②④ | agent 成本、unit economics 讨论多 |
| r/LocalLLaMA | 工具①③ | API vs 自托管成本对比帖常见 |
| r/SaaS | 工具④ | AI 功能定价/毛利讨论 |
| r/OpenAI、r/ClaudeAI | 工具① | 涨价/迁移抱怨帖是天然场景 |

### 执行规则（务必遵守，账号安全 > 引流速度）

1. **1:10 法则**：每发 1 次带 llmcosts.dev 链接的回复，先做 10 次无链接的真实回答
2. **前两周纯参与**：新账号/低 karma 账号直接发链接 = 秒删 + shadowban 风险
3. **只在别人先问的时候给链接**：搜版块内 "cost"、"pricing"、"cheaper"、"worth it" 关键词，回答问题时自然带出
4. **永远先给答案再给链接**：把计算结果直接写在回复里（含具体数字），链接只是"想用你自己的数字算：..."
5. 不发独立推广帖，除非已有 500+ 版块内 karma；那时用 "I built a free X" 格式并遵守版规

### 回复模板（按场景取用，数字自己跑一遍计算器替换）

**场景 A：有人问"从 OpenAI 迁移到 X 能省多少"**
> Depends heavily on your cache hit rate and input/output mix, not just list prices. For a support-bot-shaped workload (100K convs/mo, 60% cache) GPT-5.5 → DeepSeek V4 Flash is roughly $X → $Y/mo. But batch discounts can flip the ranking — I ran the numbers here if you want to plug in your own: [link]

**场景 B：有人问 agent 生产成本**
> The number that matters is cost per *successful* task, not per run: cost_per_attempt × expected_attempts ÷ success_rate. At 90% first-try success with one retry that's ~11% over the naive estimate; at 60% it's 1.7x. Ran your scenario through a calculator I use: [link + 具体数字]

**场景 C：有人问 OCR/摘要选型**
> For clean scans a budget model is fine (~$0.34/1K pages on DeepSeek V4 Flash); complex tables justify mid-tier. Full ranked table by $/1K pages here: [link]

**场景 D：r/SaaS 有人讨论 AI 功能定价**
> Rule of thumb that's served me: keep average LLM cost under 20% of subscription price, because your top 10% of users will run ~7x average usage. At $29/mo that's a ~$6 budget — mid-tier models fit, frontier doesn't. Break-even table by price tier: [link]

### 每周节奏（配合核价 runbook）

- 周一：核价 + 部署 + IndexNow（README runbook）
- 周中：每个目标版块回答 2-3 个问题（多数不带链接）
- 记录：命中链接的回复 URL 记到下方表格，观察 CF WA 的 Referer 里 reddit.com 出现

### 分发记录

| 日期 | 平台 | 内容/链接 | 结果 |
|------|------|-----------|------|
| | | | |
