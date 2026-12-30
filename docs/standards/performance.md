# 墨梅博客 性能基准与优化规范 (Performance Baseline & Optimization Standards)

## 1. 概述 (Overview)

本文档定义第七阶段”性能基准与优化”任务的统一标准，用于约束性能回退、指导优化优先级，并作为 CI/CD 发布门禁依据。

适用范围：

-   前台核心页面（首页、文章详情、归档/列表类页面）。
-   Nuxt Web 应用构建产物（客户端 JS/CSS、关键渲染路径资源）。
-   预发布环境与持续集成流程中的 Lighthouse 审计。

## 2. 评估对象与采样策略

### 2.1 核心页面清单 (Core Routes)

-   首页：`/`
-   文章详情：`/posts/:slug`
-   归档/列表页：`/archive`（如路由存在）

### 2.2 测试环境基线 (Baseline Environment)

-   必须基于 `pnpm build` 的生产构建结果执行审计。
-   审计环境使用预发布站点（Preview URL），避免本地开发模式噪声。
-   每个页面采样 3 次，取中位数作为判定值。

### 2.3 设备维度 (Device Profiles)

-   移动端（主门禁）：Slow/Fast 4G + 中低端 CPU 节流场景。
-   桌面端（次门禁）：无网络节流，标准桌面性能配置。

## 3. Lighthouse 红线 (Release Gates)

为避免“标准过高导致流程无法落地”，采用分阶段爬坡策略。

### 3.0 阶段化策略 (Phased Baseline)

#### Phase A：跑通基线（当前阶段，先稳定）

-   目标：流水线稳定产出 Lighthouse 报告，不因环境噪声（如安装态重定向）失败。
-   判定：以 `warn` 级断言为主，不阻断合并。
-   建议阈值（移动端中位数）：
	-   Performance >= 60
	-   Accessibility >= 80
	-   Best Practices >= 85
	-   SEO >= 90

#### Phase B：守住基线（短周期）

-   目标：先锁住 A11y / Best Practices / SEO，防止回退。
-   判定：
	-   Accessibility / Best Practices / SEO 进入 `error` 阻断。
	-   Performance 继续 `warn`，并逐步提升到 >= 60。

#### Phase C：红线门禁（目标态）

-   目标：核心页面四维度全部 >= 90，进入发布阻断门禁。
-   判定：四类评分均为 `error`，低于阈值即阻断发布。

### 3.1 分类得分红线 (Category Gates)

以下阈值适用于核心页面中位数结果（目标态，Phase C）：

| 维度 | 移动端硬门槛 | 桌面端硬门槛 |
| :--- | :--- | :--- |
| Performance | >= 90 | >= 90 |
| Accessibility | >= 90 | >= 90 |
| Best Practices | >= 90 | >= 90 |
| SEO | >= 90 | >= 90 |

任一页面任一维度低于阈值，视为红线触发，CI 失败。

### 3.2 核心 Web 指标红线 (CWV-Oriented Gates)

以下指标用于辅助定位和回归控制（以 Lighthouse 实验室数据为准）：

-   LCP <= 2.5s
-   CLS <= 0.10
-   TBT <= 200ms

若分类分数通过但关键指标持续超阈值（连续 2 次流水线），必须进入修复清单。

### 3.3 CWV 基线采集 (CWV Baseline Collection)

通过 `test:perf:cwv` 脚本建立可追溯的 CWV 基线，覆盖以下公开页：

| 页面 | 路由 | 说明 |
| :--- | :--- | :--- |
| 首页 | `/` | 文章卡片列表 |
| 文章详情 | `/posts/welcome-to-momei-demo` | 完整文章渲染 |
| 分类列表 | `/categories` | 分类聚合页 |
| 标签列表 | `/tags` | 标签聚合页 |
| 归档页 | `/archives` | 时间线归档 |

执行方式：

```bash
pnpm build && pnpm test:perf:cwv
```

