# 专项治理归档索引

本目录存放已完成的历史规划稿、评估文档、工程设计与阶段分析报告。以下归档项不再作为当前执行事实源，仅用于历史追溯。

## 阶段规划稿（5）

- [feature-planning-research-2026-06.md](./feature-planning-research-2026-06.md)
- [phase-31-candidate-draft.md](./phase-31-candidate-draft.md)
- [phase-36-plan.md](./phase-36-plan.md)
- [phase-37-plan.md](./phase-37-plan.md)
- [phase-38-plan.md](./phase-38-plan.md)

## 已完成评估（17）

- [ai-setup-assistant-evaluation.md](./ai-setup-assistant-evaluation.md)
- [api-schema-validation-governance.md](./api-schema-validation-governance.md)
- [caomei-auth-oauth-evaluation.md](./caomei-auth-oauth-evaluation.md)
- [cloudflare-runtime-study.md](./cloudflare-runtime-study.md)
- [commercialization-reassessment-framework.md](./commercialization-reassessment-framework.md)
- [cross-package-reuse-evaluation.md](./cross-package-reuse-evaluation.md)
- [digital-garden-evaluation.md](./digital-garden-evaluation.md)
- [friend-link-ring-navigation-evaluation.md](./friend-link-ring-navigation-evaluation.md)
- [hexo-repository-sync.md](./hexo-repository-sync.md)
- [harness-engineering-adoption.md](./harness-engineering-adoption.md)
- [phase-8-feasibility-report.md](./phase-8-feasibility-report.md)
- [privacy-analytics-evaluation.md](./privacy-analytics-evaluation.md)
- [tts-frontend-direct-evaluation.md](./tts-frontend-direct-evaluation.md)
- [typeorm-v1-upgrade-assessment.md](./typeorm-v1-upgrade-assessment.md)
- [unused-api-cleanup-assessment.md](./unused-api-cleanup-assessment.md)
- [unused-api-round2-assessment.md](./unused-api-round2-assessment.md)
- [wechat-mp-preview-export-assist.md](./wechat-mp-preview-export-assist.md)

## 已完成工程文档（7）

- [backlog-consolidation-plan.md](./backlog-consolidation-plan.md)
- [creator-statistics.md](./creator-statistics.md)
- [e2e-coverage-matrix.md](./e2e-coverage-matrix.md)
- [e2e-testing-enhancement.md](./e2e-testing-enhancement.md)
- [harness-phase-b-quality-gates.md](./harness-phase-b-quality-gates.md)
- [post-sharing.md](./post-sharing.md)
- [multilingual-assetization-intake.md](./multilingual-assetization-intake.md)

## 阶段分析报告（1）

- [phase-44-test-coverage-gap-analysis.md](./phase-44-test-coverage-gap-analysis.md)

## 2026-12-10 迁入的评估与批次记录（29）

> 以下文档来自 `docs/design/governance/` 根目录，结论均已落地或由更晚的活文档承接；保留原文仅作追溯。

