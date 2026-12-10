# 后台管理模块 (Admin Module)

## 1. 概述 (Overview)

本模块包含系统管理功能，仅供 `admin` 或 `author` (受限) 角色访问。包含用户管理、文章管理、分类/标签管理。

## 2. 管理员初始化逻辑 (Initialization Logic)

为了简化部署流程并确保安全性，系统采用以下管理员确权机制：

-   **安装向导 (Recommended)**: 系统首运行会进入[安装向导](./system#3-安装向导-installation-wizard)，在向导中直接创建首个超级管理员账号。
-   **首位自动提权 (Legacy/Fallback)**: 在未使用安装向导的情况下，若系统检测到数据库用户表为空，第一个成功登录/注册的账号将获得 `admin` 角色。
-   **环境变量手动提权**: 后续若需添加其他管理员，可通过修改环境变量 `ADMIN_USER_IDS`，填入对应用户的唯一 ID（Snowflake ID），并以逗号分隔。
-   **后台管理授权**: 已登录的管理员可以在“用户管理”页面手动调整其他用户的角色。

## 3. 页面设计 (UI Design) - /admin/

### 3.0 管理首页 (`/admin`)

-   **权限**: `admin` / `author`。
-   **定位**: 作为后台默认落点，提供第一轮内容运营洞察看板，不扩张为通用 BI 系统。
-   **筛选项**:
    -   时间窗口：`7 / 30 / 90` 天。
    -   内容语言：复用后台内容语言切换器。
    -   公开范围：`全部内容` / `仅公开内容`。
-   **指标口径**:
    -   阅读量、评论量、发文量均按“当前时间窗口 vs 前一等长窗口”对比展示。
    -   未指定内容语言时，多语言文章按当前 UI 语言 fallback 链选出的代表版本去重，避免同一翻译簇重复计数。
    -   `全部内容` 口径按 `publishedAt` 优先、缺失时回退 `createdAt`；`仅公开内容` 口径只统计 `status=published && visibility=public`。
    -   阅读量来自 `post_view_hourly` 的小时级事件聚合并按请求时区折叠自然日；评论量按 `Comment.createdAt` 聚合；发文量按 `publishedAt` 优先、缺失时回退 `createdAt`。
-   **排行**:
    -   热门文章：按当前时间窗口内的真实阅读事件优先、评论事件次级、标题稳定排序。
    -   热门标签 / 分类：聚合当前时间窗口内代表版本文章的真实阅读事件、评论事件与文章数。

### 3.1 用户管理页 (`/admin/users`)

-   **权限**: `admin` only.
-   **组件**:
    -   **DataTable**: 用户列 (带头像), 角色 Badge, 状态, 最后活跃.
    -   **Toolbar**: 搜索 (Name/Email), 筛选 (Role/Status), "新增用户" 按钮.
-   **操作**:
    -   编辑角色 (Set Role).
    -   封禁/解封 (Ban/Unban).
    -   会话管理 (Revoke Sessions).
    -   模拟登录 (Impersonate).
    -   删除用户.

### 3.2 文章管理页 (`/admin/posts`)

-   **权限**: `admin` (All), `author` (Own).
-   **列表列**: 标题, 作者, 状态 (Published/Draft/Pending), 分类, 时间, 浏览量.
-   **操作**: 新建, 编辑, 删除, 预览.
-   **状态流转约束**: 普通作者的 `published` / `scheduled` 请求统一转为 `pending` 审核；仅 `admin` 可直接发布或设置定时发布。作者不能通过定时任务绕过审核。

### 3.3 分类/标签管理 (`/admin/categories`, `/admin/tags`)

-   **权限**: `admin`.
-   **布局**: 树形表格 (分类) / 普通表格 (标签).
-   **功能**: 增删改查 (CRUD).

### 3.4 文章编辑器 (`/admin/posts/new`, `/admin/posts/:id`)

-   全屏编辑器, 支持 Markdown/富文本, 实时预览, 属性设置 (Slug, Category, Tags)。
-   **Demo 模式限制**: 禁止保存 (Save/Publish) 操作。

#### 3.4.1 当前实现边界 (2026-03)

-   当前后台 Markdown 编辑器统一通过 `components/admin/mavon-editor-client.client.vue`（保留组件名作为回滚面）加载 `CaomeiRichTextEditor`（内核 `md-editor-v3@7`）；`mavon-editor` 与旧 `utils/web/admin-markdown-editor.ts` 已于第九十阶段 90.5.2 移除。视觉基线、toolbar 映射与上传前缀等剩余边界见 [backlog #12](../../plan/backlog.md)。
-   当前共有 3 个直接消费场景：文章编辑页、营销活动内容表单、协议内容编辑表单。其中文章编辑页是最高风险入口，因为它同时叠加了自动保存、版本恢复、翻译工作流、语音输入和发布分发能力。

#### 3.4.2 编辑器接入现状与回归边界

-   **编辑器内核**: `CaomeiRichTextEditor`（`caomei-ui`，内核 `md-editor-v3@7` 显式注入 `:kernel`），包装组件 `components/admin/mavon-editor-client.client.vue` 仅保留文件名作为历史回滚面；`mavon-editor` 与 `utils/web/admin-markdown-editor.ts` 已于第九十阶段 90.5.2 移除。
-   **消费场景**: 文章编辑页、营销活动内容表单、协议内容编辑表单三处；文章页叠加自动保存、版本恢复、翻译工作流、语音输入与发布分发，是最高风险入口。
-   **契约**: 图片上传通过 `postId` 前缀与 `@img-add` 回填链路接线，不再依赖旧库实例方法 `$img2Url`；工具栏通过 `toolbar` 映射按场景裁剪。
-   **回归清单**: 首屏渲染与双向绑定无 SSR / 水合告警；工具栏核心动作（标题 / 粗体 / 列表 / 引用 / 链接 / 表格 / 预览切换）可用；双栏预览、全屏、阅读模式不遮挡右侧设置抽屉与历史面板；上传与拖拽回填不丢失存储路径治理；AI 标题、翻译、语音与正文互操作正常；营销与协议表单在暗色下无错位。
-   **剩余边界**: 视觉基线、toolbar 映射与上传前缀的后续观察见 [backlog #12](../../plan/backlog.md)。

## 4. 国际化设计 (Admin I18n Design)

### 4.1 UI 语言与内容语言分离 (Dual-I18n Strategy)

管理后台支持 **界面语言 (UI Locale)** 与 **内容语言 (Content Locale)** 的独立配置：

-   **界面语言 (UI Locale)**: 影响菜单、按钮、提示信息等系统文本。由 `nuxt-i18n` 全局管理。
-   **内容语言 (Content Locale)**: 影响文章、分类、标签列表的数据筛选，以及编辑器默认创建内容的语言属性。
-   **设计目的**: 允许管理员在习惯的语言环境下管理多种语言的内容（例如：在中文后台界面下编辑英文文章）。

### 4.2 实现方案

-   **状态管理**: 内容语言状态通过 URL 查询参数 (如 `?lang=en`) 或页面级持久化状态管理。
-   **筛选逻辑**:
    -   管理列表页顶部提供“内容语言”切换器，支持“全部”或特定语言。
    -   `useAdminList` 自动读取该状态并作为 `language` 参数发送给 API。
-   **聚合展示 (Aggregation Logic)**:
    -   通过 `?aggregate=true` 启用翻译簇聚合。
    -   **聚合主记录选择**:
        -   目前采用 `MIN(id)` 选择该簇下的第一个创建的版本作为主记录展示。
        -   _后续计划_: 引入优先级排序，优先匹配当前选中的“内容语言”。
-   **编辑器关联**:
    -   编辑现有文章时，自动锁定为该文章的语言。
    -   新建文章时，默认使用当前选中的“内容语言”。
    -   **多语言 Tabs**: 在分类/标签/文章编辑弹窗中，支持通过 Tabs 切换同一个 `translationId` 下的不同语言版本，实现一站式翻译。

## 5. 接口设计 (API Design)

### 5.1 用户管理 (Based on better-auth admin plugin)

-   查询: `authClient.admin.listUsers`
-   角色: `authClient.admin.setRole`
-   封禁: `authClient.admin.banUser` / `unbanUser`
-   密码: `authClient.admin.setUserPassword`
-   删除: `authClient.admin.removeUser`
-   会话: `authClient.admin.listUserSessions`, `revokeUserSession`
-   模拟: `authClient.admin.impersonateUser`

### 5.2 文章管理 (Write / Manage)

-   `GET /api/posts` (Manage Mode)
    -   **Query**: `scope=manage`, `status` (draft/pending...), `authorId`.
    -   **Logic**: 根据权限返回草稿或他人文章。
-   `POST /api/posts`: 创建文章.
-   `PUT /api/posts/:id`: 更新文章.
-   `DELETE /api/posts/:id`: 删除文章.
-   `PUT /api/posts/:id/status`: 快速改状态 `{ status: 'published' | ... }`.

### 5.3 分类与标签 (Management)

-   `POST /api/categories`, `PUT /api/categories/:id`, `DELETE ...`
-   `POST /api/tags`, `PUT /api/tags/:id`, `DELETE ...`

### 5.4 内容洞察 (Content Insights)

-   `GET /api/admin/content-insights`
    -   **Query**: `range=7|30|90`, `scope=all|public`, `contentLanguage`, `timezone`
    -   **Auth**: `admin` 查看全量内容，`author` 自动收敛为本人内容。
    -   **Response**: 返回窗口汇总指标、按请求时区折叠的 `summaries[].trend` 日趋势、热门文章 / 标签 / 分类排行，以及实际使用的时区与过滤口径。

### 5.5 内容洞察真实趋势实现（小时级稀疏聚合）

#### 5.5.1 准入结论

-   **结论**: 已按当前 P1 范围落地为小时级稀疏聚合方案。
-   **目标**: 将后台首页中的“阅读量趋势”升级为“最近 N 天真实新增阅读事件趋势”。
-   **约束**:
    -   必须兼容多时区展示，不能把单一服务器时区的自然日误当成所有用户的日界线。
    -   不引入逐次 pageview 明细表，避免零阅读日或高流量文章导致历史数据体量失控。
    -   继续复用现有 `pvCache` 批量写回链路，避免把高频读请求改回逐次写库。

#### 5.5.2 设计结论

-   **采用方案**: 小时级稀疏聚合表。
-   **核心思想**:
    -   写入层只记录“发生过阅读”的 UTC 小时桶，不为零阅读小时写记录。
    -   查询层按请求传入的时区，把 UTC 小时桶重新折叠为“用户视角下的自然日”趋势。
    -   公开趋势与全部内容趋势共享同一套阅读历史表，公开状态过滤在查询文章范围时完成，而不是复制一份公开专用历史。

#### 5.5.3 数据模型

-   **新增实体建议**: `server/entities/post-view-hourly.ts`
-   **建议表名**: `post_view_hourly`
-   **字段建议**:
    -   `id`: 复用基础实体 Snowflake 主键。
    -   `postId`: 文章 ID，非空，索引。
    -   `bucketHourUtc`: UTC 小时桶起始时间，例如 `2026-04-18T10:00:00.000Z`，非空，索引。
    -   `views`: 当前小时桶累计阅读数，非空，默认 `0`。
    -   `createdAt` / `updatedAt`: 复用基础实体时间列。
-   **唯一约束建议**:
    -   `(postId, bucketHourUtc)` 唯一，确保 flush 时可以安全 upsert / increment。
-   **索引建议**:
    -   `(postId, bucketHourUtc)` 唯一索引。
    -   `(bucketHourUtc)` 普通索引，用于全局范围趋势查询。
-   **不建议新增字段**:
    -   不存 `timezone`，因为时区只是查询时的折叠视角，不是事件事实。
    -   不存 `date_local` / `hour_local`，避免同一事实在多时区下重复膨胀。

#### 5.5.4 写入链路设计

-   **现状**:
    -   `server/api/posts/[id]/views.post.ts` 调用 `server/utils/pv-cache.ts` 记录阅读。
    -   `pvCache.flush()` 当前会同时把聚合后的增量写回 `Post.views` 与 `post_view_hourly`。
-   **当前写入口径**:
    -   `record(postId)` 默认仍然只做内存 / Redis 缓冲；仅在无 Redis 的 serverless 回退分支里，会直接事务写入 `Post.views` 与 `post_view_hourly` 以避免丢数。
    -   `flush()` 在拿到待刷入增量后，同时完成两件事：
        -   `Post.views += count`
        -   `post_view_hourly(postId, bucketHourUtc).views += count`
-   **关键改造点**:
    -   `pvCache` 当前只按 `postId -> count` 聚合，需要升级为按 `(postId, bucketHourUtc) -> count` 聚合。
    -   Redis key 也从 `buf:${postId}` 升级为 `buf:${bucketHourUtc}:${postId}` 或等价可拆分结构。
    -   flush 时建议先按小时桶聚合，再批量 upsert，避免同一轮 flush 内重复命中相同行。
-   **时间桶口径**:
    -   统一使用 `dayjs().utc().startOf('hour')` 作为事实桶。
    -   无论请求来自哪个用户时区，写入都只认 UTC 小时桶，展示时再折叠。

#### 5.5.5 查询与展示设计

-   **读取范围**:
    -   `7 / 30 / 90` 天趋势查询时，先把用户请求时区对应的自然日窗口转换为 UTC 边界。
    -   从 `post_view_hourly` 中查询该 UTC 范围内的小时桶，再按目标时区折叠成天。
-   **折叠逻辑**:
    -   例：用户时区为 `Asia/Tokyo`，则 `2026-04-18 00:00~23:59 JST` 会映射到一段 UTC 小时区间；服务端聚合时用同一时区把每个 `bucketHourUtc` 转回本地日期后求和。
    -   缺失的天在 API 层补 `0`，而不是落库存零值行。
-   **排行逻辑**:
    -   热门文章 / 标签 / 分类的“趋势窗口阅读量”当前已改为聚合 `post_view_hourly` 在窗口内的新增值，而不是继续使用 `Post.views` 总量。
    -   当前接口中的排行数值默认表示所选窗口内的新增事件值。
-   **评论趋势**:
    -   评论已有 `createdAt`，优先直接按 `Comment.createdAt` 聚合，不新增评论历史表。
    -   若后续要支持“评论被删除 / 审核状态变化”带来的回放一致性，再单独评估评论小时聚合表。

#### 5.5.6 性能与数据量控制

-   **稀疏存储**:
    -   只有发生阅读的小时才写行；零阅读小时不落库。
    -   即使 90 天窗口要展示 90 个自然日，存储层也不需要 90 * 24 个固定桶。
-   **写放大控制**:
    -   继续通过 `pvCache` 合并同一小时同一文章的增量，再统一 flush。
    -   若单篇文章在一小时内有大量访问，最终只会形成一条小时桶 upsert，而不是 N 次插入。
-   **查询体量控制**:
    -   后台首页默认只查最近 `90` 天内的小时桶，避免无界扫描。
    -   可先按文章范围过滤，再关联 `post_view_hourly` 聚合，减少无关小时桶读取。
-   **归档策略（可选）**:
    -   第一阶段不强制做归档或降采样。
    -   若后续数据量增长明显，可新增离线任务把超过 `180` 或 `365` 天的小时桶汇总进日表，再删除旧小时桶。

#### 5.5.7 受影响文件清单

-   `server/entities/post-view-hourly.ts`: 新增小时级阅读聚合实体。
-   `server/utils/pv-cache.ts`: 将缓存键从单 `postId` 升级为 `(postId, bucketHourUtc)` 聚合，并在 flush 时同时写总量与小时桶。
-   `server/plugins/pv-flush.ts`: flush 调度逻辑可保持不变，但要复用新的小时桶写入实现。
-   `server/api/admin/content-insights.get.ts`: 查询真实趋势时改读 `post_view_hourly`。
-   `server/utils/admin-content-insights.ts`: 新增趋势序列聚合逻辑，并把阅读指标从累计总量拆成 `totalViews` 与 `windowViews` 的清晰口径。
-   `types/admin-content-insights.ts`: 响应结构需要新增 `dailyViewTrend` 或等价趋势字段。
-   `server/api/posts/[id]/views.post.ts`: 保持请求路径不变，但返回值说明仍是“当前累计阅读数估计值”。
-   `docs/design/modules/admin.md`：同步真实趋势设计口径；若后续存在专项治理或阶段任务，再分别落到 `docs/design/governance/` 与 `docs/plan/todo.md`。

#### 5.5.8 风险与回退

-   **风险 1**: 若直接把当前 `pvCache` 的 key 结构改掉，Redis 中旧格式缓冲值可能残留，需要设计一次兼容读取或清理窗口。
-   **风险 2**: 后台首页若同时查文章、标签、分类和小时趋势，查询复杂度会上升，需要优先控制 90 天范围和文章集大小。
-   **风险 3**: 若先做“小时桶趋势”但 UI 文案仍写“阅读量”，用户可能混淆新增阅读与总阅读，需要同步文案说明。
-   **回退策略**:
    -   若小时级趋势链路未通过验证，可继续保留第一版 `Post.views` 累计口径，不影响现有看板可用性。
    -   `Post.views` 总量字段继续作为权威累计值，不因趋势表失败而回退整条阅读计数链路。