输出 `.lighthouseci/cwv-baseline.json`，包含：
- 各页面 3 次采样的 LCP / CLS / TBT 中位数与 rating（good / needs-improvement / poor）
- Performance / Accessibility / Best Practices / SEO 四项分类得分
- 诊断指标（Total Byte Weight、DOM Size、Render Blocking Resources）

基线更新时机：
- 每阶段结束时作为收口动作更新一次。
- 核心页面布局或资源加载策略变更后必须重采。
- 优化前后必须记录对比数据（before / after）。

#### 3.3.1 CWV 回归门禁 (CWV Assert Gate)

`test:perf:cwv` 只负责采集；判定由 `--assert` 模式承担：

```bash
pnpm test:perf:cwv:gate    # 桌面：--mode=prod --assert，基线 .github/perf/cwv-baseline.json
pnpm test:perf:cwv:mobile  # 移动：同上 + --form-factor=mobile，基线 .github/perf/cwv-baseline.mobile.json
```

判定分两层，任一命中即 exit 1：

| 层级 | 规则 | 用途 |
| :--- | :--- | :--- |
| 绝对上限 | `max(固定上限, 登记基线 × 1.5)`，固定上限为 LCP 6000ms / CLS 0.30 / TBT 800ms | 拦截灾难性退化；随基线放大以吸收本机与 CI runner 之间 2–3 倍的水位差 |
| 相对回归 | 相对基线增长 > 25% 且超过噪声下限（LCP 300ms / CLS 0.02 / TBT 100ms）；基线本身低于 CLS 0.02 / TBT 100ms 时比例无统计意义，只用绝对上限 | 拦截可比较基线下的新增回归；小基数指标由绝对上限兜底 |

无基线时只用固定上限。固定上限取 "poor" 线的 1.3–1.5 倍，避免环境抖动误判。

**Lighthouse `performance` 分数**：门禁在 `lcp` / `cls` / `tbt` 之外同时校验 `performance` 分类分数——全局下限 40，首页环境豁免下限 35；相对登记基线下降超过 25% 且跌幅 > 8 分判红。

**首页环境豁免**：`home` 依赖外部统计脚本（`hm.baidu.com`），不可达时 LCP 会被外链挂起主导（2026-11-27 历史基线段曾处在该水位，见 [首页 CWV 门禁真实约束](../design/governance/2026-12-01-cwv-home-gate.md)）；因此 `home` 的 `lcp` / `cls` / `tbt` 三项登记为环境豁免（`CWV_ENVIRONMENT_EXEMPTIONS`），其真实约束由上面的 `performance` 分数承接。豁免只在 CLI 显式传入，纯函数默认不启用（fail-closed）。2026-12-30 D 已按当前 HEAD 真实重采桌面 / 移动基线（见 [CWV 基线重采记录](../design/governance/2026-12-30-cwv-baseline-refresh.md)，首页水位回落至 LCP 约 1.6s）；仍保留首页环境豁免与 `performance` 分数约束，外链不可达时应重采而非放宽门禁。

采集失败、指标缺失与空报告一律判失败（fail-closed），避免门禁在产物结构或 Chrome 不可用时静默通过。**不得**把 web.dev 的 "good" 线直接当门禁：历史本地基线段曾明显高于该线（2026-11-27 记录 LCP 3.9–13.9s、首页 CLS ≈ 0.24）；2026-12-30 重采后首页 LCP 约 1.6s / CLS 0.014，但本地环境仍可能波动，按 good 线直接判定仍会误伤环境抖动。

## 4. 资源预算标准 (Bundle & Asset Budgets)

### 4.1 JS/CSS 预算

-   核心页面首屏客户端 JS（gzip 合计，口径：Nuxt 客户端 manifest 的 `entrypoints` + `preload` JS 去重）：<= 310KB
-   单异步 Chunk（gzip，排除 admin 专属与共享 chunk）：<= 100KB
-   单共享 Chunk（gzip，被 >1 个模块导入、非入口 / 非运行时外壳 / 非 admin 专属）：<= 192KB
-   首屏关键 CSS（gzip）：<= 32KB
-   单 PR 首屏 JS 增量（gzip，对比登记基线）：<= 20KB

