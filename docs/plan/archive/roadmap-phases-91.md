# 第九十一阶段正文（已审计归档）

> 返回：[项目计划](../roadmap.md) · [待办事项归档](../todo-archive.md)

> 本文件由 `docs/plan/roadmap.md` 的阶段正文迁入，保留立项时的完整规划、验收与风险，避免主窗口继续增长。

## 第九十一阶段：依赖清红与质量有效性（2026-12-03 ~ 2026-12-04，已审计归档）

> 立项日期 **2026-12-03**；准入依据：用户 2026-12-03 在候选页选择「甲：A+B+C+D」；候选评估与评分见 [第九十一阶段候选草案](../phase-91-candidates.md)。本阶段 4 大条目 / 9 小条目，按 91.1 → 91.2 → 91.3 → 91.4 顺序推进，每条目独立 Review Gate。

**阶段目标**: 先清掉第九十阶段结转的依赖红与 open PR，再把 `restrict-template-expressions` 的 typed 生产 TS 面清零并接入断言（显式关闭 `allowAny` / `allowNullish` 后暴露的 63 处 nullish / any 命中全部修复，含 `lib/` / `types/` 为 0）；覆盖率目标从纯 statements 转向 branch 80%+ 的有效性口径；最后以低风险方式收敛跨模块 i18n 重复组。

**容量基线**: 4 大条目 / 9 小条目 / 约 18-23 commits；单条目 3-9 commits，按「依赖 → 规则 → 测试 → i18n」顺序执行。

**不做范围**: 不升级 nuxt 4.7；不启动会员 / 播客 / 图表 POC / 文章页 hydration；不继续 duplicate ≤0.28%；不做字号归一与暗色 tint；不放宽 lint / 覆盖率 / 安全 / 包体阈值；不把 `.vue` 与 `packages/*` 纳入 typed 断言面。

**确认档与止损（规划规范 §3.3）**: 91.1 为阻塞项（Score 3.00）；91.2（1.60）、91.3（2.33）、91.4（1.67）均 >1.5，按常规准入。91.2 kill-switch：单切片出现无法判定的误报或模板输出语义回归则停止该切片并保留 `[0]`；91.3 kill-switch：若分支覆盖只能靠低价值分支抬升，停止并把剩余量退回 backlog #1；91.4 kill-switch：若合并会改变跨模块语义或引发翻译回归，保留 allowlist 并只做理由补全。

**回滚边界**: 91.1 可重新打开 PR / 恢复依赖跟踪；91.2 回退对应切片，断言脚本可独立移除；91.3 仅回退测试；91.4 回退 locale key 与 allowlist 条目。

| 大条目 | 核心交付 | 计划容量 |
| :--- | :--- | :--- |
| **91.1 依赖窗口收口（90.2 结转）** | #1136 重做 / 合并 `glob` overrides 抬版，清除 14.0.4 受影响链；#1118 以 14.3GB OOM 证据关闭并登记重开条件 | 2 小条目 / 3-4 commits |
| **91.2 静态规则债第九批 `restrict-template-expressions`** | typed 生产 TS 面（含 `lib/` / `types/`）0 命中；显式关闭 `allowAny` / `allowNullish` 后 63 处修复，新增 weekly 断言，回写 #262 | 3 小条目 / 7-9 commits |
| **91.3 测试有效性转向分支覆盖 80%** | branches 79.98% → ≥80.3%（或 functions ≥88.3%），失败 / 边界断言优先 | 2 小条目 / 4-5 commits |
| **91.4 国际化重复组收敛** | 64 组 / 149 keys / 33 组跨模块 → 56 组 / 131 keys / 25 组跨模块（8 组跨模块同义文案收敛） | 2 小条目 / 4-5 commits |

### 91.1 依赖窗口收口（90.2 结转）

