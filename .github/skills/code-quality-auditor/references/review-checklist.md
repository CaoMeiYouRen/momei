# Review Gate 审查清单

本清单用于在单次 review 中强制覆盖正确性、安全、结构边界、测试与残留收敛，避免只凭直觉给结论。

## 1. 正确性与范围对齐

- [ ] 变更是否满足当前 Todo 验收标准，而不是引入额外 scope。
- [ ] 是否存在明显逻辑错误、条件遗漏、边界条件缺失或错误的默认值。
- [ ] 是否存在未 mock 的外部依赖、遗漏的异常分支或静默失败。
- [ ] 是否有需要补充的回归测试，但当前证据未覆盖。

重点追问：

- 这次改动修复或交付的行为，能否被当前证据直接证明。
- 当输入为空、权限不足、依赖异常或数据不存在时，结果是否仍然正确。

## 1.5 阶段准入前置复核

**适用场景**：阶段立项、把 backlog 条目上收为阶段任务、或改写 `roadmap.md` / `todo.md` 的当前阶段时。

- [ ] 提交前是否重新执行 `git fetch` 并核对 `HEAD` 与 `@{u}` 同步、`HEAD..@{u}` 为空（依赖自动合并会让开工时的快照在数小时内失真）。
- [ ] 是否盘点 open PR 与 issue，并核对依赖 major 版本升级 / 自动合并状态；存在 in-flight major PR 时不得把「无 major 变更」写进准入结论。
- [ ] 准入结论中的基线数值（覆盖率 / 包体 / duplicate / 门禁状态）是否可在提交前复算，而不是引用上一个阶段的归档数字。
- [ ] 上收条目是否来自 `backlog.md` 并带双轴分数，是否显式限定主线范围、未夹带其它主线。

## 2. 业务数值合理性检查

**适用场景**：修复涉及数值计算、类型转换、阈值判断或溢出处理的 Bug 时，必须先验证触发 Bug 的数据是否在合理业务范围内。

- [ ] 触发 Bug 的输入数据（数值、时间戳、长度等）是否在合理业务范围内。
- [ ] 异常数据是真实业务场景，还是历史遗留/脏数据/测试数据。
- [ ] 如果数据明显超出合理范围（如 TTS 任务耗时 100 天），根因是否可能是数据问题而非代码问题。
- [ ] 修复方案是否包含业务阈值兜底，而不是无条件扩大字段范围来容纳异常值。

重点追问：

- 这个数值在正常业务流程中可能出现吗？合理上限是多少？
- 如果用"扩大类型范围"的方式修复，是否会掩盖更深层的数据生命周期问题？
- 修复后是否需要清理历史异常数据？

**案例参考**：
- `durationMs` 字段值 86 亿毫秒（≈100 天）→ 明显超出 TTS 任务合理时长 → 使用 `Math.min(value, ms('24h'))` 兜底，而非改为 `bigint`。

## 3. 安全与权限

- [ ] 新接口或改动接口是否具备正确的鉴权与权限边界。
- [ ] 是否存在用户输入直接进入 HTML、SQL、命令、URL 或文件路径的风险。
- [ ] 是否误记录了敏感信息、Token、邮箱、内部错误细节。
- [ ] 是否把客户端可控字段误当成可信来源。

重点追问：

- 两个请求同时命中这里时，是否会出现并发问题或权限绕过。
- 如果调用失败，日志与错误返回是否既可追踪又不泄漏内部信息。

## 4. 结构边界与可维护性