> 配额按实测留 **4–7% 余量**作为目标区间（低于下限时须先评估优化或登记保留理由；高于区间可随时收紧，无需等待下一阶段）。
>
> 以上数值与 `scripts/perf/check-bundle-budget.mjs` 的 `BUDGETS` 保持一致，是**唯一的门禁口径**；修改任一数值必须同步「脚本 `BUDGETS` / `.github/perf/bundle-baseline.json` / 本节」三处，并在最近一次重定标文档（[2026-11-27](../design/governance/2026-11-27-bundle-budget-recalibration.md) / [2026-12-01](../design/governance/2026-12-01-bundle-budget-evaluation.md) / [2026-12-17](../design/governance/2026-12-17-bundle-budget-recalibration.md)）留证，不得无实测依据地机械回落。
>
> - **首屏 JS 310KB**：口径为 Nuxt 客户端 manifest 的 `entrypoints` + `preload` JS 去重。当前实测 301,586 B（294.52KiB），余量 15,854 B / 5.0%。入口体积的主要构成是应用启动闭包（含 Nuxt 运行时、全局组件与插件），进一步收敛需要按需 hydration 或拆包预研，属独立性能目标（见 [长期主线 #8](../plan/backlog-long-term.md)）；入口构成与 Top 消费方见 [入口包体构成（2026-11-13）](../design/governance/2026-11-13-entry-bundle-composition.md)。
> - **异步与共享 Chunk**：`100KB` 约束单条懒加载路由包；`192KB` 约束被多个 chunk 共用的包。二者口径互斥——共享包不计入单异步 Chunk，避免共享包变大时被单路由包均值掩盖。当前实测最大异步 chunk 95,415 B（93.18KiB）、最大共享 chunk 188,207 B（183.80KiB，markdown-it 渲染栈）。
> - **关键 CSS 32KB**：入口 keyCss 实测 27,973 B（27.32KiB），余量约 17.1%；重定标依据见 [2026-12-17 包体预算重定标](../design/governance/2026-12-17-bundle-budget-recalibration.md)。MDI 图标仍必须扩充子集而不是回退到全量字体 CSS（见 [包体余量与 MDI CSS 子集化（2026-11-27）](../design/governance/2026-11-27-bundle-budget-mdi-subset.md)）。组件样式**随消费方 chunk 归属**——入口 `keyCss` 主要含基础层 `theme.css`、全局 token 桥接及被入口/全局壳预加载的共享组件样式（2026-12-17 起 Nuxt 4.7 构建将后者合并进入口样式），路由页消费的其余组件样式落对应路由 chunk。
>
> 配额来源、度量口径修正与历次回落见 [迁移方案 §8.4.1](../design/governance/2026-09-18-primevue-to-caomei-ui-migration-plan.md)、[质量门阈值重定标（2026-11-05）](../design/governance/2026-11-05-quality-gate-recalibration.md)、[包体二次收紧评估（2026-12-01）](../design/governance/2026-12-01-bundle-budget-evaluation.md) 与 [keyCss 重定标（2026-12-12）](../design/governance/2026-12-12-bundle-budget-recalibration.md)。

### 4.1.1 包体增量的归因纪律

-   把数值差异归因给某次依赖升级前，必须先做**新旧版本产物的字节级对照**（基础层同 sha256 即贡献 0）；仅凭「升级前后两次实测之差」会把跨批次累计差（token 桥接、样式新增等）算到单次升级头上。
-   对照时必须核对**基线采集时点**：历史回归记录中同名指标的旧数值是最佳时点证据（例：某次升级实测与更早批次记录完全一致，差值实为两次采集之间的累计增量）。
-   无法做字节级对照时，只写「量级一致 + 唯一可归因来源」，不做逐点因果断言；包体记账结论须能由留存产物复算。

### 4.2 变更预算

-   单个 PR 对核心页面首屏 JS 增量：<= 20KB（gzip）
-   若超过预算，必须在 PR 描述中给出收益说明与回滚预案。

### 4.3 MVP 执行策略 (Current Rollout)

当前阶段采用“先跑通、后收紧”的预算执行策略：

-   CI 在 `build` 后执行 `pnpm run test:perf:budget`，生成 `.lighthouseci/bundle-budget-report.json`。
-   MVP 阶段使用 `warn` 模式，不阻断合并，先建立稳定的预算观测能力。
-   报告通过 GitHub Actions Artifact 上传，供 PR 评审查看超预算项。
-   PR 场景会优先下载 `master` 分支最近一次成功构建产出的 `bundle-baseline-report` 作为增量基线。
-   `master` 推送时会同步上传最新 `bundle-baseline-report`，供后续 PR 增量对比。
-   当预算波动趋稳后，切换到 `pnpm run test:perf:budget:strict`（`error` 模式）进入阻断门禁。

## 5. 关键路径渲染标准 (Critical Path)

必须满足以下实践要求：

-   非关键脚本延迟加载（`defer`/动态导入），避免阻塞首屏渲染。
-   首屏图片优先优化尺寸与格式（`webp/avif`），非首屏图片默认懒加载。
-   避免在首屏同步执行高成本脚本（如大型第三方 SDK）。
-   路由级按需加载，避免将低频功能打入主包。

## 6. CI/CD 门禁策略 (Pipeline Policy)

-   Pull Request：执行核心页面 Lighthouse 审计；Phase A 以 `warn` 为主，Phase B/C 按阶段切换到阻断。
-   主分支发布前：执行完整审计（移动端 + 桌面端 + 预算检查）。
-   每周基线任务：生成趋势快照，识别“缓慢退化”而非仅检测“硬失败”。

## 7. 优化优先级与处置规则

发现性能问题时，按以下顺序处理：

1.  首屏阻塞资源（JS/CSS/字体）
2.  大体积依赖与重复依赖
3.  图片与富媒体资源
4.  次要交互与低频路由优化

涉及架构取舍时，使用规划评分矩阵评估：

$$Score = \frac{Value + Alignment}{Difficulty + Risk}$$

优先处理 Score > 1.5 的优化项。

## 9. 验收清单 (Acceptance Checklist)

-   核心页面 Lighthouse 四项分数均达到门槛。
-   关键指标（LCP/CLS/TBT）满足红线。
-   JS/CSS 与 PR 增量预算均满足约束。
-   CI 中存在可追溯审计记录（报告或日志）。

## 10. 事实源与边界 (Source & Scope)

### 10.1 唯一事实源
本文档是前端性能优化的权威规范，定义 Lighthouse 评分、核心 Web 指标和资源预算标准。

实际的性能测试脚本和预算检查逻辑位于：
- `scripts/perf/check-bundle-budget.mjs`: 资源预算检查脚本
- `scripts/perf/cwv-baseline.mjs`: CWV 基线采集脚本
- `package.json` 中的 `test:perf`、`test:perf:cwv`、`test:perf:budget`、`test:perf:budget:strict` 脚本

### 10.2 非目标内容
以下内容不属于本规范范围（但相关治理文档已覆盖）：
- **API 响应时间**: 属于后端性能范畴，不包含在前端 Lighthouse 审计中
- **服务端渲染 (SSR) 时间**: 属于服务端性能优化范畴
- **数据库查询性能**: 属于后端性能优化范畴，参考数据库规范
- **Nitro 服务端构建产物大小**: 属于服务端部署配置范畴
- **第三方 API 调用延迟**: 属于外部依赖性能范畴
- **Windows 本地 Dev / Build 性能**: 由 [windows-dev-build-performance-governance.md](../design/governance/windows-dev-build-performance-governance.md) 专项覆盖

### 10.3 与其他规范的关系
- **安全规范**: 性能优化不得牺牲安全控制（如禁用必要的 CSP）
- **开发规范**: 资源预算需与代码复杂度平衡，避免过度优化

## 11. 相关文档

-   [项目计划](../plan/roadmap.md)
-   [待办事项](../plan/todo.md)
-   [项目规划规范](./planning.md)
-   [开发规范](./development.md)
-   [测试规范](./testing.md)
-   [性能优化历史记录](../design/governance/performance-optimization-log.md)
