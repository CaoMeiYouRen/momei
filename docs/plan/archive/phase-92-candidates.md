# 第九十二阶段候选草案

> **状态**: 2026-12-04 用户选择「甲：A+B+C+D」并立项；本文保留候选评估、评分与组合决策记录，正式规划见 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)。立项提交前已按 [项目规划规范 §4.5 Step 7](../../standards/planning.md#step-7-下一阶段规划闸门) 复核 open PR、依赖与 CI 状态。

- 起草日期: 2026-12-04
- 上一阶段: 第九十一阶段已于 2026-12-04 审计归档（4 大条目 / 9 小条目全部闭环）
- 立项时执行面: `todo.md` 无进行中阶段；立项后为第九十二阶段进行中
- 阶段主题建议: 阅读性能、规则债与质量续航

## 一、前置盘点（2026-12-04）

| 项 | 当前事实 | 对下一阶段的影响 |
|:---|:---|:---|
| 远端 CI | master `eeecff69` 的 Test / CodeQL / Pages / Docker / TODO 全部 success（Test run `47144786258`） | 基线干净；本地 `ef508c39` 归档提交尚未推送，立项前需确认推送或按本地基线评估 |
| open PR / issue | 无 open PR；open issue 仅 #262（ESLint 规则债跟踪） | 依赖窗口无红灯；规则债可继续按批推进 |
| 覆盖率 | branches **80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%、lines 90.48% | 91.3 刚完成 +0.35pp 分支；下一批边际收益下降 |
| duplicate | **0.31%**（37 clones / 537 行，91.2 后 strict Pass） | ≤0.28% 仍受认证页骨架暂停与跨包契约约束，不作为首选 |
| i18n | **56 组 / 131 keys / 25 组跨模块**（91.4 后复算） | 剩余多为动态 key 拼接与语义差异，需先做映射重构 |
| ESLint 候选 | `explicit-function-return-type` 1465 / 278；`prefer-nullish-coalescing` 1419 / 257；`explicit-module-boundary-types` **546 / 208** | 边界最清晰的是 `explicit-module-boundary-types`，但需限定目录切片 |
| 包体 | `coreEntryJs` 287.17 / 310KB；`maxAsync` 94.49 / 100KB；`maxShared` 183.79 / 192KB；`keyCss` 10.91 / 14KB | 入口余量上升；异步面仅余 5.51KB，图表 POC 很可能越预算 |
| 回归窗口 | 8 条 / 已达 `maxEntries = 8` 上限（85–91 + 2026-12-02 发版前回归） | 阶段收口前须把最旧 2026-11-26 第八十五阶段窗口迁入归档 |

> 说明: 覆盖率为 91.3 收口 final6 口径；duplicate 与包体为 2026-12-04 复测；ESLint 计数沿用 2026-12-03 inventory，开工须重跑复算。

## 二、候选评估

### 候选 A：文章详情页按需 hydration 与阅读性能

- **范围**: 先落 `docs/design/governance/` hydration / chunk 归因评估，再对文章详情页 `TableOfContents` / `PostTocDrawer` / `CommentList` / `ReaderControls` / 相关推荐等非首屏组件评估 `Lazy` + `hydrate-on-visible`；保持正文 `ArticleContent`、SEO 元信息与结构化数据 SSR 不变。
- **验收**: 至少 2 个非关键组件延迟 hydration；`coreEntryJs` 不高于 287.17KB，`maxAsync` ≤100KB，`maxShared` ≤192KB；文章详情 LCP 相对基线不回归 >10%；`test:perf:budget:strict` / `test:perf:cwv:gate` / E2E / 视觉回归通过；评估文档落盘。
- **不做**: 不延迟正文与首屏元信息；不改 SEO / 结构化数据输出；不为通过预算删功能或放宽阈值。
- **风险**: 延迟 hydration 可能引入交互延迟、CLS 或水合不匹配；本机 CWV 受外链可达性影响，以 CI 为最终裁决。
- **容量**: 1 大条目 / 2 小条目 / 约 5-7 commits。
- **评分**: Value 4 / Alignment 4 / Difficulty 4 / Risk 3 → **Score 1.14**（`1.0 < Score <= 1.5` 受控纳入档，需用户明确纳入并保留 kill-switch；纳入理由：A 为 backlog #8 已明确的下一切片，能带来真实阅读体验收益）；双轴 重要 4 / 紧急 2 → 排期。

### 候选 B：静态规则债第十批 `explicit-module-boundary-types` 首批

- **范围**: 只做 `server/services`（115 命中）与 `composables`（108 命中）两目录，共约 223 命中，分 3 个切片；优先补导出函数 / 公共方法的显式返回与参数类型；规则在主配置维持 `[0]`，新增 `governance:check:explicit-module-boundary-types`（限定两目录）并接入 weekly；回写 issue #262。
- **验收**: 两目录单规则复算 0 命中 / 0 显式豁免；断言脚本负向 1 → exit 1、正向 0；`lint` / `typecheck` / 全量测试通过；无 `any` / `ts-ignore` 逃逸。
- **不做**: 不清零全仓 546 命中；不把 `.vue` / `packages/*` 纳入断言面；不改全局 `strict`。
- **风险**: 208 文件规模大，首批会触及大量导出签名；纯类型注解为主，运行期风险低但评审面积大。
- **容量**: 1 大条目 / 3 小条目 / 约 6-8 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 1 → **Score 1.75**；双轴 重要 3 / 紧急 2 → 延后（按治理节奏推进）。

### 候选 C：测试有效性：branches 80.31% → ≥80.6%

- **范围**: 以干净全量 coverage 复算 80.31%（22,453 / 27,956）；按未覆盖分支数选 4-6 个模块，优先失败 / 边界断言，不补纯视觉噪声与恒真断言；目标 branches ≥80.6%（约 +80 分支）或 functions ≥88.3%（二选一，开工时按实测确认）。
- **验收**: 目标覆盖率达成；statements 不低于 90.34%；干净全量 `pnpm test:coverage` EXIT 0；新增测试文件与前后对比落盘。
- **不做**: 不为凑数覆盖纯视觉噪声；不新增 `.skip` / `.c8 ignore`；不放宽覆盖率阈值。
- **风险**: 分支覆盖边际成本上升；需以失败 / 边界用例为主，避免低价值铺量。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.33**；双轴 重要 3 / 紧急 2 → 延后（质量线备选）。

### 候选 D：国际化重复组第二轮（动态 key 映射优先）

- **范围**: 对剩余 56 组 / 131 keys（25 组跨模块）做第二轮复核；优先把状态枚举的 `statuses.${status}` / `status_${status}` 动态拼接改为显式静态映射，再合并语义完全一致的字段；语义不同但保留的补 allowlist 理由；同步五语。
- **验收**: 重复组数下降 ≥8 或跨模块组下降 ≥6；`i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync` 通过；抽检公开页与后台状态页无 raw key。
- **不做**: 不为降数字强行合并语义不同字段；不扩 allowlist 掩盖新增重复；不改 locale 注册与路由策略。
- **风险**: 动态 key 改造会触及状态枚举与组件渲染；需保留现有状态标签行为。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**；双轴 重要 3 / 紧急 2 → 延后（低风险治理）。

### 候选 E：编辑器能力补齐（90.5 遗留观察项）

- **范围**: 复核 `CaomeiRichTextEditor` 与旧 `mavon-editor` 在原生 HTML 预览、KaTeX、Mermaid 上的能力差异；先落差异清单与方案评估，再恢复必要能力或明确登记为非目标；保持 wrapper 组件名、`v-model` 与三处消费方契约不变；补视觉基线。
- **验收**: 差异清单逐项有结论；必要能力恢复后文章编辑 / 营销推送 / 协议编辑三处回归通过；视觉基线不超预算；包体 strict 不回归。
- **不做**: 不恢复 `mavon-editor`；不改变 wrapper 契约；不为能力补齐放宽包体 / 视觉预算。
- **风险**: KaTeX / Mermaid 本地化会增加依赖与包体；HTML 预览可能涉及安全边界。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 3 / Difficulty 3 / Risk 2 → **Score 1.20**（`1.0 < Score <= 1.5` 受控纳入档，未纳入）；双轴 重要 3 / 紧急 1 → 延后。

### 候选 F：caomei-ui 图表 POC（backlog #12 期 2，建议暂缓）

- **范围**: 只选 `/admin/ai` 使用统计一个代表页，评估 `CaomeiChart`（peer `echarts@^6` + `vue-echarts@^8`）的包体影响；确认图型可读后替换现有文本列表；若 `maxAsync` / `maxShared` 超预算则停止。
- **验收**: 单页图表可读、暗色主题正常、四语 locale 正常；包体 strict Pass；视觉基线在预算内；评估结论落 `docs/design/governance/`。
- **不做**: 不替换其他页面；不引入第二套图表库；不为 POC 放宽包体预算；不与富文本替换混在同一提交。
- **风险**: `maxAsync` 仅余 5.51KB，ECharts 很可能直接越线；后台图表价值需用户确认。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.40**（`1.0 < Score <= 1.5` 受控纳入档，未纳入）；双轴 重要 3 / 紧急 2 → 延后。

> 未列入候选: 会员 / 付费订阅、播客、AI 视频、语种扩展仍处 backlog「延后」档；duplicate ≤0.28% 受认证页骨架用户暂停约束；Postgres Tier 3 需要生产环境与 Vercel KV 评估；字号归一与暗色 tint 边际价值低。

## 三、组合建议（供审批）

| 组合 | 内容 | 说明 |
|:---|:---|:---|
| 甲（已选） | A + B + C + D | 阅读性能 + 规则债首批 + 分支覆盖 + i18n 第二轮；4 大条目 / 9 小条目，全部有脚本或 CI 可验证，风险最低 |
| 乙 | A + B + C + E | 阅读性能 + 规则债 + 覆盖率 + 编辑器能力；有用户可见体验面，但 E 为受控纳入档，需保留 kill-switch |
| 丙 | A + B + D + E | 阅读性能 + 规则债 + i18n + 编辑器；去掉覆盖率边际批次，偏体验与治理 |
| 丁 | A + B + C + D + E | 全部纳入：5 大条目 / 11 小条目；建议按「A → B → C → D → E」分期，E 先评估后实现 |
| 戊 | A + B | 最小组合：只做阅读性能与规则债首批，2 大条目 / 5 小条目 |

> 推荐理由：A 是 backlog #8 已明确的下一切片，能带来真实阅读体验收益；B 是当前规则债中边界最清晰的一批，纯类型注解风险低；C 保持覆盖率有效性节奏；D 低风险且有现成门禁。E / F 均需先评估，建议留到第九十三阶段或作为丁的尾期。
>
> **立项结果（2026-12-04）**: 用户选择「甲：A+B+C+D」；4 大条目 / 9 小条目已写入 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)，E / F 留待后续阶段。

