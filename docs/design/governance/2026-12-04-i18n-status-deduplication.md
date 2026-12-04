# 国际化状态文案去重与静态映射（2026-12-04）

第九十二阶段条目 92.4.1 的事实源。基线为 91.4 收口后的 56 组 / 131 keys（25 组跨模块），本批收敛到 **48 组 / 107 keys（17 组跨模块）**，重复组 −8、跨模块组 −8，均达到“≥8 组或 ≥6 组跨模块”的验收线。

## 1. 收敛范围

只处理五语取值完全一致、且属于同一“状态标签”语义的跨模块组；不合并同名不同义的业务对象文案。

| 语义 | 合并到 | 删除的重复 key |
| :--- | :--- | :--- |
| 草稿 | `common.status.draft` | `admin-ad` 广告活动、`admin-friend-links` 友链、`admin-marketing` 推送 |
| 待审核 | `common.status.pending` | `admin-taxonomy` 评论、`admin-friend-links` 申请、`admin-submissions` 投稿 |
| 已完成 | `common.status.completed`（新增） | `admin-ai` 任务、`admin-link-governance` 报告、`admin-marketing` 推送、`admin-posts` 翻译字段 |
| 失败 | `common.status.failed`（新增） | `admin-link-governance` 报告 / 摘要、`admin-notifications` 投递、`admin-posts` 翻译字段 |
| 已发布 | `common.status.published` | `admin-taxonomy` 评论 |
| 成功 | `common.success` | `admin-notifications` 投递 |
| 启用 / 进行中 | `common.status.active`（新增） | `admin-external-links`、`admin-friend-links` |
| 已拒绝 | `pages.admin.submissions.status_rejected` | `admin-friend-links` 申请 |

## 2. 动态拼接改为静态映射

以下位置原先把状态值直接拼进 key，删除重复 key 后会得到 raw key；本批改为显式映射表：

| 位置 | 映射 |
| :--- | :--- |
| `pages/admin/friend-links/index.vue` | `friendLinkStatusLabelKeyMap`（draft → common，active → common，inactive 保留） |
| `components/admin/marketing-campaign-list.vue` | `campaignStatusLabelKeyMap`（draft / completed → common，其余保留） |
| `pages/admin/migrations/link-governance.vue` | `linkGovernanceStatusLabelKeyMap`（completed / failed → common） |
| `components/admin/posts/post-translation-workflow-dialog.vue` | `fieldStatusLabelKeyMap`（completed / failed → common） |
| `components/admin/settings/notification-delivery-log-list.vue` | `deliveryStatusLabelKeyMap`（success → `common.success`，failed → common） |
| `components/admin/ai/task-list.vue` | `aiTaskStatusLabelKeyMap`（completed → common） |
| `pages/admin/submissions/index.vue` | `submissionStatusLabelKeyMap`（pending → common） |
| `pages/admin/comments/index.vue` | `commentStatusLabelKeyMap`（pending / published → common） |

映射未覆盖的值回落到原状态字符串，保持“未知状态不显示 raw i18n key”的既有行为。

## 3. 边界与不合并项

- `admin-marketing.status.failed`（发送失败）与 `admin-link-governance` 的“失败”文案不同，保留。
- `admin-friend-links.application_statuses.rejected`（已拒绝）与 `common.status.rejected`（已退回）语义不同，合并到投稿的“已拒绝”而非 common。
- 宿主模块内的对象语义（如 email template `headerIcon`、settings `site_name`）不在本批范围，留待后续按 allowlist 理由逐条判定。

## 4. 验证

| 检查 | 结果 |
| :--- | :--- |
| `pnpm i18n:audit:duplicates` | 48 组 / 107 keys / 17 组跨模块 |
| `pnpm i18n:audit:duplicates:gate` | Pass（allowlist 覆盖完整，无 stale） |
| `pnpm i18n:audit:missing` | 0 missing |
| `pnpm i18n:check-sync` | 五语 parity 通过 |
| `pnpm lint:i18n` | EXIT 0 |
| 受影响 9 个测试文件 | 99 例通过 |
| `pnpm typecheck` / `pnpm lint` | EXIT 0 / 0 error |

## 5. allowlist 变更

`scripts/i18n/duplicate-group-allowlist.json` 删除 8 条已收敛组，summary 更新为 48 组；其余 48 条保留原 reason 与 `reviewAt`。后续复核仍按 [i18n 字段治理 §5.4](./i18n-field-governance.md#54-重复组-allowlist-复核口径) 回源码核对。

## 6. 回滚

- 恢复被删除的 locale key 与 allowlist 条目，并把静态映射表改回模板拼接即可；不涉及数据或接口。
- 若某个状态标签出现语义回归，优先回退该模块的映射行与该组 locale key，不整体回退本批。