- [ ] 是否把多个无关职责塞进同一文件或函数。
- [ ] 是否继续复制已有逻辑，而不是复用现有 util、composable、service 或规范入口。
- [ ] 是否引入了临时分支、无调用残留、无入口脚本或未来假想抽象。
- [ ] skill / agent / 文档改动是否保持唯一事实源，而不是再次双写规范。
- [ ] **diff 规模核验**：变更文件数是否 ≤ 10、新增行数是否 ≤ 800；超限时是否有批次拆分依据（合并分区规模判定）。同时核对被修改的目标文件是否逼近 eslint `max-lines` 上限（全局默认 800，测试放宽 1000），改动后超限时调用方是否在方案阶段做过压缩规划，而非"改完 → 超限 → 反复压缩"循环（见 [开发规范 §2.5 第 7 条](../../../../docs/standards/development.md#25-代码生成准则-code-generation-guidelines)）。
- [ ] **流程编号标记**：新增注释与测试名中是否残留规划/任务/审计编号（`T405`、`P1-1`、`RG-B01`、`Phase 66`、`候选 #14` 等）；例外仅真实常量与带文档路径的导航指针。

重点追问：

- 这个改动是否让后续新增同类能力需要继续修改同一堆条件分支。
- 这里的临时兼容逻辑是立即可删，还是必须带迁移计划。

## 4.5 治理定义与供应链信任边界

**适用场景**：改动涉及 `docs/standards/*.md`、`.github/skills/*/SKILL.md`、`.github/agents/*.agent.md`，或引入新依赖 / MCP server / 外部 skill / agent 时。

- [ ] **规范单点声明**：新增条款是否只在权威文档完整声明一次，其他文档 / skill / agent 是否仅一行链接引用；有无重复抄写完整条款、阈值或教训。
- [ ] **规范执行分层**：新增严格约束（必须 / 阈值 / 禁令）是否已挂接 review 检查点；宽松指引（应当 / 建议）是否留在执行层声明。
- [ ] **供应链信任边界**：AI 推荐包是否在官方 registry 验证存在性与拼写（幻觉包比例见 [安全规范 §5.2](../../../../docs/standards/security.md)，至少 5.2% 商业模型 / 21.7% 开源模型会推荐不存在的包、typosquatting）；依赖是否钉版本并提交锁文件；CI / 自动化脚本工具版本是否为不可变版本。
- [ ] **外部资产先验来源**：引入的外部 skill / agent / MCP 是否核对过来源仓库 URL 与维护组织，是否登记到外部技能准入清单（投毒面防御，TrustFall 教训）。
- [ ] **GitHub 协作口径一致性**：`AGENTS.md §7.6`、`docs/standards/git.md §6–§7`、`.github/skills/*/SKILL.md` 与 `.github/mergify.yml` 是否同源——受信提交者清单、合并门槛（仅可信 + CI 绿）、推送三类例外无互斥或放宽表述。
- [ ] 治理定义改动是否补了 `pnpm ai:check` 与 `pnpm lint:md`。

## 4.6 规范无历史叙述强制审查 (No Historical Narrative in Standards)

**适用场景**：改动涉及 `docs/standards/**/*.md`、`docs/guide/**/*.md`、`docs/design/modules/**/*.md` 时强制触发；同样适用于 `docs/design/governance/` 下"治理说明"文档的写作纪律（避免反向漂移）。

规范约束的完整定义见 [文档规范 §3.5](../../../../docs/standards/documentation.md#35-无历史叙述原则-no-historical-narrative)。本审查项强制落地：

- [ ] **时间锚叙述扫描**：检查上述目录的改动是否引入以下历史叙述表达；发现即 **Reject**，要求去掉时间锚或下沉到 `docs/design/governance/[YYYY-MM-DD]-*.md` 单点说明。
  - 中文："自 YYYY-MM 起"、"由 X 放宽到 Y"、"由 X 调整为 Y"、"自 N 年 M 月由 X 放宽"、"前版本 Y 现改为 Z"、"新策略（N-MM-DD 落地）"、"as of" 中文意译
  - 英文：`as of <date>`、`widened from X`、`<since YYYY-MM>`、`<legacy YYYY> previously X`、`soft ceiling raised from X to Y`、`prior tier was X, now Y`、`we previously required X, now Z`、`new signal (effective N-MM-DD)`
  - 翻译件中的时间锚表达（i18n 镜像同样不能保留"自 YYYY-MM 起"）
- [ ] **治理说明文件存在性**：若规范文件去掉时间锚后必须保留"为什么这样规定"的语境，确认是否有匹配的 `docs/design/governance/[YYYY-MM-DD]-*.md` 单点说明文档，**没有则视为违反**。
- [ ] **同 PR 落地**：改动里同时含规范正文 + 对应治理说明文档，二者必须同一 PR 落地（或相邻 commit），不可只改一边。
- [ ] **规划文件例外（含 archive 分片）**：以下 4 个根级规划文件 + `docs/plan/archive/` 下所有分片文件 `todo-archive-phases-*.md` / `roadmap-phases-*.md` / `archive/index.md` 天然承担记录历史与状态变化的职责——不视为本条违反：
  - `docs/plan/todo.md`
  - `docs/plan/todo-archive.md`
  - `docs/plan/backlog.md` / `docs/plan/backlog-long-term.md`
  - `docs/plan/roadmap.md`
  - `docs/plan/archive/todo-archive-phases-*.md`
  - `docs/plan/archive/roadmap-phases-*.md`
  - `docs/plan/archive/index.md`
- [ ] **本审查项触发标准**：被审改动如果未触碰 `docs/standards/**/*.md` / `docs/guide/**/*.md` / `docs/design/modules/**/*.md`，**跳过本审查项不视为漏审**；若触碰上述目录但审计执行跳过本项，**立即 `Reject` 整个 Review Gate**（措辞同 §3.5 与 `code-auditor.agent.md`、`code-quality-auditor` skill / 步骤 4 必查项保持一致）。


## 4.8 文档结构模型与规范去重（文档改动触发）

**适用场景**：改动涉及 `docs/plan/**`、`docs/design/**`、`docs/standards/**`、`docs/i18n/**` 或 `README*.md` 时触发；未触及则跳过，不视为漏审。模型单点为 [规划文档模型 v1](../../../../docs/standards/planning-docs.md) 与 [深度归档治理](../../../../docs/plan/archive/index.md)，本节只定义放行口径。

- [ ] **规划文档模型**：`roadmap.md` 是否只有「单阶段一行摘要 + 归档链接」（无阶段正文）；`todo-archive.md` 是否只有索引与规则（无归档块正文）；`backlog.md` 是否只有短期候选 / 周期回归 / 待跟踪结论（无批次流水）；长期主线是否在 `backlog-long-term.md` 且只保留「目标 / 状态 / 当前基线 / 下一次方向 / 追溯」。
- [ ] **规范不复述机器事实**：`docs/standards/**` 是否出现与脚本 / `package.json` / 配置文件重复的阈值、命令清单或文件枚举；出现即要求改为一行指针（判据：该数字改动时是否需要同时改文档）。
- [ ] **设计文档与实现一致**：`docs/design/modules/**` 是否仍描述已被卸载 / 替换的实现（组件库、token 层、路由结构）；`docs/design/governance/**` 中结论已被取代的文档是否迁入 `archive/` 并在治理索引移除。
- [ ] **候选与归档落点**：阶段候选草案是否位于 `docs/design/governance/[YYYY-MM-DD]-phase<N>-candidates.md` 并登记治理索引；历史候选是否留在 `docs/plan/archive/` 未重复迁移。
- [ ] **翻译镜像同源**：被改动的中文规范 / roadmap 是否同步 en-US（及其他已启用 locale）的摘要镜像与 `last_sync`；`pnpm docs:check:source-of-truth` 是否通过。
- [ ] 上述改动是否补跑 `pnpm docs:check:*` 与 `pnpm governance:check:index:strict`。

## 4.7 界面质量检查（UI 变更触发）

**适用场景**：UI 变更（触发条件见[界面自检清单](../../../../docs/design/ui-review-checklist.md) §0）；未触及则跳过，不视为漏审。判据与阈值以该清单为唯一事实源，本节只定义放行口径。

- [ ] 是否按界面自检清单的 U1–U6 逐项回答「是 / 否 / 不适用」，且没有留空项。
- [ ] 每项结论是否附证据（截图 / 计算值 / diff 扫描），而不是“看起来没问题”。
- [ ] 存在「否」时是否登记原因与后续处置；未登记的「否」是否按 blocker 处理。
- [ ] 涉及颜色 / 主题 / 状态色的改动，是否同时给出浅色与暗色的对比度计算值。

## 5. 验证与证据链

- [ ] **破坏性提交人工审查**：审查范围内是否存在 `!` 头部或 `BREAKING CHANGE:` footer 的提交；若有，消息是否同时含 `Breaking-Review:`（位于 `BREAKING CHANGE:` 之前），且 `approved-with-migration` 给出迁移路径（判据见 [开发规范 §2.7](../../../../docs/standards/development.md)）。
- [ ] 已执行验证是否达到最低验证矩阵要求。
- [ ] 文档改动是否补了 `pnpm lint:md`。
- [ ] 文档站点相关改动（含 `docs/reports/regression/**` 归档分片、规范条款）是否补了 `pnpm docs:check:markers`（块级 HTML 注释未闭合会直接中断 `docs:build`）。
- [ ] skill / agent 改动是否补了 `pnpm ai:check`。
- [ ] 代码改动是否补了 `pnpm lint`、`pnpm typecheck` 和匹配风险等级的测试。
- [ ] 若无法完成某项验证，是否记录了原因、未覆盖边界和补跑计划。

重点追问：

- 当前 Gate 结论依赖的每条证据，是否都真实存在且可复现。
- 是不是只因为"改动看起来很小"就省略了必要验证。

## 6. 多轮 Review 与残留处理

- [ ] 本轮新增问题、已关闭问题、待复查问题是否区分清楚。
- [ ] 之前的 blocker 是否都已关闭并附上复查结果。
- [ ] 对保留的 warning / suggest 是否明确了残余风险与后续动作。
- [ ] 临时文件、死代码、一次性脚本是否已清理，或已写明删除计划。

## 7. 最终放行判断

- [ ] 所有 blocker 已关闭。
- [ ] 最低验证要求满足。
- [ ] Review Gate 结论、问题分级、复查基线、未覆盖边界已写完整。
- [ ] 若准备给 `Pass`，是否能明确说出"为什么现在可以放行"。

## 8. 简化合理性检查

- [ ] 是否遵循决策梯子原则（先查重、再复用、最后新写）
- [ ] 主动简化的实现是否使用了 `// lean:` 注释标记
- [ ] 简化是否触及"不可简化清单"中的项目（输入校验、鉴权、XSS 防护、SQL 注入防护、敏感信息脱敏、错误处理、国际化文本）
- [ ] 简化是否留有升级路径（什么时候该加回来）
