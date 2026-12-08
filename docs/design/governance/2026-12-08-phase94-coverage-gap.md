# 第九十四阶段 94.4.1 覆盖率基线复算与模块选择（2026-12-08）

> 对应 94.4.1：在 94.1–94.3 收口后重跑干净全量 coverage，按未覆盖分支 / 函数选 6-10 个模块并写断言计划。正式目标见 [项目计划](../../plan/roadmap.md) 94.4 与 [待办](../../plan/todo.md)。

## 1. 基线复算

干净全量 `pnpm test:coverage`（707 文件通过 / 1 跳过，6,744 例通过 / 1 跳过，EXIT 0）：

| 指标 | 93.4 基线 | 本次复算 | 阶段目标 | 差距 |
| :--- | :--- | :--- | :--- | :--- |
| statements | 90.71%（37,080 / 40,874） | **90.78%**（37,117 / 40,885） | ≥90.71% | 已满足 |
| branches | 80.77%（22,730 / 28,139） | **80.81%**（22,754 / 28,154） | ≥81.0%（主目标） | **+50 ~ +65 分支** |
| functions | 88.31%（8,330 / 9,432） | **88.36%**（8,337 / 9,435） | ≥88.6%（备选） | +23 函数 |
| lines | 90.84%（35,726 / 39,326） | **90.91%**（35,759 / 39,333） | — | — |

- 较 93.4 的小幅提升主要来自 94.2–94.3 新增的断言脚本单测与边界用例，同时包含少量源码增量（分母 +11 statements / +15 branches / +3 functions / +7 lines），未做逐提交归因。
- 目标口径：branches ≥81.0% 最少需再覆盖 **51 个分支**（`ceil(0.81 × 28,154) − 22,754`，按分母不变计；留余量按 **+65** 规划，约 27%）；functions 备选需 +23 函数，候选模块未覆盖函数合计仅约 10，**本阶段走 branches 口径**。
- 证据：`coverage/coverage-final.json`（gitignored）、`artifacts/coverage-run-2026-12-08.log`。

## 2. 模块选择（失败 / 边界优先）

按「未覆盖分支集中 + 真实失败 / 边界路径」选 7 个模块，覆盖服务端与客户端可测逻辑，不含 `.vue` 大组件（留给独立 UI 批次）与脚本（治理脚本另有专项）：

| 模块 | 当前 branches | 未覆盖分支 | 断言计划（失败 / 边界优先） | 风险 |
| :--- | :--- | ---: | :--- | :--- |
| `server/utils/ai/index.ts` | 86 / 129（66.7%） | 43 | provider 解析优先级、缺配置回退、无可用 provider 抛错、fallback 链失败、能力探测（chat / image / asr / tts）缺失分支 | AI 调用在缺 Key / 配错 provider 时静默失败或回落错误模型 |
| `composables/use-tts-volcengine-direct.ts` | 128 / 187（68.4%） | 59 | 直连模式开关、鉴权失败、流式分片、超时与中止、部分成功、错误码映射 | TTS 直连前端在弱网 / 401 / 超时下卡死或丢音频 |
| `composables/use-asr-direct.ts` | 150 / 195（76.9%） | 45 | 录音权限拒绝、空音频、直连失败回落服务端、取消、元数据缺失 | 语音输入在无权限 / 空录音下无反馈 |
| `server/services/ai/usage-alerts.ts` | 65 / 104（62.5%） | 39 | 阈值边界（等于 / 超过）、窗口为空、聚合异常、通知去重、未启用 provider | 配额告警漏发或重复轰炸 |
| `server/services/friend-link-feed.ts` | 59 / 89（66.3%） | 30 | 缓存命中 / 形状漂移回源、RSS 解析异常、单源超时、空链接、去重 | 友链聚合静默空或脏数据入库 |
| `server/services/post-distribution.ts` | 262 / 307（85.3%） | 45 | 渠道缺失、素材不完整、失败原因映射、重试前置条件、部分渠道失败 | 分发状态与失败原因错报 |
| `server/services/ai/tts.ts` | 207 / 246（84.1%） | 39 | 任务状态机非法迁移、超时、provider 失败回滚、配额扣减失败、并发重复提交 | 任务卡在中间态或重复扣配额 |

