# 第九十一阶段候选草案

> **状态**: 2026-12-03 用户选择「甲：A+B+C+D」并立项；本文保留候选评估、评分与组合决策记录，正式规划见 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)。立项提交前已按 [项目规划规范 §4.5 Step 7](../../standards/planning.md#step-7-下一阶段规划闸门) 重新复核 open PR 与依赖状态。

- 起草日期: 2026-12-03
- 上一阶段: 第九十阶段已于 2026-12-03 审计归档（5 大条目 / 10 小条目中 4 大条目 / 8 小条目闭环，90.2 依赖窗口阻塞）
- 立项时执行面: `todo.md` 无进行中阶段；立项后为第九十一阶段进行中
- 阶段主题: 依赖清红与质量有效性（用户选择甲：A+B+C+D）

## 一、前置盘点（2026-12-03）

| 项 | 当前事实 | 对下一阶段的影响 |
|:---|:---|:---|
| master CI | `27553a03` 的 Test / Pages / Docker / CodeQL / TODO-to-Issue 全绿（Test run `47058242738`） | 基线干净，可安全立项 |
| open PR #1118 | `nuxt 4.6.4 → 4.7.0`，`Build (deps)` 红；90.2 已确认构建峰值 14.3GB，16GB 主机与同规格 CI 均 OOM | 不建议继续硬推，需给出关闭 / 重开条件 |
| open PR #1136 | `glob` 安全修复，`CONFLICTING`；master 仍解析到 `glob 14.0.4`（`@intlify/eslint-plugin-vue-i18n` / `@lint-md/cli` / `zhlint` 三条链），而 `GHSA-qxr8-q827-836c` 影响范围是 `>=13.0.5 <=14.0.5` | master 仍受影响，需重做 / 合并 PR 把 overrides 抬到 `^14.0.6` 后关闭 |
| open issue | 仅 #262（ESLint 规则债跟踪），90.4 已回写 | 规则债继续按批推进 |
| 覆盖率 | 同源 statements **90.29%**（36,617 / 40,553）；functions 87.77%；branches **79.98%** | 90%+ 目标已达成，纯 statements 冲刺边际收益下降 |
| duplicate-code | **0.31%**（37 clones / 545 行） | ≤0.28% 仍受认证页骨架暂停与跨包契约约束，暂不作为首选 |
| 字号 token | 461 条声明 / 324 条 token 化 **70.28%** / 等价待替换 **0** | 剩余为非字阶与暗色 tint，需逐档评估，优先级低 |
| i18n 重复组 | **64 组 / 149 keys / 33 组跨模块**（收敛后 56 组 / 131 keys / 25 组跨模块） | 有脚本门禁，适合做一轮低风险收敛 |
| 包体 | `coreEntryJs` 287.17 / 310KB；`maxAsync` 93.18 / 100KB；`maxShared` 183.80 / 192KB；`keyCss` 10.91 / 14KB | 入口余量因 90.5 移除 mavon 上升，可评估阅读页异步面 |
| ESLint 候选 | `explicit-function-return-type` 1465 / 278；`prefer-nullish-coalescing` 1419 / 257；`explicit-module-boundary-types` 546 / 208；`restrict-template-expressions` 收敛前全量 **246 / 80 文件**，显式关闭 `allowAny` / `allowNullish` 后修复 **63** 处，typed 生产 TS 面（含 `lib/` / `types/`）**0 命中**；`no-unnecessary-condition` typed 断言面 0、inventory 全生产面余 6 / 3 文件 | 下一批优先选边界清晰、运行期收益明确的规则 |
| 回归窗口 | 8 条 / 已达 `maxEntries = 8` 上限 | 阶段收口写入新记录前必须滚动归档最旧窗口 |

> 说明: 覆盖率、字号与 ESLint 计数均为 2026-12-03 复算（`governance:inventory:eslint-rules` 于 10:58 完成）；`no-unnecessary-condition` 的 typed 断言面已清零，inventory 全生产面仍余 6 / 3 文件，属于未纳入断言面的目录。91.2 开工时仍须重跑复算。

## 二、候选评估

### 候选 A：依赖窗口收口（90.2 结转，阻塞项）

- **范围**:
    1. #1136 复核与收口：master 仍有 `glob 14.0.4` 三条受影响链；重开 / 重做分支，把 `pnpm-workspace.yaml` 的父级 overrides 由 `^14.0.2` 抬到 `^14.0.6`（或 `^14.0.7`），必要时补 `@lint-md/cli>glob`，重新生成锁文件；以 `pnpm why glob` 确认不再有 14.0.4，跑 `security:alerts` / `audit-deps` 确认 `GHSA-qxr8-q827-836c` 不再命中后合并并关闭 PR。
    2. #1118 处置：保持 `nuxt 4.6.4` 与 `@nuxt/kit 4.6.1` lockstep；以 14.3GB / 16GB OOM 证据关闭 PR，登记「上游修复构建内存回归或 CI 内存提升」的重开条件；不添加会屏蔽 4.7.x 修复的 Dependabot ignore。
    3. 更新 backlog #10 待跟踪与 90.2 结转结论，避免下一阶段重复立项。
- **验收**: 两个 open PR 均有明确合并 / 关闭结论与证据链接；`glob 14.0.4` 从锁文件消失；`security:alerts` / `audit-deps` 通过；`pnpm why nuxt` / `@nuxt/kit` 版本无漂移；无新增 high+ 告警。
- **不做**: 不升级 nuxt 4.7；不改 lockstep；不放宽 lint 内存或构建门禁。
- **风险**: Dependabot 可能在 4.7.x 新版本发布后重新开 PR；以重开条件与 backlog 跟踪承接。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 4 / Alignment 5 / Difficulty 2 / Risk 1 → **Score 3.00**；双轴 重要 5 / 紧急 5 → 首排（阻塞清红）。

### 候选 B：静态规则债第九批 `restrict-template-expressions`

- **范围**: 以 2026-12-03 inventory 复算的全量 246 / 80 为收敛前基线（2026-12-01 为 248 / 82）；先把规则选项收敛为 `allowNumber` / `allowBoolean` / `allowRegExp`，再逐条处理剩余对象 / unknown / nullish 插值，优先类型收窄与显式序列化；新增 `governance:check:restrict-template-expressions` 断言脚本（目标含 `lib/` / `types/`）并接入 `regression:weekly`；主配置维持 `[0]` 直到断言稳定；回写 issue #262。
- **验收**: typed 生产 TS 面（含 `lib/` / `types/`）复算 0 命中 / 0 显式豁免；断言脚本正向 0、负向 1 → exit 1 且有失败路径单测；`lint` / `typecheck` / 全量测试通过；不新增 `any` / `ts-ignore`；相关模板输出测试保持通过。
- **不做**: 不批量用 `String()` 包裹对象后直接通过；不改全局 `strict`；断言面排除 `.vue` 与 `packages/*`，但包含 `lib/` / `types/`。
- **风险**: 逐条判断类型来源的成本高于 `no-unsafe-*` 批次；模板输出语义可能被无意改变，需保留失败 / 边界断言。
- **容量**: 1 大条目 / 3 小条目 / 约 7-9 commits。
- **评分**: Value 4 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.60**；双轴 重要 3 / 紧急 2 → 延后（按治理节奏推进）。
- **执行结果（2026-12-03）**: 显式关闭 `allowAny` / `allowNullish` / `allowNever` 后暴露并修复 **63** 处 nullish / any 插值；断言脚本含 `lib/` / `types/` 并补 fatal 检查，负向验证 1 → EXIT 1 → 还原 0；typed 生产 TS 面 **0 命中**，issue #262 已回写。

### 候选 C：测试有效性转向分支覆盖 80%

- **范围**: 在 statements 90%+ 已达成的前提下，把本批目标从纯 statements 改为 branches **79.96% → ≥80.3%**（约 +90 分支）；从 coverage 报告按未覆盖分支数选 8 个模块，优先失败 / 边界断言，不写恒真断言；不新增无意义的 `/* c8 ignore */`。
- **验收**: branches ≥80.3%（开工时按实测复算）；statements 不低于 90.29%；干净全量 `pnpm test:coverage` EXIT 0；定向测试清单与前后对比落盘。
- **执行结果（2026-12-03）**: 变更 8 个测试文件（5 新增 + 3 修改），定向套件 61 例，branches **79.96% → 80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%；全量 696 文件 / 6,648 例（+1 跳过）EXIT 0。
- **不做**: 不为凑数覆盖纯视觉噪声；不补与行为无关的 getter / 常量；不把覆盖率门槛写死到脚本前先证明有效性。
- **风险**: 分支覆盖容易被低价值分支稀释；需要以失败 / 边界用例为主，并在收口说明「本批覆盖了什么风险」。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.33**；双轴 重要 3 / 紧急 2 → 延后（质量线备选）。

### 候选 D：国际化重复组收敛（跨模块 33 组优先）

- **范围**: 对 64 组 / 149 keys 做三类复核（动态 key 拼接、模块内语义不同、跨模块对象语义不同）；优先处理 33 组跨模块，语义完全一致的合并到 `common.*` / `legal.*`，语义不同但保留的写入 `duplicate-group-allowlist.json` 并补理由；同步五语并跑 runtime 审计。
- **验收**: 重复组数下降 ≥10 或跨模块组下降 ≥8；allowlist 每条均有保留理由；`i18n:audit:duplicates:gate` / `i18n:audit:missing` / `docs:check:i18n` 通过；抽检公开页无 raw key。
- **执行结果（2026-12-03）**: 8 组跨模块同义文案收敛，64 → **56 组**、33 → **25 组跨模块**，allowlist 移除 8 条；三项门禁通过，8 个受影响测试文件 77 例通过。
- **不做**: 不为降数字强行合并语义不同字段；不扩 allowlist 掩盖新增重复；不改 locale 注册与路由策略。
- **风险**: 合并会改变文案归属，需同步检查引用方与翻译记忆；跨模块组可能涉及后台与公开页不同语气。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**；双轴 重要 3 / 紧急 2 → 延后（低风险治理）。

### 候选 E：文章详情页按需 hydration 与异步面收敛

- **范围**: 先落一份阅读页 hydration / chunk 归因评估（`docs/design/governance/`），再对文章详情页的 `TableOfContents` / `PostTocDrawer` / `CommentList` / `ReaderControls` / 相关推荐等非首屏关键组件评估 `Lazy` + `hydrate-on-visible` 或等价延迟 hydration；保持 SSR 内容与 SEO 不变；实施后复测包体与 LCP。
- **验收**: 至少 2 个非关键组件延迟 hydration；`coreEntryJs` 不高于当前 287.17KB，`maxAsync` ≤100KB，`maxShared` ≤192KB；文章详情 LCP 相对基线不回归 >10%；`test:perf:budget:strict` / `test:perf:cwv:gate` / E2E / 视觉回归通过；评估文档落盘。
- **不做**: 不延迟正文 `ArticleContent` 与首屏元信息；不改 SEO / 结构化数据输出；不为通过预算删功能或放宽阈值。
- **风险**: 延迟 hydration 可能引入交互延迟、CLS 或水合不匹配；本机 CWV 受外链可达性影响，以 CI 为最终裁决。
- **容量**: 1 大条目 / 2 小条目 / 约 5-7 commits。
- **评分**: Value 4 / Alignment 4 / Difficulty 4 / Risk 3 → **Score 1.14**（第三档，需用户明确纳入并保留 kill-switch）；双轴 重要 4 / 紧急 2 → 排期。

### 候选 F：caomei-ui 图表 POC（backlog #12 期 2）

- **范围**: 只选 `/admin/ai` 使用统计一个代表页，评估 `CaomeiChart`（peer `echarts@^6` + `vue-echarts@^8`）的包体影响；确认图型可读后替换现有文本列表；若 `maxAsync` / `maxShared` 超预算则停止并登记结论。
- **验收**: 单页图表可读、暗色主题正常、四语 locale 正常；包体预算 strict Pass；视觉基线在预算内；评估结论落 `docs/design/governance/`。
- **不做**: 不替换其他页面；不引入第二套图表库；不为 POC 放宽包体预算；不与富文本替换混在同一提交。
- **风险**: ECharts 体积可能推高异步包；后台图表价值需用户确认。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.40**（第三档，需用户明确纳入）；双轴 重要 3 / 紧急 2 → 延后。

### 候选 G：编辑器能力补齐（90.5 遗留观察项，暂不推荐）

- **范围**: 复核 `CaomeiRichTextEditor` 与旧 `mavon-editor` 在原生 HTML 预览、KaTeX、Mermaid 上的能力差异；恢复必要能力或明确登记为非目标。
- **验收**: 差异清单逐项有结论；必要能力恢复后文章编辑 / 营销推送 / 协议编辑三处回归通过；视觉基线不超预算。
- **不做**: 不恢复 `mavon-editor`；不改变 wrapper 组件名与 `v-model` 契约。
- **风险**: 能力补齐可能引入新的渲染依赖与包体增长；当前差异尚未被用户判定为阻塞。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 3 / Difficulty 3 / Risk 2 → **Score 1.20**（第三档）；双轴 重要 3 / 紧急 1 → 延后。

> 未列入候选: 会员 / 付费订阅、播客、AI 视频、语种扩展仍处 backlog「延后」档，触发条件未命中；duplicate ≤0.28% 受认证页骨架用户暂停约束；Postgres Tier 3 需要生产环境与 Vercel KV 评估，暂不作为本阶段主项。

## 三、组合建议（供审批）

| 组合 | 内容 | 说明 |
|:---|:---|:---|
| 甲（已选） | A + B + C + D | 全部为脚本 / 门禁可验证的治理线：依赖清红、规则债、分支覆盖、i18n 复用；风险最低，但没有直接用户可见的性能或体验交付 |
| 乙 | A + B + E + F | 依赖清红 + 规则债 + 阅读性能 + 图表 POC；有体验面，但 E / F 均属第三档，需保留 kill-switch，整体风险中高 |
| 丙（推荐） | A + B + E + D | 依赖清红 + 规则债 + 阅读性能 + 低风险 i18n 治理；4 大条目 / 9 小条目，兼顾清红、质量与一项用户可见改进 |
| 丁 | A + B + C + D + E + F | 全部纳入：6 大条目 / 13 小条目；建议按「期 1 A + B → 期 2 E + D → 期 3 C + F」分期推进，阶段头需写明容量理由 |

> 推荐理由：A 是唯一阻塞项，必须先做；B 是当前规则债中边界最清晰的一批；E 是 backlog #8 已明确的下一切片，能给阅读页带来真实收益；D 低风险且有现成门禁，适合作为收口项。C 与 F 可留到第九十二阶段，避免同一阶段同时承担两处第三档风险。
>
> **立项结果（2026-12-03）**: 用户选择「甲：A+B+C+D」；4 大条目 / 9 小条目已写入 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)，E / F 留待后续阶段。

