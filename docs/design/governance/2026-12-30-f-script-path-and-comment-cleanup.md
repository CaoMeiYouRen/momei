# F 脚本路径误报与注释漂移首批清理（2026-12-30）

> 依据：用户 2026-12-30 选定下一阶段组合甲（D + F，可选 I-W05），本文件记录 F（P2）首批清理事实与前后对比；不包含 C / G / H / E 或未授权范围。
> 事实源：`pnpm governance:check:scripts`、`pnpm governance:audit:comment-drift`；基线见 [下一阶段规划评估](./2026-12-30-next-phase-planning-evaluation.md) 与 [C/D/E/F 评估](./2026-12-28-phase99-cdef-evaluation.md) §5。

## 1. 脚本路径误报清零（F1）

- **问题**：`governance:check:scripts` 报 documented-missing 1，命中 6 个文件：`scripts/ai/check-global-skills.mjs` 内的上游仓库安装提示文案包含上游仓库内同名脚本路径（该路径属于 `CaoMeiYouRen/cmyr-skills-agents` 仓库，本地扫描器按本仓脚本引用处理）；同日 4 份治理 / 审计历史文档与 `docs/plan/backlog-long-term.md` 引用了该字面量。
- **处置**：上游仓库确有同名脚本，不改本地脚本逻辑，仅把提示文案改写为「在对应仓库的 scripts 目录执行 node check-global-skills.mjs --install」；历史文档与 backlog 同步改写为「check-global-skills 上游安装提示路径误报」，保留原结论与计数口径，不修改 `todo.md` / `roadmap.md` / `backlog.md` 状态。
- **前后对比**：documented-missing **1 → 0**（命中文件 6 → 0；脚本总数 88、稳定入口 88、临时残留 0 不变，Findings 无）。
- **提交**：`9f0ff853 docs(governance): 清理 check-global-skills 脚本路径误报`。

## 2. 注释漂移首批（F2）

- **范围**：按「可明确核实项」处理，不铺量 141 条：
  - 清理 6 条疑似逐行复述注释（`pages/benefits.vue`、`server/services/installation.test.ts`、`server/services/migration-link-governance.helpers.ts`、`server/utils/ai/tts-volcengine.ts`、`utils/shared/validate.ts`、`utils/web/audio-compression.ts`）与 1 条 TODO / 临时口吻注释（`pages/index.vue`）。
  - 为 5 个高复杂导出函数补契约注释：`composables/use-post-editor-page.helpers.ts`（`loadExistingPostDetail`）、`composables/use-post-translation-ai.runtime.ts`（`updateOverallTranslationProgress`）、`composables/use-post-translation-ai.stream.ts`（`extractTranslationStreamFailure`）、`server/services/external-feed/parser.ts`（`parseExternalFeedXml`）、`server/services/ai/post-automation-helpers.ts`（`mergeAudioMetadata`）。
  - `server/services/migration-link-governance.helpers.ts` 的资产路径正则把末尾 `\/` 改为 `[/]`，语义等价（仍匹配路径分隔符），避免正则 `\//` 被审计扫描器误识别为行注释；`utils/shared/validate.ts`、`pages/benefits.vue` 仅移除复述注释；`installation.test.ts` 把重复行内复述收拢为一条语义说明；`tts-volcengine.ts` 明确 `accessKey` / `secretKey` 当前口径（`secretKey` 为预留兼容字段，现有 V3 鉴权与请求构造不使用）。
- **前后对比**：`comment-drift` 高复杂缺注释 **141 → 136**、TODO / 临时口吻 **1 → 0**、疑似复述 **6 → 0**、疑似漂移 **176 → 176**（未反弹；176 条多为启发式命中的历史迁移 / 兼容说明与模板提取噪声，逐条人工复核成本高，保留为后续观察，不无依据批量改写）。
- **验证**：定向测试 11 文件 / 172 用例通过；暂存文件 ESLint 0 error（无新增 warning）。
- **提交**：`5d3dc886 refactor(comments): 清理首批复述与 TODO 注释并补契约注释`（含 6 条复述 + 1 条 TODO + 3 个契约注释）；其余 2 个契约注释与本文档随 F2 收口批次提交。

## 3. 文档与规划同步

- 更新 [长期主线 #3 / #9](../../plan/backlog-long-term.md)：记录 2026-12-30 F 收口后的 comment-drift 与 script 治理基线，并保留「不铺量」口径。
- 未新增阶段编号，未改动 `todo.md` 当前阶段、`roadmap.md` 阶段正文与 `backlog.md` 候选状态；未改 `AGENTS.md`、依赖、配置或运行时行为。

## 4. 残余与后续

- 高复杂导出函数缺注释 136 条、疑似漂移 176 条继续按 [长期主线 #3 / #9](../../plan/backlog-long-term.md) 观察；如后续上收，按 weekly 趋势分批、逐条核实后再改。
- 本批不涉及 C（设计输入）、G（repo-v1 发布切换授权）、H（Dependabot major 裁定）、E（文档前门容量）或 UI-W04 / W06；I-W05 如纳入另见其对应提交与验证记录。

## 相关文档

- [下一阶段规划评估（2026-12-30）](./2026-12-30-next-phase-planning-evaluation.md)
- [第九十九阶段后续候选 C/D/E/F 评估](./2026-12-28-phase99-cdef-evaluation.md)
- [长期主线](../../plan/backlog-long-term.md)
- [脚本治理设计](./script-governance.md)