- 合计未覆盖分支约 **300**，足以覆盖 +65 的规划量；按模块分批提交，单批 1-3 个模块。
- 不选 `components/**/*.vue`：其未覆盖分支多为模板条件渲染，需配合视觉回归，单独立项更合适；93.4 已做过一批。
- `server/services/ai/usage-alerts.ts` 已在 92.3 补测（42 → 39），本轮继续其剩余 39 条；92.3 的 tts 项是 `tts-metadata`（不同文件），`server/services/ai/tts.ts` 本轮首次进入补测清单，非重复铺量。
- 不选 `scripts/**`：治理脚本已有 weekly 与断言单测，铺量收益低。

## 3. 94.4.2 补测结果

按上表模块分批补测（失败 / 边界优先），未改动生产代码：

| 模块 | 补测前 branches | 补测后 branches | 新增断言要点 |
| :--- | :--- | :--- | :--- |
| `server/utils/ai/index.ts` | 86 / 129（66.7%） | **109 / 129（84.5%）** | 手动配置对象、类别设置继承主配置、ASR/TTS 未匹配 provider 回落、图像 / 文本未知 provider 回落、fallback 独立凭据与主 fallback 凭据继承、doubao / deepseek 映射 |
| `server/services/friend-link-feed.ts` | 59 / 89（66.3%） | **84 / 89（94.4%）** | 缺字段条目默认值、非法日期、Atom link 的 string / 数组 / 对象 / 无 href 变体、RSS 无 channel / 无 item、fetch 抛错与非 Error 拒绝 |
| `server/services/ai/usage-alerts.ts` | 65 / 104（62.5%） | **78 / 104（75.0%）** | 告警总开关关闭、无任务、失败窗口关闭、类别过滤、失败翻倍升 critical、maxAlerts 截断、最低阈值 info、成本告警 |
| `server/services/ai/quota-governance.ts` | 118 / 129（91.5%） | **120 / 129（93.0%）** | 数据库未初始化时跳过角色查询、用户缺失回落 null 角色 |
| `utils/shared/commercial.ts` | 11 / 15（73.3%） | 11 / 15（73.3%） | 非数组 / 空数组入参（既有分支已被覆盖，补测用于锁定行为） |

- 改动测试：`server/services/friend-link-feed.test.ts`、`server/utils/ai/index.test.ts`、`server/services/ai/usage-alerts.test.ts`、`server/services/ai/quota-governance.test.ts`、`utils/shared/commercial.test.ts`。
- 干净全量复算（707 文件 / 6,777 例通过，+1 跳过，EXIT 0）：

| 指标 | 94.4.1 基线 | 94.4.2 补测后 | 目标 | 结论 |
| :--- | :--- | :--- | :--- | :--- |
| statements | 90.78% | **90.83%**（37,139 / 40,885） | ≥90.71% | 达成 |
| branches | 80.81%（22,754 / 28,154） | **81.03%**（22,816 / 28,154） | ≥81.0%（主） | **达成（+62 分支；5 个模块增量合计 +63，差额为其他文件 ±1 波动）** |
| functions | 88.36% | 88.36%（8,337 / 9,435） | ≥88.6%（备选） | 未采用（本阶段走 branches） |
| lines | 90.91% | **90.96%**（35,781 / 39,333） | — | — |

- 未新增 `.skip` / `c8 ignore`，未放宽阈值；生产代码零改动。
- 未覆盖边界：`server/services/post-distribution.ts`（45 条）与 `.vue` 组件分支未在本批展开；`server/utils/ai/index.ts` 的演示模式分支本批未写用例（并非不可注入，后续可 2 行补齐）与 `textCategoryKeys` 防御性死分支保留。
- 计划内未执行模块（branches 已达标，留待后续）：`composables/use-tts-volcengine-direct.ts`（59）、`composables/use-asr-direct.ts`（45）、`server/services/ai/tts.ts`（39）。

## 4. 断言口径

- 新增用例必须覆盖真实失败 / 边界路径（抛错、超时、空数据、非法状态迁移），不为指标伪造分支。
- 不新增 `.skip` / `c8 ignore`；覆盖率阈值不放宽。
- 每批提交后跑定向 `vitest run <相关测试>`；收口时跑干净全量 `pnpm test:coverage` 复算，写回本文件。

## 5. 回滚边界

仅回退测试文件，不影响生产代码；若某模块因实现缺陷无法覆盖（例如错误分支不可达），登记为未覆盖边界并说明原因，不通过修改阈值绕过。