## 四、立项落盘清单

1. `docs/plan/roadmap.md`: 新增第九十一阶段标题、组合、容量基线、执行顺序与「不做范围」。
2. `docs/plan/todo.md`: 写入当前阶段进度表与大 / 小条目验收摘要；大条目必须带 8 要素。
3. `docs/plan/backlog.md`: 对 B / C / D 等长期主线补记「最近一次上收阶段」，不删除主线卡片；短期候选上收后按规则去重。
4. `docs/i18n/*/plan/roadmap.md`: 同步阶段状态与摘要。
5. 准入提交前重新 `git fetch`，复核 #1118 / #1136 与依赖自动合并状态；`docs:check:planning-docs` / `line-count` / `source-of-truth` 通过。

## 五、风险与未覆盖

- 回归窗口已达 8/8 上限，阶段收口写入新记录前必须先把最旧窗口迁入 `docs/reports/regression/archive/`。
- 未被本阶段选中的候选 E 需要先完成 hydration 评估文档，属于「设计先行」范围；未落盘评估前不得直接改文章页。
- nuxt 4.7 若在本阶段内出现上游内存修复，按候选 A 的重开条件重新评估，不在本阶段临时插入升级。
- 本草案已于 2026-12-03 获用户选择「甲」并立项，后续变更按 `roadmap.md` / `todo.md` 与阶段门禁执行。

## 六、相关文档

- [项目计划](../roadmap.md)
- [待办事项](../todo.md)
- [长期规划与积压项](../backlog.md)
- [项目规划规范](../../standards/planning.md)
- [规划文档模型 v1](../../standards/planning-docs.md)
- [第九十阶段候选草案](./phase-90-candidates.md)
