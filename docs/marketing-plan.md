# 营销执行计划（2026-07-07 启动）

战略框架（已定，见记忆与 README）：GEO 引用为主渠道，Reddit/YouTube 寄生分发，Bing/IndexNow 为
检索源基建。本文件把框架展开为 8 周执行日程 + 量化指标 + 决策门。

核心时钟：**Perplexity 对 30 天内新内容引用率 82%，30 天后掉到 37%**。
上线日 2026-07-07 → 新鲜度窗口到 **2026-08-06**。前四周是权重最高的营销期，
且每周核价 bump PRICES_VERIFIED_ON 可以持续续期"新鲜"信号——这是我们最便宜的营销动作。

---

## 阶段一（第 1-2 周，07-07 → 07-20）：种子期——让引擎和社区"发现"你

目标：Bing 完成收录；Reddit 账号完成预热；第一条视频上线。

### 每周一固定动作（15 分钟，雷打不动）
1. 核价 runbook（README）：核对四家官方价 → bump `PRICES_VERIFIED_ON` → build → deploy → indexnow
2. 抽查 fan-out 查询（docs/fanout-queries.md）：ChatGPT + Perplexity 各测 4 条"高"判定查询，
   结果记入文件末尾表格（哪怕全是"未引用"也要记，趋势比单点重要）
3. 看 CF WA Referer tab + Bing WMT：记录非 direct 来源是否出现

### Reddit 预热（每天 10-15 分钟，账号安全期）
- 本两周**一个链接都不发**。在 r/LLMDevs、r/AI_Agents、r/LocalLLaMA、r/SaaS 用真实经验回答
  成本/选型类问题（搜关键词 cost / pricing / cheaper / worth it / bill）
- 量化目标：两周累计 ≥20 条回答，账号 karma ≥100
- 回答时可以给数字和公式（这本身就在建立"这人懂 LLM 成本"的人设），只是不留链接

### Bing / Google 后台确认
- Bing WMT：确认 sitemap 已被读取、6 个 URL 状态为已收录/已发现；未收录的手动 URL 提交
- GSC：同样检查；Google 收录慢属正常，不追
- 每周截图存档一次收录数（后续对比用）

### YouTube 第一条（本阶段末发布）
- 从 docs/distribution.md 的**视频 4（每客户成本）**开始：它同时给 waitlist 引流，单条视频双重收益
- 规格照脚本：2-3 分钟，OBS 屏录+旁白，描述区首行放工具直链
- 不追求制作质量，追求"存在"：YouTube 视频会被 AI 引擎索引，是独立的 GEO 面

---

## 阶段二（第 3-4 周，07-21 → 08-03）：渗透期——开始带链接输出

前提：账号 karma ≥100 且有两周正常参与史。

### Reddit 开始 1:10 输出
- 每周 2-3 条带链接回复，严格用 distribution.md 的场景模板（先给完整答案和数字，链接只是补充）
- 优先场景：有人问"X 到 Y 迁移省多少"（场景A）、"agent 生产成本"（场景B）——这两类问题
  在 r/LLMDevs 几乎每天出现
- 每条带链接回复记入 distribution.md 分发记录表，48 小时后回看：被删/被赞/有无回复
- **红线**：任何一条被 mod 删除 → 该版块回退纯参与模式两周

### YouTube 第二、三条
- 视频 2（agent 成本）→ 视频 1（迁移计算器），一周一条
- 每条视频发布当天，把链接作为"来源"用于一次 Reddit 回复（视频链接比落地页链接更不像营销）

### Hacker News 试探（可选，高风险高回报）
- 用 Show HN 格式发工具④或全站："Show HN: Free calculators for LLM API cost planning
  (migration, agents, per-customer unit economics)"
- 规则：只发一次，标题不吹嘘，正文写清方法论和数据来源；发了就守在评论区答疑 3 小时
- HN 命中一次 = 数千开发者访问 + 大量高质量反链（对 GEO 权重帮助极大）；沉了也无损失

---

## 阶段三（第 5-8 周，08-04 → 08-31）：评估期——数据驱动的第一次战略校准

### 持续动作
- 每周一核价 + 抽查 + 分发记录（已成惯性）
- Reddit 维持 1:10 节奏；YouTube 发完视频 3（用例选型），之后按月更新
- **08-31 注意**：Claude Sonnet 5 introductory 价到期改 $3/$15（models.ts notes 有标），
  这本身是一个内容事件——"Sonnet 5 涨价 50%，你的月账单变化多少"是天然的 Reddit 帖/视频题材

### 第 8 周末（08-31）对照决策门

| 指标 | 及格线 | 数据来源 |
|---|---|---|
| fan-out 抽查命中（llmcosts.dev 被引用） | ≥1 条查询稳定命中 | fanout-queries.md 记录表 |
| AI/搜索引荐访问 | Referer 出现 bing/chatgpt/perplexity 任一，周 ≥10 次 | CF WA Referer |
| Reddit 引荐 | reddit.com referer 周 ≥20 次 | CF WA Referer |
| waitlist 邮件 | 累计 ≥5 封（含技术栈描述的算 2 倍） | Gmail |
| Bing 收录 | 6/6 页面收录 | Bing WMT |

**决策规则：**
- ≥4 项达标 → 战略验证成功：微 SaaS（per-customer 成本面板）立项，同时把工具页扩到
  fanout 组内"中"判定查询（新页面边际成本低）
- 2-3 项达标 → 方向对但力度不够：加大分发（视频频率、新增 subreddit、试 X/Twitter 的
  build-in-public 路线），推迟微 SaaS 一个月
- ≤1 项达标 → 战略假设有问题：回到 fan-out 实测重新验证空位（可能被竞品填了，
  或查询量本身不足），考虑第二候选领域（SaaS 指标/财务工具）

---

## 固定周历（一页速查）

| 周几 | 动作 | 时长 |
|---|---|---|
| 周一 | 核价 → deploy → indexnow → fan-out 抽查 4 条 → 看 Referer/WMT，各处记录 | 30 分钟 |
| 周二-周五 | Reddit 参与 1-2 条回答（按阶段决定是否带链接） | 每天 10 分钟 |
| 周末（可选） | 录/剪一条视频（阶段一二期间） | 1-2 小时 |

## 不做清单（同样重要）

- 不买广告、不做冷邮件——与 GEO 低成本获客定位冲突，且现阶段无转化承接
- 不在 30 天窗口内改 URL 结构/删页面——破坏已积累的收录信号
- 不做 X/Twitter 日更、不开 newsletter——单人精力有限，先把 Reddit+YouTube 两个渠道做穿
- 不回应竞品（attrb.io/spectrumailab/benchlm）——现阶段互不构成威胁，盯自己的指标