- [2026-07-22-dependency-upgrade-evaluation.md](./2026-07-22-dependency-upgrade-evaluation.md)：大版本升级评估（TypeScript 7 / ESLint 10），结论已由依赖通道分批复用
- [2026-07-22-h3-version-pinning.md](./2026-07-22-h3-version-pinning.md)：h3 版本锁定决策，已固化在依赖声明与 lockfile
- [e2e-fixme-skip-analysis.md](./e2e-fixme-skip-analysis.md)：E2E fixme / skip 一次性分析，修复已完成
- [e2e-seed-test-investigation.md](./e2e-seed-test-investigation.md)：seed-test 插件失效排查（已解决）
- [editor-toolbar-consolidation-eval.md](./editor-toolbar-consolidation-eval.md)：编辑器工具栏合并评估，结论已进入后续批次
- [i18n-docs-freshness-audit-ko-ja.md](./i18n-docs-freshness-audit-ko-ja.md)：ko / ja 文档 freshness 一次性审计，结论已落到翻译 tier
- [i18n-quality-audit-ko-ja.md](./i18n-quality-audit-ko-ja.md)：ko / ja 文案质量一次性审计，修复已落地
- [phase-66-coverage-gap-analysis.md](./phase-66-coverage-gap-analysis.md)：第六十六阶段覆盖率缺口分析，已被后续批次清偿
- [script-promotion-eval-phase65.md](./script-promotion-eval-phase65.md)：第六十五阶段脚本升格评估，结论已落 `scripts/README.md` 与 weekly
- [script-promotion-eval-phase66.md](./script-promotion-eval-phase66.md)：第六十六阶段脚本升格评估，结论已落到调度配置
- [settings-form-ui-phase1-gap-inventory.md](./settings-form-ui-phase1-gap-inventory.md)：设置表单期 1 缺口清单，缺口已补齐
- [wechatsync-tag-copyright-fix-plan.md](./wechatsync-tag-copyright-fix-plan.md)：微信同步标签版权修复计划，修复已落地
- [2026-08-29-vitepress-md-html-placeholder-fix.md](./2026-08-29-vitepress-md-html-placeholder-fix.md)：VitePress 占位符误识别为 HTML 的单点修复记录；规则本体在文档规范 §3.5
- [2026-10-12-mergify-merge-queue-adoption-evaluation.md](./2026-10-12-mergify-merge-queue-adoption-evaluation.md)：Mergify / merge queue 候选评估（未授权开工），结论由 major 合并门禁与 Dependabot 观察承接
- [2026-10-24-caomei-status-tone-contrast.md](./2026-10-24-caomei-status-tone-contrast.md)：状态色 tone 对比度修正方案，已由上游 `--caomei-color-*-text` 角色取代
- [2026-11-11-markdown-it-15-migration.md](./2026-11-11-markdown-it-15-migration.md)：markdown-it 15 迁移记录，结论已落到 `utils/shared/markdown.ts`
- [2026-11-14-governance-report-inspection.md](./2026-11-14-governance-report-inspection.md)：>180 天治理文档一次性巡检记录
- [2026-11-15-font-size-normalization-evaluation.md](./2026-11-15-font-size-normalization-evaluation.md)：非字阶字号归一初版评估，被 token 化批次与 95.4 逐档判定取代
- [2026-11-15-homepage-swr-i18n-cookie-decision.md](./2026-11-15-homepage-swr-i18n-cookie-decision.md)：首页 SWR 与 i18n cookie 决策，已由第八十阶段条目 2 落地取代
- [2026-11-19-font-size-batch3-admin-settings.md](./2026-11-19-font-size-batch3-admin-settings.md)：字号归一第三批执行记录（15 文件 37 处）
- [2026-11-26-cwv-baseline-and-weekly-regression.md](./2026-11-26-cwv-baseline-and-weekly-regression.md)：CWV 采集基线与周回归接入，被 CWV `--assert` 门禁取代
- [2026-11-28-duplicate-code-review.md](./2026-11-28-duplicate-code-review.md)：duplicate 候选逐条判定（88.3.1 不收敛依据），由 2026-12-02 评估取代
- [2026-12-05-coverage-branch-batch.md](./2026-12-05-coverage-branch-batch.md)：分支覆盖率第三十批基线，被 95.3 复算取代
- [2026-12-06-phase93-type-scale-gap.md](./2026-12-06-phase93-type-scale-gap.md)：93.3.2 字号字阶缺口记录，细化评估已另落 `2026-12-07-phase93-type-scale-evaluation`
- [ai-editing-enhancement-evaluation.md](./ai-editing-enhancement-evaluation.md)：AI 编辑增强评估（条件性 Go），功能已于第五十九阶段交付
- [api-schema-coverage-governance.md](./api-schema-coverage-governance.md)：API Schema 覆盖治理基线（26 schema / ~120 endpoint），已不代表现状
- [docs-translation-freshness-governance.md](./docs-translation-freshness-governance.md)：文档翻译 freshness 治理，规则已由文档规范 §4.3.1 / §6.3 与 2026-08-29 重构承接
- [route-api-path-governance.md](./route-api-path-governance.md)：页面 / API 路径规范化基线，路由与端点数量已漂移
- [types-utils-boundary-governance.md](./types-utils-boundary-governance.md)：types 与 utils/shared 边界治理，第五十一阶段已闭环