## 四、立项落盘清单

1. `docs/plan/roadmap.md`: 新增第九十二阶段标题、组合、容量基线、执行顺序与「不做范围」。
2. `docs/plan/todo.md`: 写入当前阶段进度表与大 / 小条目验收摘要；大条目必须带 8 要素。
3. `docs/plan/backlog.md`: 对 A / B / C / D 的长期主线补记「最近一次上收阶段」，不删除主线卡片；E / F 不上收，留待后续。
4. `docs/i18n/*/plan/roadmap.md`: 同步阶段状态与摘要。
5. 准入提交前重新 `git fetch`，复核本地 `ef508c39` 归档提交与远端 `eeecff69` 的同步状态；`docs:check:planning-docs` / `line-count` / `source-of-truth` 通过。

## 五、风险与未覆盖

- 回归窗口已达 8/8 上限；第九十二阶段收口写入新记录前必须先把最旧 2026-11-26 第八十五阶段窗口迁入 `docs/reports/regression/archive/`。
- 候选 A 需要先完成 hydration 评估文档，属于「设计先行」范围；未落盘评估前不得直接改文章页。
- 候选 B 只承诺两目录首批，不承诺全仓 546 命中；剩余目录留待后续批次。
- 候选 E / F 属 `1.0 < Score <= 1.5` 受控纳入档（未纳入）；E 为 90.5 遗留观察项，F 为 backlog #12 期 2，均留待后续。
- 本草案已于 2026-12-04 获用户选择「甲」并立项，后续变更按 `roadmap.md` / `todo.md` 与阶段门禁执行。

## 六、相关文档

- [项目计划](../roadmap.md)
- [待办事项](../todo.md)
- [长期规划与积压项](../backlog.md)
- [项目规划规范](../../standards/planning.md)
- [第九十一阶段候选草案](./phase-91-candidates.md)
