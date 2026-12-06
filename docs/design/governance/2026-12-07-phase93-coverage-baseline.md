# 第九十三阶段 93.4 覆盖率基线与补测记录

> 记录日期：2026-12-07。范围：93.4.1（基线复算与模块选择）、93.4.2（失败 / 边界补测）。

## 93.4.1 基线复算

干净全量 `pnpm test:coverage`（703 文件 / 6,706 例，1 跳过，EXIT 0）在 93.2 收口后复算：

| 指标 | 补测前 | 补测后 | 目标 | 结论 |
| :--- | :--- | :--- | :--- | :--- |
| statements | 90.42%（36,959 / 40,874） | **90.71%**（37,080 / 40,874） | ≥90.54% | 达成 |
| functions | 87.94%（8,295 / 9,432） | **88.31%**（8,330 / 9,432） | ≥88.3% | 达成 |
| branches | 80.60%（22,682 / 28,139） | **80.77%**（22,730 / 28,139） | ≥81.0%（备选） | 未采用备选 |
| lines | 90.55% | **90.84%** | — | — |

functions 相对 92.3 基线 +0.34pp（+35 函数），达到阶段目标；采用 functions 口径，不追 branches 备选。

## 模块选择与风险断言计划

按「未覆盖函数集中 + 失败 / 边界优先」选择 6 个模块：

| 模块 | 补测前 | 补测后 | 断言计划与风险 |
| :--- | :--- | :--- | :--- |
| `components/admin/admin-taxonomy-page.vue` | 67 / 102（65.7%） | **81 / 102（79.4%）** | 编辑 / 缺失翻译 / 草稿 / 候选打开、校验失败、新增与更新分组、删除成功与失败、父级与翻译簇归一；防止多语言表单与删除确认静默回归 |
| `composables/use-creator-stats-page.ts` | 0 / 5（0%） | **5 / 5（100%）** | 挂载默认范围、切换范围重载、loading 生命周期、请求失败复位；防止统计页空数据与错误态卡死 |
| `composables/use-installation-wizard.ts` | 14 / 20（70%） | **20 / 20（100%）** | 安装状态回填、已安装跳转、初始化 / 站点 / 管理员 / 收尾成功与失败、扩展配置失败仍推进预览；防止安装向导卡步与 ENV 回填丢失 |
| `composables/use-notifications.ts` | 32 / 37（86.5%） | **34 / 37（91.9%）** | 浏览器推送授权 / 拒绝、订阅同步与取消、权限变化监听、未登录不拉取；防止推送订阅残留与未授权请求 |
| `components/admin/posts/post-editor-settings.vue` | 12 / 38（31.6%） | **16 / 38（42.1%）** | 标签 / 翻译簇 / 可见性归一、导出前置条件、清标签二次确认；防止空串翻译簇与误清空 |
| `components/admin/posts/post-editor-header.vue` | 49 / 78（62.8%） | **52 / 78（66.7%）** | 写作风格弹出与四类命令、编辑器焦点记忆、未保存内容拦截翻译徽标；防止 AI 写作入口与翻译切换丢焦点 |

## 93.4.2 补测结果

- 新增 / 扩展测试：
  - `tests/composables/use-creator-stats-page.test.ts`（4 例）
  - `tests/composables/use-installation-wizard.test.ts`（5 例）
  - `tests/composables/use-notifications.test.ts`（4 例）
  - `components/admin/admin-taxonomy-page.test.ts`（+8 例，共 26 例）
  - `components/admin/posts/post-editor-settings.test.ts`（+2 例，共 4 例）
  - `components/admin/posts/post-editor-header.test.ts`（+2 例，共 12 例）
- 干净全量 `pnpm test:coverage` EXIT 0；functions **88.31%** 达成，statements 90.71% 不低于 90.54%。
- 未新增 `.skip`、`c8 ignore` 或阈值放宽；未补恒真断言或纯视觉噪声。

## 未覆盖边界

- branches 备选目标 81.0% 未采用（当前 80.77%）。
- 组件模板内的大量匿名事件回调仍依赖真实子组件交互，本轮只覆盖可从组件实例触发的处理函数。
- 覆盖率以本机干净全量同源复算为准，CI Coverage 回执用于确认。