- **目标**: 给第九十阶段遗留的两个 open PR 明确结论，恢复依赖门禁的干净状态。
- **优先级**: P1。
- **范围**: 复核 #1136 的 glob 安全修复（master 仍有 `glob 14.0.4` 三条受影响链），把父级 overrides 由 `^14.0.2` 抬到 `^14.0.6` 并重生成锁文件；处置 #1118 的 nuxt 4.7 构建内存回归；更新 backlog #10 待跟踪。
- **验收**: 两个 PR 均有明确结论与证据；`glob 14.0.4` 从锁文件消失；`security:alerts` / `security:audit-deps` 通过；`nuxt` 与 `@nuxt/kit` 版本无漂移；不新增 Dependabot ignore。
- **不做**: 不升级 nuxt 4.7；不改 lockstep；不放宽 lint 内存或构建门禁。
- **依赖**: master CI 全绿；GitHub API 可读。
- **交付物**: PR 结论、安全检查日志、backlog 回写。
- **风险**: 新 4.7.x 版本可能重新触发 Dependabot；以重开条件与 backlog 跟踪承接。
- **执行结果（2026-12-03）**: `03507c3e` 将六条 glob 父级 overrides 抬到 `^14.0.6` 并补 `@lint-md/cli>glob`，锁文件移除 `glob 14.0.4`；`82b589d2` 把安全地板守卫扩展到 `>=9.0.0 <=14.0.5`，并以 `rimraf@3>glob` 保持 7.2.3。`security:alerts` / `security:audit-deps` Pass；#1136 由 master 提交替代关闭，#1118 以 14.3GB OOM 证据关闭并登记重开条件。

### 91.2 静态规则债第九批 `restrict-template-expressions`

- **目标**: 把 `restrict-template-expressions` 在 typed 生产 TS 面（含 `lib/` / `types/`）清零，并用机检断言锁住；规则选项先收敛为 `allowNumber` / `allowBoolean` / `allowRegExp`，余下对象 / unknown / nullish 命中逐条修复。
- **优先级**: P1。
- **范围**: 按 `server/utils` / `server/services` / `utils/shared` / `server/database` / `composables` 等分切片；逐条处理对象 / `undefined` 插值；新增 `governance:check:restrict-template-expressions` 并把 `lib/` / `types/` 纳入目标。
- **验收**: typed 生产 TS 面复算 0 命中 / 0 豁免；断言脚本负向 1 → exit 1、正向 0；`lint` / `typecheck` / 全量测试通过；无 `any` / `ts-ignore` 逃逸；模板输出语义不变。
- **不做**: 不批量 `String()` 包裹对象；不改全局 `strict`；不把 `.vue` / `packages/*` 纳入 typed 断言面。
- **依赖**: 开工时重跑 `governance:inventory:eslint-rules` 复算基线。
- **交付物**: 分切片提交、断言脚本与单测、#262 回写。
- **风险**: 逐条判定成本高；模板输出语义可能被无意改变，需保留失败 / 边界断言。
- **执行结果（2026-12-03）**: `f271af38` / `26ae7619` / `71890fbe` 显式关闭 `allowAny` / `allowNullish` / `allowNever`，暴露并修复 **63** 处 nullish / any 插值（含 `lib/` 3 处）；`typeorm-adapter` 3 处 unknown 与 `use-post-editor-page.helpers` 2 处路由参数一并显式序列化。新增 `governance:check:restrict-template-expressions`（目标含 `lib/` / `types/`）与 7 例单测，接入 weekly 必过步；负向验证 1 → EXIT 1 → 还原 0，issue #262 已回写。

### 91.3 测试有效性转向分支覆盖 80%

- **目标**: 在 statements 90%+ 已达成后，把覆盖率治理从纯 statements 转向分支 / 函数有效性口径。
- **优先级**: P2。
- **范围**: 以干净全量 coverage 复算 branches 79.96%（22,353 / 27,952）与 functions 87.75%；选 7 个未覆盖分支较多的模块补失败 / 边界测试；不追求纯视觉噪声。
- **验收**: branches ≥80.3% 或 functions ≥88.3%（二选一，开工时按实测确认）；statements 不回落；干净全量 `pnpm test:coverage` EXIT 0；无新增 `.skip` / `c8 ignore` 滥用。
- **不做**: 不为凑数覆盖纯视觉噪声；不补恒真断言；不把覆盖率门槛写死到脚本前先证明有效性。
- **依赖**: 91.2 收口后重跑 coverage，避免规则改动影响基线。
- **交付物**: 模块清单、前后对比、测试提交。
- **风险**: 分支覆盖容易被低价值分支稀释；收口需说明「本批覆盖了什么风险」。
- **执行结果（2026-12-03）**: 变更 8 个测试文件（5 新增 + 3 修改），定向套件 61 例，覆盖 task-detail、task-detail-get、tts-post-metadata、anthropic-provider、fed mapper、agreements put、rate-limit-config、install-security 等失败 / 边界分支；branches **79.96% → 80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%，干净全量 696 文件 / 6,648 例（+1 跳过）EXIT 0。

### 91.4 国际化重复组收敛

