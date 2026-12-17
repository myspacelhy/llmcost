# LLMCosts（llmcosts.dev）— LLM API 成本工具站

英文市场独立站，GEO（AI 搜索引用优化）为核心获客战略。已上线工具：①LLM API 迁移省钱计算器 ②AI Agent 运行成本 / cost-per-successful-task 计算器 ③按用例选型器（OCR $/千页、摘要 $/千篇、RAG 月成本）④每客户成本计算器（AI SaaS 单位经济学，微 SaaS 验证前哨，含 waitlist CTA）。

## 技术栈

- Astro 5，纯静态输出（`output: 'static'`）——AI 爬虫不执行 JS，所有答案必须存在于静态 HTML 中
- 交互计算器是渐进增强：静态页已自含完整价格表、三个 worked example 和 FAQ
- `@astrojs/sitemap` 自动生成 sitemap

## 目录

```
src/data/site.ts      站点常量（域名 llmcosts.dev，已定）
src/data/models.ts    定价数据层（每次核价后更新 PRICES_VERIFIED_ON）
src/lib/cost.ts       成本模型——构建期 worked examples 和客户端计算器共用同一函数
src/lib/agentCost.ts  Agent 成本模型（cost-per-successful-task），复用 cost.ts 的 token 计价
src/lib/useCaseCost.ts 用例成本模型（页/篇/查询 → token），复用 cost.ts 的 token 计价
src/lib/customerCost.ts 每客户成本模型（power-user 倾斜拆分），复用 cost.ts 的 token 计价
src/lib/compare.ts    服务商对比页逻辑（每档最新模型 × 4 个固定工作负载），复用 cost.ts
src/pages/compare/    服务商两两对比页（6 个，getStaticPaths 生成）+ /compare/ 汇总页
docs/fanout-queries.md 16 条 fan-out 查询清单 + 每周抽查记录表
docs/distribution.md   站外分发素材（YouTube 脚本 + Reddit playbook + 分发记录表）
src/pages/            首页 / 工具页 / 对比页 / methodology
public/robots.txt     显式放行所有 AI 爬虫（GPTBot/ClaudeBot/PerplexityBot/…）
public/llms.txt       面向 AI 助手的站点摘要
scripts/submit-indexnow.mjs  构建后向 IndexNow 推送（Bing 索引 = ChatGPT 检索源）
```

## 常用命令

```
npm install
npm run dev        # 本地开发
npm run build      # 构建到 dist/
npm run deploy     # 部署 dist/ 到 Cloudflare Worker（域名 llmcosts.dev）
npm run indexnow   # 部署后推送 URL（需 INDEXNOW_KEY 环境变量）
```

## 上线 checklist

1. ~~定域名~~ ✅ llmcosts.dev（Dynadot，2026-07 注册），代码内占位 URL 已全部替换
2. ~~生成 IndexNow key，放 `public/<key>.txt`~~ ✅ key 已生成并推送成功（status 202）
3. ~~Bing Webmaster Tools + Google Search Console 提交站点~~ ✅ 两个后台均已验证所有权（Cloudflare DNS）并提交 sitemap
4. 每周核价（见下方 runbook）——**这是上线后唯一的例行运营动作**

## 每周核价 runbook（每周一次，雷打不动）

价格新鲜度直接决定 AI 引用率：AI 引擎给新鲜内容高权重，报错价格会被判为不可信而失去引用资格。**即使价格没变也要执行并 bump 日期**——爬虫看的是 `PRICES_VERIFIED_ON` 这个 verified 日期是否新。

流程（约 15 分钟）：

1. **逐家核对官方定价页**（四个源见 `src/data/models.ts` 末尾的 `PRICING_SOURCES`）：
   - OpenAI / Anthropic / DeepSeek / Google 各打开一次
   - 对每个模型核对四个数：`input`、`output`、`cachedInput`（缓存读取价）、`batchDiscount`（有 batch API 则 0.5，无则 0）
   - 单位统一是「USD / 每百万 token」，注意官网有时按每千 token 标价，换算时 ×1000
2. **改价**：有变动就改对应字段；有新的生产级模型就按现有格式新增一条（预览/限量供应的模型不收录，等它有稳定公开定价）；模型下线就删除。
3. **处理带日期的特例**（`notes` 字段里标了到期日的，到点必须动手）：
   - Claude Sonnet 5 introductory 价 `$2/$10` → **2026-08-31 后**改为 `$3/$15`
   - DeepSeek `deepseek-chat / deepseek-reasoner` 别名 **2026-07-24 弃用**
   - 关注各家的 long-context 加价、缓存写入费、缓存存储费是否变化（这些在 `notes` 和 methodology 页有说明）
4. **更新日期**：把 `PRICES_VERIFIED_ON` 改成当天（`YYYY-MM-DD`）。**这一步不能省，哪怕价格一个没动。**
5. **构建 + 部署**：`npm run build`，然后 `npm run deploy`（推送到 Cloudflare Worker `holy-dawn-9e86`，即 llmcosts.dev；凭证在项目根 `.env`，勿提交勿删除）。
6. **推送 IndexNow**：部署生效后跑 `INDEXNOW_KEY=<key> npm run indexnow`，把更新信号即时送进 Bing 索引（= ChatGPT/Perplexity 的检索源）。key 见 `public/<key>.txt` 文件名。

> 数据改动只有一个地方：`src/data/models.ts`。构建期 worked examples 和客户端计算器都从这里取数，改一处全站生效。

## GEO 运营原则（来自 2026-07 调研，详见项目记忆）

- 每个工具页 = 一族 fan-out 查询；结论前置（answer-box），数据点可引用且带 verified 日期
- 站外配套：每个工具一条 YouTube 演示 + 相关 subreddit 深度参与（1:10 引流比）
- 主攻 Perplexity（引用源分散、30 天内新内容引用率 82%）与 Bing/IndexNow
- 避开：通用 token 计算器、coding 选型、每百万 token 价格表（已饱和）