- **目标**: 对 64 组 / 149 keys 的重复文案做一轮分类复核，优先收敛跨模块重复。
- **优先级**: P2。
- **范围**: 三类复核（动态 key 拼接、模块内语义不同、跨模块对象语义不同）；优先 33 组跨模块；语义一致合并到 `common.*` / `legal.*`，语义不同保留并补 allowlist 理由。
- **验收**: 重复组数下降 ≥10 或跨模块组下降 ≥8；`i18n:audit:duplicates:gate` / `i18n:audit:missing` / `docs:check:i18n` 通过；抽检公开页无 raw key；allowlist 每条有理由。
- **不做**: 不为降数字强行合并语义不同字段；不扩 allowlist 掩盖新增重复；不改 locale 注册与路由策略。
- **依赖**: 91.2 / 91.3 不触碰 locale；可与 91.3 并行准备，但提交顺序保持在最后。
- **交付物**: 合并后的 locale 资源、allowlist 更新、runtime 审计记录。
- **风险**: 合并改变文案归属，需同步检查引用方与翻译记忆。
- **执行结果（2026-12-03，`03c6e436`）**: 8 组跨模块同义文案（podcast / email / pinned / github / user agreement / clicks / hexo repository sync / browser notifications）收敛到 `common.*` / `legal.*`，重复组 64 → **56**、跨模块 33 → **25**；`i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync` 通过，8 个受影响测试文件 77 例通过。

> **阶段风险与观察项**: ① 回归窗口已达 8/8 上限，阶段收口写入新记录前必须先把最旧窗口迁入 `docs/reports/regression/archive/`；② 91.2 的全量 246 为规则选项收敛前的 inventory 口径；显式关闭 `allowAny` / `allowNullish` 并修复 63 处后，typed 生产 TS 面（含 `lib/` / `types/`）为 0；③ 91.3 的分支覆盖若无法在不写低价值测试的前提下达标，按 kill-switch 保留 statements 口径并把剩余量退回 backlog #1；④ 91.4 的 64 组为 2026-12-03 复算，合并后以 `i18n:audit:duplicates` 重跑为准；⑤ 91.1 关闭 PR 后 Dependabot 可能在新版本发布时重开，按重开条件重新评估，不在本阶段临时插入 nuxt 4.7。

### 第九十一阶段归档结论

**审计结论**: 4 大条目 / 9 小条目全部闭环（2026-12-03 立项，2026-12-04 归档）。91.1 `03507c3e` / `82b589d2` 将 glob overrides 抬到 `^14.0.6`、补 `@lint-md/cli>glob`、安全地板守卫扩展到 `>=9.0.0 <=14.0.5`，`glob 14.0.4` 零残留；#1136 由 master 提交替代关闭，#1118 以 14.3GB OOM 证据关闭并登记重开条件。91.2 `f271af38` / `26ae7619` / `71890fbe` 显式关闭 `allowAny` / `allowNullish` / `allowNever`，修复 63 处 nullish / any 插值，typed 生产 TS 面（含 `lib/` / `types/`）0 命中，新增 weekly 断言与 fatal 守卫。91.3 `7ac43408` 补强 8 个测试文件 / 61 例，branches **79.96% → 80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%。91.4 `03c6e436` 收敛 8 组跨模块同义文案，重复组 64 → **56**、跨模块 33 → **25**。

**收口验证**: 干净全量 `test:coverage` **696 文件 / 6,648 例通过（+1 跳过）EXIT 0**；`pnpm typecheck` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 287.17 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.91 / 14KB）；`duplicate-code:check:strict` 0.31%（37 clones / 537 行）Pass；`i18n:audit:missing` / `i18n:audit:duplicates:gate` / `i18n:check-sync` 通过；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 全绿；CI `Test` run `47144786258` 全绿，CodeQL / Pages / Docker / TODO-to-Issue 同步 success。

**Review Gate**: 91.1 R1 Pass；91.2 R1 Reject → R2 Pass；91.3 R1 Reject → R2 Pass；91.4 R1 Reject → R2 Pass。

**未覆盖边界**: ① `restrict-template-expressions` 断言面不含 `.vue` 与 `packages/*`；② nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，按重开条件跟踪；③ i18n 仍有 56 组 allowlist（25 组跨模块），动态拼接与语义差异项保留；④ `install-security` 的 `?token=` 分支、`fed mapper` 的 `buildOutboxCollection`、agreements PUT 的少数字段回退分支未覆盖。
