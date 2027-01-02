# momei

## [1.35.1](https://github.com/CaoMeiYouRen/momei/compare/v1.35.0...v1.35.1) (2027-01-02)


### 🐛 Bug 修复

* **a11y:** 补齐反馈入口与主题预设选择器的可访问名称 ([cc2b355](https://github.com/CaoMeiYouRen/momei/commit/cc2b355))
* **ci:** 修正 Playwright 就绪探针避免预热空首页缓存 ([ab6696c](https://github.com/CaoMeiYouRen/momei/commit/ab6696c))
* **deps:** 升级 js-yaml 4.x 至 4.3.3 并统一 ws 至 8.23.4 ([47bd0b4](https://github.com/CaoMeiYouRen/momei/commit/47bd0b4))
* **deps:** 升级 tar override 并移除未使用的 html-minifier ([c7ed4e0](https://github.com/CaoMeiYouRen/momei/commit/c7ed4e0))
* **deps:** 同步 diff override 与锁文件至 10.0.1 ([9f5a4f6](https://github.com/CaoMeiYouRen/momei/commit/9f5a4f6))
* **deps:** 定向升级 parse5 至 8.1.1 修复 GHSA-wp8c-jm64-5g84 ([02e74cc](https://github.com/CaoMeiYouRen/momei/commit/02e74cc))
* **deps:** 抬升 minimatch 11.x override 至 ^11.0.25 修复 DoS 告警 ([370587e](https://github.com/CaoMeiYouRen/momei/commit/370587e))
* **deps:** 迁移子包至 ESLint 10 与 eslint-config-cmyr 3.0.0 ([f6a9e87](https://github.com/CaoMeiYouRen/momei/commit/f6a9e87))
* **security:** 对齐 domutils 豁免版本与分类 ([3fdc59b](https://github.com/CaoMeiYouRen/momei/commit/3fdc59b))
* **security:** 对齐 domutils 豁免版本至 2.8.0 ([287550f](https://github.com/CaoMeiYouRen/momei/commit/287550f))
* **test:** 遮蔽页脚动态年份以稳定跨年视觉基线 ([af8a1b6](https://github.com/CaoMeiYouRen/momei/commit/af8a1b6))
* **ui:** 为首页文章卡片阅读更多链接补充文章标题上下文 ([de801d0](https://github.com/CaoMeiYouRen/momei/commit/de801d0))


### 📦 代码重构

* **comments:** 清理首批复述与 TODO 注释并补契约注释 ([5d3dc88](https://github.com/CaoMeiYouRen/momei/commit/5d3dc88))

# [1.35.0](https://github.com/CaoMeiYouRen/momei/compare/v1.34.0...v1.35.0) (2026-12-17)


### ⚡ 性能优化

* **budget:** 重定标 keyCss 到 32KB 并记录样式合并归因 ([e84e3e1](https://github.com/CaoMeiYouRen/momei/commit/e84e3e1))


### ✨ 新功能

* **admin:** 回迁 DataTable 表级 header 并对齐文章列表选择列宽 ([911e668](https://github.com/CaoMeiYouRen/momei/commit/911e668))
* **admin:** 服务端排序表格显式声明 manualSorting ([17319f4](https://github.com/CaoMeiYouRen/momei/commit/17319f4))
* **avatar:** 对齐 caomei-ui 1.7.0 xlarge 档位与图片属性透传 ([5782567](https://github.com/CaoMeiYouRen/momei/commit/5782567))


### 🐛 Bug 修复

* **asr:** 修复 CONNECTING 阶段 stop 导致 connect 悬挂 ([3010a0a](https://github.com/CaoMeiYouRen/momei/commit/3010a0a))
* **ci:** 受控忽略 glob 14 跨主版本安全更新 ([eedb3d1](https://github.com/CaoMeiYouRen/momei/commit/eedb3d1))
* **deps:** 升级 vite 至 8.1.7 修复 GHSA-p4f5-76q4-ffq7 ([51ba8d4](https://github.com/CaoMeiYouRen/momei/commit/51ba8d4))
* **deps:** 强制 css-what 升至 8.1.0 修复安全告警 ([a0ecd6c](https://github.com/CaoMeiYouRen/momei/commit/a0ecd6c))
* **editor:** 恢复预览代码组标题并统一代码块结构 ([21ab05f](https://github.com/CaoMeiYouRen/momei/commit/21ab05f))
* **editor:** 预览复用正文渲染管线并修复公式裁剪 ([5b2753f](https://github.com/CaoMeiYouRen/momei/commit/5b2753f))
* **editor:** 预览沿用站点 HTML 清洗以保留代码组标题 ([c6e4e38](https://github.com/CaoMeiYouRen/momei/commit/c6e4e38))
* **lint:** 适配 typescript-eslint 8.76 与 eslint-config-cmyr 2.4.0 ([459309f](https://github.com/CaoMeiYouRen/momei/commit/459309f)), closes [#262](https://github.com/CaoMeiYouRen/momei/issues/262)
* **nuxt:** 适配 Nuxt 4.7 测试环境并修复 vue-tsc 可空绑定 ([2377f9e](https://github.com/CaoMeiYouRen/momei/commit/2377f9e))
* **security:** 加固出站请求的 IP 地址私网判定 ([2329d67](https://github.com/CaoMeiYouRen/momei/commit/2329d67))
* **sentry:** 下调追踪采样并过滤高频噪声 span ([98d117e](https://github.com/CaoMeiYouRen/momei/commit/98d117e))
* **ui:** 优化分发预览封面、源码面板与音频大小输入 ([202c436](https://github.com/CaoMeiYouRen/momei/commit/202c436))
* **ui:** 修复嵌套浮层层级并补齐回归用例 ([f69f7a3](https://github.com/CaoMeiYouRen/momei/commit/f69f7a3))
* **ui:** 加宽语音输入浮层并修复 AI 审校角标遮挡 ([ca5d498](https://github.com/CaoMeiYouRen/momei/commit/ca5d498))
* **ui:** 回退 feedback 字号替换并修复文档链接 ([f1250d3](https://github.com/CaoMeiYouRen/momei/commit/f1250d3))
* **visual:** 同步 98.3 视觉基线与文档镜像 ([f867a8c](https://github.com/CaoMeiYouRen/momei/commit/f867a8c))


### 📦 代码重构

* **admin:** 列最小宽改用 DataTable 列级 minWidth ([5cbbfeb](https://github.com/CaoMeiYouRen/momei/commit/5cbbfeb))
* **api:** 将 zod 校验选项 message 迁移为 error ([43c49d8](https://github.com/CaoMeiYouRen/momei/commit/43c49d8))
* **eslint:** 清零动态删除与多余类型参数生产命中 ([1b0df07](https://github.com/CaoMeiYouRen/momei/commit/1b0df07))
* **i18n:** 合并版权声明标题字段 ([5d33e63](https://github.com/CaoMeiYouRen/momei/commit/5d33e63))
* **i18n:** 收敛 AI 严重度与封面标签 ([c07d124](https://github.com/CaoMeiYouRen/momei/commit/c07d124))
* **i18n:** 收敛 AI 告警用量文案 ([7dc40c9](https://github.com/CaoMeiYouRen/momei/commit/7dc40c9))
* **i18n:** 收敛后台 AI 服务标题 ([ad82063](https://github.com/CaoMeiYouRen/momei/commit/ad82063))
* **i18n:** 收敛广告模块校验文案 ([a4a9da5](https://github.com/CaoMeiYouRen/momei/commit/a4a9da5))
* **i18n:** 收敛通知投递类型文案 ([84a5861](https://github.com/CaoMeiYouRen/momei/commit/84a5861))
* **schemas:** 将 zod 校验选项 message 迁移为 error ([e467b7d](https://github.com/CaoMeiYouRen/momei/commit/e467b7d))

# [1.34.0](https://github.com/CaoMeiYouRen/momei/compare/v1.33.0...v1.34.0) (2026-12-12)


### ⚡ 性能优化

* **budget:** 重定标 keyCss 到 24KB 以解除 Release 阻断 ([6599385](https://github.com/CaoMeiYouRen/momei/commit/6599385)), closes [#8](https://github.com/CaoMeiYouRen/momei/issues/8)
* **home:** 修复首屏 CLS 并校正 CWV 演示采集口径 ([f7a7805](https://github.com/CaoMeiYouRen/momei/commit/f7a7805))
* **nitro:** 预压缩静态资源以收敛首屏 LCP ([e618e30](https://github.com/CaoMeiYouRen/momei/commit/e618e30))


### ✨ 新功能

* **docs:** 行数门禁覆盖规划、设计、规范与指南全量文档 ([8ec0c19](https://github.com/CaoMeiYouRen/momei/commit/8ec0c19))
* **governance:** 新增管理端表单对齐扫描并登记候选 ([ce741e9](https://github.com/CaoMeiYouRen/momei/commit/ce741e9)), closes [#11](https://github.com/CaoMeiYouRen/momei/issues/11)
* **governance:** 治理目录索引升为阻断门禁并补录 5 份文档 ([fe58763](https://github.com/CaoMeiYouRen/momei/commit/fe58763))
* **settings:** 分类与标签订阅区限高滚动 ([039ffe6](https://github.com/CaoMeiYouRen/momei/commit/039ffe6))
* **settings:** 分类与标签订阅支持搜索筛选 ([70ba1d7](https://github.com/CaoMeiYouRen/momei/commit/70ba1d7))
* **settings:** 头像支持点击放大预览 ([1e10d82](https://github.com/CaoMeiYouRen/momei/commit/1e10d82))


### 🐛 Bug 修复

* **a11y:** 提高片段采集焦点环对比度 ([33c056b](https://github.com/CaoMeiYouRen/momei/commit/33c056b))
* **admin:** 圆角大小改用 InputGroup 组合 ([0fb6ef8](https://github.com/CaoMeiYouRen/momei/commit/0fb6ef8))
* **admin:** 对齐通知投递审计的筛选表单宽度 ([c6c77b7](https://github.com/CaoMeiYouRen/momei/commit/c6c77b7))
* **admin:** 社交/打赏平台弹窗表单控件等宽 ([5a3fb29](https://github.com/CaoMeiYouRen/momei/commit/5a3fb29))
* **admin:** 预览复用正文排版并统一设置栏控件宽度 ([99ca43a](https://github.com/CaoMeiYouRen/momei/commit/99ca43a))
* **deps:** 回退 @nuxtjs/i18n 至 10.7.x 以恢复 i18n 单测 ([6a69972](https://github.com/CaoMeiYouRen/momei/commit/6a69972))
* **docs:** 注释避免 TODO-to-Issue 触发词 ([ce75fc6](https://github.com/CaoMeiYouRen/momei/commit/ce75fc6))
* **editor:** 修复文章编辑器顶栏在 1440 下的横向溢出 ([62e6049](https://github.com/CaoMeiYouRen/momei/commit/62e6049))
* **editor:** 预览复用正文渲染管线与排版 ([4f1df8c](https://github.com/CaoMeiYouRen/momei/commit/4f1df8c))
* **editor:** 默认展示 Markdown 长 URL 完整地址 ([6c71f06](https://github.com/CaoMeiYouRen/momei/commit/6c71f06))
* **layout:** 页面根节点占满内容列宽 ([01bcaa3](https://github.com/CaoMeiYouRen/momei/commit/01bcaa3))
* **lint:** 修正失效的 eslint-disable 落点并移除多余可选链 ([070905a](https://github.com/CaoMeiYouRen/momei/commit/070905a))
* **notifications:** 顶栏通知只保留近期条目并限制条数 ([5080142](https://github.com/CaoMeiYouRen/momei/commit/5080142))
* **post:** 正文与摘要占满可用列宽 ([cd7a146](https://github.com/CaoMeiYouRen/momei/commit/cd7a146))
* **post:** 草稿状态提示只保留一个警告图标 ([bdb25cf](https://github.com/CaoMeiYouRen/momei/commit/bdb25cf))
* **styles:** 协议弹窗字段铺满并清零表单扫描候选 ([64422e4](https://github.com/CaoMeiYouRen/momei/commit/64422e4)), closes [#11](https://github.com/CaoMeiYouRen/momei/issues/11)
* **styles:** 表单字段内控件统一铺满 ([4c3da87](https://github.com/CaoMeiYouRen/momei/commit/4c3da87))
* **styles:** 输入组合内图标按钮补边框并扩展字段容器 ([fdce202](https://github.com/CaoMeiYouRen/momei/commit/fdce202))
* **test:** 通知用例改用近期时间戳以匹配保留期过滤 ([62d299a](https://github.com/CaoMeiYouRen/momei/commit/62d299a))
* **types:** 补齐 AI 与版本服务显式类型导入 ([039693c](https://github.com/CaoMeiYouRen/momei/commit/039693c))
* **ui:** 输入组合的图标按钮改用 secondary 变体 ([63cac2d](https://github.com/CaoMeiYouRen/momei/commit/63cac2d))
* **visual:** 首页 parity 在空列表时刷新重试 ([3b58eb5](https://github.com/CaoMeiYouRen/momei/commit/3b58eb5))
* **visual:** 首页 parity 等待 latest 数据就绪 ([b7ac5e3](https://github.com/CaoMeiYouRen/momei/commit/b7ac5e3))


### 📦 代码重构

* **editor:** 重命名 linkShortener 配置 helper ([5f3e0c9](https://github.com/CaoMeiYouRen/momei/commit/5f3e0c9))
* **i18n:** 收敛 8 组重复文案并复用既有 key ([256c9a6](https://github.com/CaoMeiYouRen/momei/commit/256c9a6))
* **types:** 收口断言面外 3 命中与 lib 类型余量 ([affa991](https://github.com/CaoMeiYouRen/momei/commit/affa991))
* **types:** 清零 typed 五目录 no-unsafe-return ([3cca2ad](https://github.com/CaoMeiYouRen/momei/commit/3cca2ad))
* **types:** 清零 utils/web 与 lib 的导出边界类型 ([deb3a8b](https://github.com/CaoMeiYouRen/momei/commit/deb3a8b))
* **types:** 补全服务端五目录导出边界类型 ([d5fa89f](https://github.com/CaoMeiYouRen/momei/commit/d5fa89f))
* 收口 93.2 规则债与 93.4 覆盖率 ([#1146](https://github.com/CaoMeiYouRen/momei/issues/1146)) ([4e3919a](https://github.com/CaoMeiYouRen/momei/commit/4e3919a)), closes [#262](https://github.com/CaoMeiYouRen/momei/issues/262)

# [1.33.0](https://github.com/CaoMeiYouRen/momei/compare/v1.32.0...v1.33.0) (2026-12-05)


### ⚡ 性能优化

* **post:** 对文章页评论与分享组件启用按需 hydration ([59e916f](https://github.com/CaoMeiYouRen/momei/commit/59e916f))


### ✨ 新功能

* **admin:** 管理端富文本编辑器切换为 CaomeiRichTextEditor（90.5 进行中） ([590e6ac](https://github.com/CaoMeiYouRen/momei/commit/590e6ac))
* **admin:** 补齐编辑器 toolbar 映射与文章上传前缀 ([bd55279](https://github.com/CaoMeiYouRen/momei/commit/bd55279))


### 🐛 Bug 修复

* **a11y:** 恢复焦点环并补齐折叠与版本选择的键盘语义 ([a8b8682](https://github.com/CaoMeiYouRen/momei/commit/a8b8682))
* **deps:** 升级 vue-i18n 至 11.4.25 修复 GHSA-9qc3-h48f-7h96 ([d808034](https://github.com/CaoMeiYouRen/momei/commit/d808034))
* **deps:** 扩展 glob 安全地板守卫并保持 rimraf 7.2.3 ([82b589d](https://github.com/CaoMeiYouRen/momei/commit/82b589d))
* **deps:** 抬升 glob 定向 overrides 修复 GHSA-qxr8-q827-836c ([03507c3](https://github.com/CaoMeiYouRen/momei/commit/03507c3))
* **governance:** 补齐 restrict-template 选项并清零 strict 命中 ([71890fb](https://github.com/CaoMeiYouRen/momei/commit/71890fb))
* **home:** 消除首页首屏 hydration mismatch ([026be6b](https://github.com/CaoMeiYouRen/momei/commit/026be6b))
* **lint:** 修正 useAppFetch 返回类型与 canvas 测试类型 ([259f704](https://github.com/CaoMeiYouRen/momei/commit/259f704))
* **lint:** 收敛 92.2/92.3 改动后的 lint 警告 ([bb03bd6](https://github.com/CaoMeiYouRen/momei/commit/bb03bd6))
* **scripts:** 收敛回归窗口判据并拦截 todo-to-issue 误报 ([3ef0ac4](https://github.com/CaoMeiYouRen/momei/commit/3ef0ac4)), closes [#1137](https://github.com/CaoMeiYouRen/momei/issues/1137)
* **test:** 视觉层仅按 chromium 判断浏览器并限制 with-deps 安装超时 ([788f192](https://github.com/CaoMeiYouRen/momei/commit/788f192))
* **ui:** 修复管理端暗色 hero 与强调色文本对比度 ([4d4988f](https://github.com/CaoMeiYouRen/momei/commit/4d4988f))
* **ui:** 收敛阅读宽度并补空态与表格标题省略 ([7387725](https://github.com/CaoMeiYouRen/momei/commit/7387725))


### 📦 代码重构

* **api:** 清零 admin 路由 no-unnecessary-condition（第 10 批） ([ea132d3](https://github.com/CaoMeiYouRen/momei/commit/ea132d3))
* **api:** 清零 posts 路由 no-unnecessary-condition（第 11 批） ([78f3e44](https://github.com/CaoMeiYouRen/momei/commit/78f3e44))
* **api:** 清零其余路由 no-unnecessary-condition（第 12 批） ([64a3a6a](https://github.com/CaoMeiYouRen/momei/commit/64a3a6a))
* **composables:** 按运行期契约恢复防御并清零 no-unnecessary-condition ([f21c5b3](https://github.com/CaoMeiYouRen/momei/commit/f21c5b3))
* **composables:** 清零 explicit-module-boundary-types 切片 3 ([28690e1](https://github.com/CaoMeiYouRen/momei/commit/28690e1))
* **composables:** 清零分类/主题/上传 no-unnecessary-condition（第 15 批） ([30e4839](https://github.com/CaoMeiYouRen/momei/commit/30e4839))
* **composables:** 清零文章编辑器 no-unnecessary-condition（第 13 批） ([7be4515](https://github.com/CaoMeiYouRen/momei/commit/7be4515))
* **composables:** 清零管理/分发 no-unnecessary-condition（第 14 批） ([219c637](https://github.com/CaoMeiYouRen/momei/commit/219c637))
* **governance:** 清零 restrict-template-expressions 并接入 weekly 断言 ([f271af3](https://github.com/CaoMeiYouRen/momei/commit/f271af3))
* **i18n:** 收敛 8 组跨模块重复文案 ([03c6e43](https://github.com/CaoMeiYouRen/momei/commit/03c6e43))
* **i18n:** 收敛状态类重复文案并改为静态映射 ([91016b4](https://github.com/CaoMeiYouRen/momei/commit/91016b4))
* **plugins:** 清零客户端插件 no-unnecessary-condition（第 18 批） ([2f21aca](https://github.com/CaoMeiYouRen/momei/commit/2f21aca))
* **server:** 为运行时防御链保留可选访问并注明原因（第 9 批） ([f210257](https://github.com/CaoMeiYouRen/momei/commit/f210257))
* **server:** 按运行期契约恢复防御分支并清零 no-unnecessary-condition（第 16 批） ([6ab6040](https://github.com/CaoMeiYouRen/momei/commit/6ab6040))
* **server:** 按运行期契约恢复防御并清零 no-unnecessary-condition ([74711f0](https://github.com/CaoMeiYouRen/momei/commit/74711f0))
* **server:** 收紧实体可空类型并清零 no-unnecessary-condition（第 1 批） ([5966be4](https://github.com/CaoMeiYouRen/momei/commit/5966be4))
* **server:** 清零 AI provider 与协议层 no-unnecessary-condition（第 6 批） ([4e3f129](https://github.com/CaoMeiYouRen/momei/commit/4e3f129))
* **server:** 清零 AI 服务 no-unnecessary-condition（第 2 批） ([be7ffec](https://github.com/CaoMeiYouRen/momei/commit/be7ffec))
* **server:** 清零协议/外链/迁移治理 no-unnecessary-condition（第 3 批） ([42ee6f8](https://github.com/CaoMeiYouRen/momei/commit/42ee6f8))
* **server:** 清零安装/发布/设置 no-unnecessary-condition（第 4 批） ([ba27fe8](https://github.com/CaoMeiYouRen/momei/commit/ba27fe8))
* **server:** 清零数据库适配与中间件 no-unnecessary-condition（第 7 批） ([06a1eb9](https://github.com/CaoMeiYouRen/momei/commit/06a1eb9))
* **server:** 清零路由与工具层 no-unnecessary-condition（第 5 批） ([5a98a78](https://github.com/CaoMeiYouRen/momei/commit/5a98a78))
* **server:** 清零邮件/Feed/文章工具 no-unnecessary-condition（第 8 批） ([a774327](https://github.com/CaoMeiYouRen/momei/commit/a774327))
* **server:** 移除 tts 任务的冗余类型断言 ([d8bfef3](https://github.com/CaoMeiYouRen/momei/commit/d8bfef3))
* **types:** 补全 server/services 导出函数返回类型 ([a37e1f3](https://github.com/CaoMeiYouRen/momei/commit/a37e1f3))
* **types:** 补全 server/services/ai 导出函数返回类型 ([dd8d7c1](https://github.com/CaoMeiYouRen/momei/commit/dd8d7c1))
* **utils:** 清零 shared 工具 no-unnecessary-condition（第 17 批） ([13b6069](https://github.com/CaoMeiYouRen/momei/commit/13b6069))

# [1.32.0](https://github.com/CaoMeiYouRen/momei/compare/v1.31.0...v1.32.0) (2026-12-02)


### ⚡ 性能优化

* **css:** MDI 图标 CSS 子集化，keyCss 降至 10.92KiB ([76d08b7](https://github.com/CaoMeiYouRen/momei/commit/76d08b7))
* **performance:** 收紧 keyCss 并让首页 CWV 由 performance 分数约束 ([99771fb](https://github.com/CaoMeiYouRen/momei/commit/99771fb))
* **perf:** 收紧包体配额、新增 shared chunk 预算与 CWV 断言门禁 ([34dbdb6](https://github.com/CaoMeiYouRen/momei/commit/34dbdb6))


### ✨ 新功能

* **docs:** 新增归档索引自述数字机检 ([3910c43](https://github.com/CaoMeiYouRen/momei/commit/3910c43))
* **mobile:** 补齐公开页触控命中区与 hover 兜底 ([0685cf3](https://github.com/CaoMeiYouRen/momei/commit/0685cf3))
* **mobile:** 补齐评论框与剩余公开表单的移动端输入体验 ([e07990c](https://github.com/CaoMeiYouRen/momei/commit/e07990c))
* **perf:** 建立 CWV 基线并接入周回归 warning 面 ([abd882c](https://github.com/CaoMeiYouRen/momei/commit/abd882c))
* **posts:** 移动端目录抽屉与分享触控尺寸 ([ec6d284](https://github.com/CaoMeiYouRen/momei/commit/ec6d284))
* **posts:** 阅读页窄屏表格滚动与代码复制可达 ([09e4f6c](https://github.com/CaoMeiYouRen/momei/commit/09e4f6c))
* **ui:** 移动壳层、表单与列表体验收口 ([17fe475](https://github.com/CaoMeiYouRen/momei/commit/17fe475))


### 🐛 Bug 修复

* **ai:** 保留 SiliconFlow 上游错误消息回退 ([193d16a](https://github.com/CaoMeiYouRen/momei/commit/193d16a))
* **ci:** CI 环境跳过回归窗口回填，避免发版前自检自相矛盾 ([5a94b6f](https://github.com/CaoMeiYouRen/momei/commit/5a94b6f))
* **ci:** 修复 E2E/视觉在安全模式守卫下的启动与构建回退 ([b2a92ef](https://github.com/CaoMeiYouRen/momei/commit/b2a92ef))
* **deps:** 升级 conventional-changelog-cmyr-config 至 3.1.2 恢复 26 发布链路 ([8a5ee89](https://github.com/CaoMeiYouRen/momei/commit/8a5ee89))
* **deps:** 升级 cross-spawn 与 tar 修复 high+ 安全告警 ([5890dc1](https://github.com/CaoMeiYouRen/momei/commit/5890dc1))
* **deps:** 回退 semantic-release 至 25.0.9 以恢复发布说明生成 ([62edc1b](https://github.com/CaoMeiYouRen/momei/commit/62edc1b))
* **docs:** 修正 en-US 镜像表格截断并给 release 回归补全历史 ([2bc5040](https://github.com/CaoMeiYouRen/momei/commit/2bc5040))
* **governance:** 修复字号 inventory 的注释屏蔽盲区 ([0aba192](https://github.com/CaoMeiYouRen/momei/commit/0aba192))
* **governance:** 同步四语镜像并收窄复审遗留项 ([75f4470](https://github.com/CaoMeiYouRen/momei/commit/75f4470))
* **governance:** 清残留命中并补断言载体，修复审查 RG-B01/W02 ([9ecfe80](https://github.com/CaoMeiYouRen/momei/commit/9ecfe80))
* **governance:** 清理第八十八阶段复审遗留的 5 项 suggest ([5fae400](https://github.com/CaoMeiYouRen/momei/commit/5fae400))
* **i18n:** 修正评论验证码文案键名 ([017e5c8](https://github.com/CaoMeiYouRen/momei/commit/017e5c8))
* **i18n:** 移除无效的请求级 ALS 注入并沉淀处置决策 ([0684712](https://github.com/CaoMeiYouRen/momei/commit/0684712)), closes [#5](https://github.com/CaoMeiYouRen/momei/issues/5)
* **mobile:** 修正记住我命中区与触控审计口径 ([ab02573](https://github.com/CaoMeiYouRen/momei/commit/ab02573))
* **perf:** 修复 CWV 的 Windows 临时目录污染并稳定门禁噪声 ([2185134](https://github.com/CaoMeiYouRen/momei/commit/2185134))
* **perf:** 按包名解析 CWV 的 lhci CLI 路径 ([e2aa8b1](https://github.com/CaoMeiYouRen/momei/commit/e2aa8b1))
* **perf:** 让 WSL 临时目录补丁真正生效并校正门禁口径 ([eabf5bb](https://github.com/CaoMeiYouRen/momei/commit/eabf5bb))
* **regression:** 回归窗口不再把固定说明节计为活动记录 ([290104c](https://github.com/CaoMeiYouRen/momei/commit/290104c))
* **security:** 为出站请求增加 SSRF 校验 ([09eeac7](https://github.com/CaoMeiYouRen/momei/commit/09eeac7))
* **security:** 保护定时任务入口与外部迁移接口 ([14a7435](https://github.com/CaoMeiYouRen/momei/commit/14a7435))
* **security:** 修复文章导出越权与评论访问控制 ([49161fa](https://github.com/CaoMeiYouRen/momei/commit/49161fa))
* **security:** 修复限流绕过并改用异步密码校验 ([3ad4a67](https://github.com/CaoMeiYouRen/momei/commit/3ad4a67))
* **security:** 公开接口审计使用可信来源 IP ([c834171](https://github.com/CaoMeiYouRen/momei/commit/c834171))
* **security:** 加固安装流程并移除首用户提权 ([b7ebf39](https://github.com/CaoMeiYouRen/momei/commit/b7ebf39))
* **security:** 加固演示模式、Cookie 签名与安全响应头 ([885e53e](https://github.com/CaoMeiYouRen/momei/commit/885e53e))
* **security:** 后台与外部接口审计使用可信来源 IP ([0091cfd](https://github.com/CaoMeiYouRen/momei/commit/0091cfd))
* **security:** 增加安全运行配置项并收紧演示模式默认值 ([e8f41c4](https://github.com/CaoMeiYouRen/momei/commit/e8f41c4))
* **security:** 封堵上传路径穿越与危险文件类型 ([74253f6](https://github.com/CaoMeiYouRen/momei/commit/74253f6))
* **security:** 收敛浏览量去重与页脚代码输出 ([8f531fe](https://github.com/CaoMeiYouRen/momei/commit/8f531fe))
* **security:** 统一多角色管理员判断与外部接口审计 IP ([7b2227b](https://github.com/CaoMeiYouRen/momei/commit/7b2227b))
* **security:** 补充通知邮件 HTML 转义工具 ([06a405c](https://github.com/CaoMeiYouRen/momei/commit/06a405c))
* **security:** 阻断作者通过定时发布绕过审核 ([c44c544](https://github.com/CaoMeiYouRen/momei/commit/c44c544))
* **sentry:** 关闭 11.16 构建期注入以修复服务端启动崩溃 ([3b9cb5e](https://github.com/CaoMeiYouRen/momei/commit/3b9cb5e)), closes [#10](https://github.com/CaoMeiYouRen/momei/issues/10)
* **server:** 敏感日志字段与非标量配置的安全收窄 ([b25d6d5](https://github.com/CaoMeiYouRen/momei/commit/b25d6d5))
* **server:** 用类型守卫收窄 consumeOne 查询结果 ([293d607](https://github.com/CaoMeiYouRen/momei/commit/293d607))
* **server:** 避免脱敏与主题配置字符串化出现 [object Object] ([59ef3fd](https://github.com/CaoMeiYouRen/momei/commit/59ef3fd))
* **test:** 修正 governance 分支测试的 exitCode 类型 ([6c7cadf](https://github.com/CaoMeiYouRen/momei/commit/6c7cadf))
* **test:** 归一化 process.exitCode 类型读取 ([635d9bc](https://github.com/CaoMeiYouRen/momei/commit/635d9bc))
* **types:** 复审修正插件声明与 RSS 条目类型 ([b0cd302](https://github.com/CaoMeiYouRen/momei/commit/b0cd302)), closes [#1](https://github.com/CaoMeiYouRen/momei/issues/1) [#10](https://github.com/CaoMeiYouRen/momei/issues/10)
* **types:** 清零 no-unsafe-argument 余量并收窄迁移豁免 ([8c73ef6](https://github.com/CaoMeiYouRen/momei/commit/8c73ef6))
* **types:** 清零 no-unsafe-argument 第三批（server 数据与 AI 链路） ([8e9f29c](https://github.com/CaoMeiYouRen/momei/commit/8e9f29c))
* **types:** 清零 no-unsafe-argument 第二批（lib 与 composables） ([5fb22ce](https://github.com/CaoMeiYouRen/momei/commit/5fb22ce))
* **types:** 清零 no-unsafe-argument 首批并补 markdown-it 插件类型 ([25c9803](https://github.com/CaoMeiYouRen/momei/commit/25c9803))


### 📦 代码重构

* **ai:** 为 Gemini 与 Anthropic 响应补类型收窄 ([ed949b6](https://github.com/CaoMeiYouRen/momei/commit/ed949b6))
* **ai:** 收敛写作任务骨架并抽取 admin 页说明块 mixin ([2ac918f](https://github.com/CaoMeiYouRen/momei/commit/2ac918f)), closes [#2](https://github.com/CaoMeiYouRen/momei/issues/2)
* **ai:** 收窄 ASR/TTS/图像响应类型并清零切片 2 命中 ([09f56e8](https://github.com/CaoMeiYouRen/momei/commit/09f56e8))
* **ai:** 类型化 AI 统计响应与邮件回退模板数据 ([991e34e](https://github.com/CaoMeiYouRen/momei/commit/991e34e))
* **ai:** 统一 AI 文本改写端点壳层 ([cfa05aa](https://github.com/CaoMeiYouRen/momei/commit/cfa05aa))
* **api:** 按 unknown 读取 admin 端点请求体 ([3530bba](https://github.com/CaoMeiYouRen/momei/commit/3530bba))
* **api:** 按 unknown 读取 AI 端点请求体 ([17ba72a](https://github.com/CaoMeiYouRen/momei/commit/17ba72a))
* **api:** 按 unknown 读取其余端点请求体 ([598c069](https://github.com/CaoMeiYouRen/momei/commit/598c069))
* **api:** 收窄端点错误视图与 raw 查询行类型 ([8ae75fa](https://github.com/CaoMeiYouRen/momei/commit/8ae75fa))
* **api:** 类型化 AI 端点与 TTS 任务负载并收窄错误视图 ([56f5582](https://github.com/CaoMeiYouRen/momei/commit/56f5582))
* **docs:** 归档索引机检复用规划文档解析并补编排用例 ([adb287a](https://github.com/CaoMeiYouRen/momei/commit/adb287a))
* **lint:** 清零 no-unnecessary-type-conversion 并升为 error ([fde8a16](https://github.com/CaoMeiYouRen/momei/commit/fde8a16))
* **reuse:** 收敛 TTS 请求构造与策略编辑器排版 ([5f1a762](https://github.com/CaoMeiYouRen/momei/commit/5f1a762))
* **server:** 抽取 ActivityPub actor 上下文解析 ([6d173e7](https://github.com/CaoMeiYouRen/momei/commit/6d173e7))
* **server:** 收窄 API 与装饰器的非空断言 ([e625a1e](https://github.com/CaoMeiYouRen/momei/commit/e625a1e))
* **server:** 收窄日志与工具层的 any 赋值面 ([110052b](https://github.com/CaoMeiYouRen/momei/commit/110052b))
* **server:** 收窄服务层与数据库适配器的 any 赋值面 ([79f11cf](https://github.com/CaoMeiYouRen/momei/commit/79f11cf))
* **server:** 类型化 logger/author/error/audio 等工具模块 ([627a222](https://github.com/CaoMeiYouRen/momei/commit/627a222))
* **server:** 类型化安装探测、适配器与邮件模板数据 ([6a00880](https://github.com/CaoMeiYouRen/momei/commit/6a00880))
* **settings:** 抽取设置字段取值归一 ([6ceb276](https://github.com/CaoMeiYouRen/momei/commit/6ceb276))
* **shared:** 类型化会话 atom 与展示工具回调 ([ceca8e0](https://github.com/CaoMeiYouRen/momei/commit/ceca8e0))
* **ui:** 清零 .vue 非空断言并把规则面纳入 .vue ([dde8afb](https://github.com/CaoMeiYouRen/momei/commit/dde8afb))
* **utils:** 收窄设置与工具层的非空断言 ([bef0f87](https://github.com/CaoMeiYouRen/momei/commit/bef0f87))

# [1.31.0](https://github.com/CaoMeiYouRen/momei/compare/v1.30.0...v1.31.0) (2026-11-21)


### ⚡ 性能优化

* **bundle:** 将 Sentry 客户端移出入口预载并收敛首屏 JS ([47fc1fc](https://github.com/CaoMeiYouRen/momei/commit/47fc1fc))
* **i18n:** 关闭 SSR 偏好 cookie 使首页进入 SWR ([5a6362e](https://github.com/CaoMeiYouRen/momei/commit/5a6362e))


### ✨ 新功能

* **admin:** 迁移友链/投稿/外链/广告表单控件至 caomei-ui ([f08f19c](https://github.com/CaoMeiYouRen/momei/commit/f08f19c))
* **admin:** 迁移用户工具条/会话抽屉与发布弹窗组件 ([8a7da00](https://github.com/CaoMeiYouRen/momei/commit/8a7da00))
* **admin:** 迁移营销与链接治理剩余组件至 caomei-ui ([99e1ba7](https://github.com/CaoMeiYouRen/momei/commit/99e1ba7))
* **auth:** 会话 SSR 单一来源并移除头像 ClientOnly 兜底 ([daf1969](https://github.com/CaoMeiYouRen/momei/commit/daf1969))
* **cli:** 导入支持断点续传与状态文件 ([bc93c16](https://github.com/CaoMeiYouRen/momei/commit/bc93c16))
* **cli:** 新增 Jekyll 迁移解析器 ([3c02f14](https://github.com/CaoMeiYouRen/momei/commit/3c02f14))
* **docs:** 将归档目录纳入链接门禁并新增失效链接快照扫描 ([fff74f0](https://github.com/CaoMeiYouRen/momei/commit/fff74f0))
* **editor:** 合并 AI 审校入口与侧面板 ([ede17ef](https://github.com/CaoMeiYouRen/momei/commit/ede17ef))
* **governance:** 新增 PrimeVue token 映射表与禁新增守卫 ([40820b3](https://github.com/CaoMeiYouRen/momei/commit/40820b3))
* **governance:** 新增字号分桶清单与 --m-font-size 字阶 ([8ac1a80](https://github.com/CaoMeiYouRen/momei/commit/8ac1a80))
* **governance:** 补全治理索引并新增索引检查脚本 ([c9a5fc9](https://github.com/CaoMeiYouRen/momei/commit/c9a5fc9))
* **i18n:** 新增原文级重复键扫描并接入 PR 门禁 ([e0777a4](https://github.com/CaoMeiYouRen/momei/commit/e0777a4))
* **security:** 依赖风险台账增加复核日期与到期判红 ([90356df](https://github.com/CaoMeiYouRen/momei/commit/90356df))
* **security:** 把台账复核日期接入日常巡检输出 ([cf1539f](https://github.com/CaoMeiYouRen/momei/commit/cf1539f))
* **settings:** 补齐 AI 图像备用提供商 4 项设置 ([188d30a](https://github.com/CaoMeiYouRen/momei/commit/188d30a)), closes [#8](https://github.com/CaoMeiYouRen/momei/issues/8)
* **styles:** 落地 --m-* 项目调色板派生层与解析契约 ([6fbba7b](https://github.com/CaoMeiYouRen/momei/commit/6fbba7b))
* **testing:** 新增 parity 允许清单清零脚本与流程 ([550bdf6](https://github.com/CaoMeiYouRen/momei/commit/550bdf6))
* **testing:** 新增构建产物几何探针并接入周级回归 ([6b0eff0](https://github.com/CaoMeiYouRen/momei/commit/6b0eff0))
* **ui:** 收口空态三态与空表分页并修复三处层叠失效 ([f4fa975](https://github.com/CaoMeiYouRen/momei/commit/f4fa975))
* **ui:** 迁移错误页按钮并清理组件口径假阳性 ([03bd4b4](https://github.com/CaoMeiYouRen/momei/commit/03bd4b4))


### 🐛 Bug 修复

* **avatar:** 修复 AppAvatar 生产构建尺寸与属性落点失效 ([708691b](https://github.com/CaoMeiYouRen/momei/commit/708691b))
* **deps:** 修复 pnpm-lock.yaml 重复映射键 ([d92e271](https://github.com/CaoMeiYouRen/momei/commit/d92e271))
* **deps:** 将 @hono/node-server 升至 2.1.8 修复安全告警 ([6cab4f6](https://github.com/CaoMeiYouRen/momei/commit/6cab4f6)), closes [#288](https://github.com/CaoMeiYouRen/momei/issues/288)
* **deps:** 将 hono 升至 4.13.18 修复安全告警 ([92ad6d1](https://github.com/CaoMeiYouRen/momei/commit/92ad6d1)), closes [289-#293](https://github.com/289-/issues/293)
* **deps:** 抬升 @hono/node-server override 地板至 2.1.6 ([49e7a07](https://github.com/CaoMeiYouRen/momei/commit/49e7a07))
* **deps:** 收口 minimatch / glob 安全告警并移除未使用 quill ([b649181](https://github.com/CaoMeiYouRen/momei/commit/b649181))
* **docs:** 修正归档分片失效相对链接 ([605fd5b](https://github.com/CaoMeiYouRen/momei/commit/605fd5b))
* **editor:** 修复 AI 工具栏分组接缝与语音浮层空盒子 ([2f3592a](https://github.com/CaoMeiYouRen/momei/commit/2f3592a))
* **regression:** 修正回归窗口插入锚点并规整 marker ([1e11740](https://github.com/CaoMeiYouRen/momei/commit/1e11740))
* **regression:** 回归窗口行数阈值改由文档门禁单点派生 ([9c28862](https://github.com/CaoMeiYouRen/momei/commit/9c28862))
* **stats:** 修复 SQLite 统计分组、仪表盘断点与适配器 id 回填 ([bb4be74](https://github.com/CaoMeiYouRen/momei/commit/bb4be74))
* **test:** 统一管理端交互等待口径并消除时序抖动 ([a1592fb](https://github.com/CaoMeiYouRen/momei/commit/a1592fb))
* **web-push:** 适配 web-push 4.0 的 ESM 命名导出 ([ea69357](https://github.com/CaoMeiYouRen/momei/commit/ea69357))


### 📦 代码重构

* **admin:** 迁移分类/仪表盘/管理端页面 token ([869efc2](https://github.com/CaoMeiYouRen/momei/commit/869efc2))
* **admin:** 迁移文章编辑器核心样式 token ([f7b1ae6](https://github.com/CaoMeiYouRen/momei/commit/f7b1ae6))
* **admin:** 迁移片段/营销/链接治理 token ([7586f18](https://github.com/CaoMeiYouRen/momei/commit/7586f18))
* **admin:** 迁移编辑器剩余组件与日历视图 token ([6711a69](https://github.com/CaoMeiYouRen/momei/commit/6711a69))
* **admin:** 迁移设置 C 批与用户管理 token ([0c98029](https://github.com/CaoMeiYouRen/momei/commit/0c98029))
* **admin:** 迁移设置面板 A 批 token ([3ab20bc](https://github.com/CaoMeiYouRen/momei/commit/3ab20bc))
* **admin:** 迁移设置面板 B 批 token ([0c91a45](https://github.com/CaoMeiYouRen/momei/commit/0c91a45))
* **components:** 迁移全局壳与导航组件 token ([f152e18](https://github.com/CaoMeiYouRen/momei/commit/f152e18))
* **components:** 迁移文章与评论组件 token 至 --m-*/--caomei-* ([358a248](https://github.com/CaoMeiYouRen/momei/commit/358a248))
* **components:** 迁移设置/商用/法务组件 token 并校准法务页基线 ([17649cc](https://github.com/CaoMeiYouRen/momei/commit/17649cc))
* **components:** 迁移设置面板与安装步骤 token ([2505bc7](https://github.com/CaoMeiYouRen/momei/commit/2505bc7))
* **composables:** 清理 void 表达式上下文（第一批） ([8f56006](https://github.com/CaoMeiYouRen/momei/commit/8f56006))
* **i18n:** 收敛重复文案至 common/legal 并新增 allowlist 门禁 ([3737c44](https://github.com/CaoMeiYouRen/momei/commit/3737c44))
* **lint:** 清零并升档 ESLint 严格规则第三批 ([3c91718](https://github.com/CaoMeiYouRen/momei/commit/3c91718))
* **lint:** 清零并升档 ESLint 严格规则第二批 ([78df33d](https://github.com/CaoMeiYouRen/momei/commit/78df33d))
* **pages:** 迁移公开页面 token（关于/归档/福利/分类/反馈/友链/首页/安装/文章列表） ([756e688](https://github.com/CaoMeiYouRen/momei/commit/756e688))
* **pages:** 迁移认证与设置页面 token ([f723d86](https://github.com/CaoMeiYouRen/momei/commit/f723d86))
* **server:** 清理 void 表达式上下文（第三批） ([1063974](https://github.com/CaoMeiYouRen/momei/commit/1063974))
* **server:** 清理 void 表达式上下文（第二批） ([0762e86](https://github.com/CaoMeiYouRen/momei/commit/0762e86))
* **styles:** 反转 main.scss token 桥接并迁移核心样式 ([9518179](https://github.com/CaoMeiYouRen/momei/commit/9518179))
* **styles:** 试点文件字号字面量统一为字阶 token ([dafd08d](https://github.com/CaoMeiYouRen/momei/commit/dafd08d))
* **styles:** 迁移布局/阅读器/页面级样式 token ([26bbf65](https://github.com/CaoMeiYouRen/momei/commit/26bbf65))
* **theme:** 清零 --p-* 定义并收口 token 映射口径 ([2823b4d](https://github.com/CaoMeiYouRen/momei/commit/2823b4d))
* **theme:** 运行时主题与桥接契约切换到 --m-* ([592dcb3](https://github.com/CaoMeiYouRen/momei/commit/592dcb3))
* **ui:** 卸载 PrimeVue 并清理 p-* 样式耦合 ([a42d1bb](https://github.com/CaoMeiYouRen/momei/commit/a42d1bb))
* **ui:** 字号归一第三批批次 A（admin settings 10 文件） ([fd47eb2](https://github.com/CaoMeiYouRen/momei/commit/fd47eb2))
* **ui:** 字号归一第三批批次 B 并收口条目 3 ([d85a4a7](https://github.com/CaoMeiYouRen/momei/commit/d85a4a7))

# [1.30.0](https://github.com/CaoMeiYouRen/momei/compare/v1.29.0...v1.30.0) (2026-11-08)


### ✨ 新功能

* **admin:** 设置/用户/分类弹窗迁移到 caomei-ui ([ca4b1a2](https://github.com/CaoMeiYouRen/momei/commit/ca4b1a2))
* **admin:** 迁移 AI 任务详情与共享 AI 组件到 caomei-ui ([3ad69ec](https://github.com/CaoMeiYouRen/momei/commit/3ad69ec)), closes [#title](https://github.com/CaoMeiYouRen/momei/issues/title) [#title](https://github.com/CaoMeiYouRen/momei/issues/title)
* **admin:** 迁移仪表盘与 dashboard 组件到 caomei-ui ([b3d42e5](https://github.com/CaoMeiYouRen/momei/commit/b3d42e5))
* **admin:** 迁移内容日历与月历 / 看板视图到 caomei-ui ([f63b763](https://github.com/CaoMeiYouRen/momei/commit/f63b763))
* **admin:** 迁移文章编辑器整路由到 caomei-ui ([e9cf139](https://github.com/CaoMeiYouRen/momei/commit/e9cf139))
* **admin:** 迁移灵感收纳箱整路由到 caomei-ui ([58064d3](https://github.com/CaoMeiYouRen/momei/commit/58064d3))
* **ai:** 校验技能 references 索引并修正 skill 链接锚点 ([626a255](https://github.com/CaoMeiYouRen/momei/commit/626a255))
* **i18n:** 接入 caomei-ui 内建文案 locale ([321cb91](https://github.com/CaoMeiYouRen/momei/commit/321cb91))
* **i18n:** 新增字段文案同义检查 warning 入口 ([f21cf1c](https://github.com/CaoMeiYouRen/momei/commit/f21cf1c)), closes [#11](https://github.com/CaoMeiYouRen/momei/issues/11)
* **installation:** 安装向导整路由迁移到 caomei-ui ([74363b2](https://github.com/CaoMeiYouRen/momei/commit/74363b2))
* **notifications:** 通知管理整路由迁移到 caomei-ui ([6f1ce13](https://github.com/CaoMeiYouRen/momei/commit/6f1ce13))
* **pages:** 管理端页面浮层迁移并扩面守卫 ([14c7f7a](https://github.com/CaoMeiYouRen/momei/commit/14c7f7a))
* **posts:** 编辑器与管理端 posts 浮层迁移到 caomei-ui ([2bef148](https://github.com/CaoMeiYouRen/momei/commit/2bef148))
* **security:** 增加发布前安全告警门禁规范并禁止 critical 豁免 ([f0d7747](https://github.com/CaoMeiYouRen/momei/commit/f0d7747))
* **security:** 对齐 dismissed 与 fail-closed 门禁并迁移豁免台账 ([c2ec04a](https://github.com/CaoMeiYouRen/momei/commit/c2ec04a))
* **settings:** 用户设置与认证/提交页迁移到 caomei-ui ([e95c271](https://github.com/CaoMeiYouRen/momei/commit/e95c271)), closes [#value](https://github.com/CaoMeiYouRen/momei/issues/value)
* **theme:** 主题工作台整批迁移到 caomei-ui ([c7c253b](https://github.com/CaoMeiYouRen/momei/commit/c7c253b))
* **ui:** 升级 caomei-ui 至 1.0.0-rc.1 并接线状态文字与控件边界 token ([33d3013](https://github.com/CaoMeiYouRen/momei/commit/33d3013))
* **ui:** 接入 caomei Toast/Confirm 服务层 ([b9acac1](https://github.com/CaoMeiYouRen/momei/commit/b9acac1))
* **ui:** 新增 AppTooltip 桥接层并收紧浮层族零残留守卫 ([ca25e1e](https://github.com/CaoMeiYouRen/momei/commit/ca25e1e))
* **ui:** 设置页与设置面板整批迁移到 caomei-ui ([0c11267](https://github.com/CaoMeiYouRen/momei/commit/0c11267))
* **ui:** 迁移全局布局壳到 caomei-ui ([753b79a](https://github.com/CaoMeiYouRen/momei/commit/753b79a)), closes [#icon](https://github.com/CaoMeiYouRen/momei/issues/icon)
* **ui:** 迁移共享浮层与全局壳到 caomei-ui ([7c8be83](https://github.com/CaoMeiYouRen/momei/commit/7c8be83))
* **ui:** 迁移文章分享与赞助组件到 caomei-ui ([ba8c8b5](https://github.com/CaoMeiYouRen/momei/commit/ba8c8b5))
* **ui:** 迁移评论、订阅与阅读控件到 caomei-ui ([eecb3a8](https://github.com/CaoMeiYouRen/momei/commit/eecb3a8))
* **workflow:** 开局 CI 回执与周回归安全门禁 ([620021d](https://github.com/CaoMeiYouRen/momei/commit/620021d))


### 🐛 Bug 修复

* **auth:** 社交登录可用性改为服务端运行期判定 ([8602b71](https://github.com/CaoMeiYouRen/momei/commit/8602b71))
* **ci:** Release 预检前初始化 AI 平台镜像 ([a300132](https://github.com/CaoMeiYouRen/momei/commit/a300132))
* **deps:** 升级 better-auth 到 1.7.14 修复安全漏洞 ([f47d5d1](https://github.com/CaoMeiYouRen/momei/commit/f47d5d1))
* **deps:** 收敛 i18n 依赖族到 11.4.16 修复 GHSA-83rm-6c8r-g728 ([113c351](https://github.com/CaoMeiYouRen/momei/commit/113c351))
* **docs:** 修正回归记录相对链接与锚点 ([0926a3a](https://github.com/CaoMeiYouRen/momei/commit/0926a3a))
* **e2e:** 适配编辑器标题字段的 CaomeiInput 选择器 ([97b98c2](https://github.com/CaoMeiYouRen/momei/commit/97b98c2))
* **friend-link:** 归一化 name 与 url 在 assignDefined 之后执行 ([1a54c15](https://github.com/CaoMeiYouRen/momei/commit/1a54c15))
* **i18n:** 清理重复键、双源同键、死键与硬编码文案 ([c12f5e6](https://github.com/CaoMeiYouRen/momei/commit/c12f5e6))
* **marketing:** 归位创建推送弹窗宽度并重校准文字门禁 ([8b0d34b](https://github.com/CaoMeiYouRen/momei/commit/8b0d34b))
* **posts:** 草稿恢复取消时保留本地草稿 ([9e49b81](https://github.com/CaoMeiYouRen/momei/commit/9e49b81))
* **security:** 修复注释清洗的残留分隔符告警 ([2b3e3a9](https://github.com/CaoMeiYouRen/momei/commit/2b3e3a9))
* **security:** 修正 HTML 注释过滤的 --!> 闭合符 ([e541013](https://github.com/CaoMeiYouRen/momei/commit/e541013))
* **security:** 升级 node-forge 与 follow-redirects 消除 6 条 high 告警 ([17be98f](https://github.com/CaoMeiYouRen/momei/commit/17be98f))
* **security:** 收紧台账路径校验并登记过渡期退出项 ([2aebb3a](https://github.com/CaoMeiYouRen/momei/commit/2aebb3a))
* **test:** 修复 SEO 文章详情用例的外部资源等待超时 ([e753208](https://github.com/CaoMeiYouRen/momei/commit/e753208))
* **test:** 修正 useI18n 守卫的 match 组类型收窄 ([2cabc0f](https://github.com/CaoMeiYouRen/momei/commit/2cabc0f))
* **theme:** 修复画廊卡片页脚布局与新增测试的门禁问题 ([2c017c8](https://github.com/CaoMeiYouRen/momei/commit/2c017c8))
* **theme:** 固定 CSS 层序声明位置避免暗色 token 被反向覆盖 ([10553dd](https://github.com/CaoMeiYouRen/momei/commit/10553dd))
* **theme:** 拆分双类选择器修复画廊子元素样式失效 ([13d3650](https://github.com/CaoMeiYouRen/momei/commit/13d3650))
* **visual:** 修正参考态的日期依赖与 --only 误采 ([e3fd8fb](https://github.com/CaoMeiYouRen/momei/commit/e3fd8fb))


### 📦 代码重构

* **admin:** AI 与友链页面 composable 迁移至 caomei Toast/Confirm ([3662a4c](https://github.com/CaoMeiYouRen/momei/commit/3662a4c))
* **admin:** 片段与营销组件迁移 v-tooltip 到 AppTooltip ([da0d07a](https://github.com/CaoMeiYouRen/momei/commit/da0d07a))
* **icons:** 公开页与共享组件图标改用 lucide / mdi ([c27e8ca](https://github.com/CaoMeiYouRen/momei/commit/c27e8ca))
* **icons:** 数据驱动图标配置改为组件映射 ([e58fc12](https://github.com/CaoMeiYouRen/momei/commit/e58fc12))
* **icons:** 清理剩余模板与测试中的 PrimeIcons 图标 ([f98442f](https://github.com/CaoMeiYouRen/momei/commit/f98442f))
* **marketing:** 推送列表与表单迁移至 caomei Toast/Confirm ([a5adff3](https://github.com/CaoMeiYouRen/momei/commit/a5adff3))
* **pages:** 页面级 Toast/Confirm 调用迁移至 caomei ([3d12b20](https://github.com/CaoMeiYouRen/momei/commit/3d12b20))
* **pages:** 页面迁移 v-tooltip 到 AppTooltip ([76e97d9](https://github.com/CaoMeiYouRen/momei/commit/76e97d9))
* **posts:** 编辑器 composable 迁移至 caomei Toast/Confirm ([5d173d6](https://github.com/CaoMeiYouRen/momei/commit/5d173d6))
* **posts:** 编辑器与管理端 posts 迁移 v-tooltip 到 AppTooltip ([6387118](https://github.com/CaoMeiYouRen/momei/commit/6387118))
* **posts:** 编辑器设置确认迁移至 caomei ([b841470](https://github.com/CaoMeiYouRen/momei/commit/b841470))
* **security:** 抽出告警策略并接入 open/dismissed 双状态读取 ([848d619](https://github.com/CaoMeiYouRen/momei/commit/848d619))
* **security:** 移除未使用的 token 解析参数 ([888c3bd](https://github.com/CaoMeiYouRen/momei/commit/888c3bd))
* **settings:** 管理端设置组件迁移至 caomei Toast/Confirm ([8462e1d](https://github.com/CaoMeiYouRen/momei/commit/8462e1d))
* **settings:** 设置页组件迁移 v-tooltip 到 AppTooltip ([f903514](https://github.com/CaoMeiYouRen/momei/commit/f903514))
* **ui:** 公开页与用户设置组件迁移至 caomei Toast/Confirm ([7497d1f](https://github.com/CaoMeiYouRen/momei/commit/7497d1f))
* **ui:** 共享壳与全局组件迁移 v-tooltip 到 AppTooltip ([a8e8251](https://github.com/CaoMeiYouRen/momei/commit/a8e8251))
* **ui:** 导出/翻译/TTS/上传 composable 迁移至 caomei Toast ([84a266c](https://github.com/CaoMeiYouRen/momei/commit/84a266c))
* **ui:** 收口过渡组件并登记公开路由迁移范围 ([aaaa317](https://github.com/CaoMeiYouRen/momei/commit/aaaa317))
* **ui:** 迁移公开页外围组件至 caomei-ui ([1777589](https://github.com/CaoMeiYouRen/momei/commit/1777589))
* **ui:** 迁移友链页至 caomei-ui ([124a0e8](https://github.com/CaoMeiYouRen/momei/commit/124a0e8))
* **ui:** 迁移归档、分类、标签、跳转与法务协议页至 caomei-ui ([3194a2d](https://github.com/CaoMeiYouRen/momei/commit/3194a2d))
* **ui:** 迁移首页与文章列表、详情路由至 caomei-ui ([58e9168](https://github.com/CaoMeiYouRen/momei/commit/58e9168))

# [1.29.0](https://github.com/CaoMeiYouRen/momei/compare/v1.28.0...v1.29.0) (2026-10-24)


### ✨ 新功能

* **admin-ad:** 补齐广告位启停按钮的可访问名文案（五语种） ([f67f195](https://github.com/CaoMeiYouRen/momei/commit/f67f195))
* **migration:** /admin/friend-links 语义色口径与字段宽度口径 ([cae7370](https://github.com/CaoMeiYouRen/momei/commit/cae7370))
* **migration:** /admin/users 路由自有组件族迁移到 caomei-ui ([5490bf9](https://github.com/CaoMeiYouRen/momei/commit/5490bf9))
* **migration:** B2 第七路由 /admin/subscribers 迁移到 caomei-ui（含头像档位几何修复） ([74cb8bb](https://github.com/CaoMeiYouRen/momei/commit/74cb8bb))
* **migration:** B2 第三路由 /admin/waitlist 迁移到 caomei-ui ([45e0470](https://github.com/CaoMeiYouRen/momei/commit/45e0470)), closes [#body](https://github.com/CaoMeiYouRen/momei/issues/body)
* **migration:** B2 第九路由 /admin/friend-links 迁移到 caomei-ui ([d33dbba](https://github.com/CaoMeiYouRen/momei/commit/d33dbba))
* **migration:** B2 第二路由 /admin/external-links 迁移到 caomei-ui ([04d12c1](https://github.com/CaoMeiYouRen/momei/commit/04d12c1)), closes [#6](https://github.com/CaoMeiYouRen/momei/issues/6)
* **migration:** B2 第五路由 /admin/ad/placements 迁移到 caomei-ui ([1b0a577](https://github.com/CaoMeiYouRen/momei/commit/1b0a577)), closes [#body](https://github.com/CaoMeiYouRen/momei/issues/body) [#icon](https://github.com/CaoMeiYouRen/momei/issues/icon)
* **migration:** B2 第八路由 /admin/users 迁移到 caomei-ui（含 parity 台账与就绪口径） ([3ea8c20](https://github.com/CaoMeiYouRen/momei/commit/3ea8c20))
* **migration:** B2 第六路由 /admin/migrations/link-governance 迁移到 caomei-ui ([24bb422](https://github.com/CaoMeiYouRen/momei/commit/24bb422))
* **migration:** B2 第十路由 /admin/posts 迁移到 caomei-ui（条目 2 收口） ([7802730](https://github.com/CaoMeiYouRen/momei/commit/7802730))
* **migration:** B2 第四路由 /admin/ad/campaigns 迁移到 caomei-ui（含守卫形态扩展） ([d38589c](https://github.com/CaoMeiYouRen/momei/commit/d38589c)), closes [#body](https://github.com/CaoMeiYouRen/momei/issues/body)
* **migration:** B2 首路由 /admin/submissions 迁移到 caomei-ui（含页码基准、守卫加固与滚动归档） ([ff44344](https://github.com/CaoMeiYouRen/momei/commit/ff44344)), closes [#body](https://github.com/CaoMeiYouRen/momei/issues/body) [#6](https://github.com/CaoMeiYouRen/momei/issues/6)
* **migration:** 共享列表 composable 归一 caomei 字符串排序载荷 ([48afef4](https://github.com/CaoMeiYouRen/momei/commit/48afef4))
* **migration:** 组件型目标路由 /admin/ai 迁移到 caomei-ui ([bd5f2c3](https://github.com/CaoMeiYouRen/momei/commit/bd5f2c3)), closes [#prefix](https://github.com/CaoMeiYouRen/momei/issues/prefix) [#header](https://github.com/CaoMeiYouRen/momei/issues/header)
* **migration:** 组件型目标路由 /admin/marketing 迁移到 caomei-ui ([dc5a0e4](https://github.com/CaoMeiYouRen/momei/commit/dc5a0e4)), closes [#header](https://github.com/CaoMeiYouRen/momei/issues/header)
* **migration:** 组件型目标路由分类与标签迁移到 caomei-ui ([6bcad29](https://github.com/CaoMeiYouRen/momei/commit/6bcad29))
* **posts:** 新增 posts 共享壳三件套过渡组件（caomei-ui 版） ([927fa66](https://github.com/CaoMeiYouRen/momei/commit/927fa66))
* **ui:** 新增头像与上传器共享壳过渡组件（caomei-ui 版） ([1e25cc4](https://github.com/CaoMeiYouRen/momei/commit/1e25cc4))


### 🐛 Bug 修复

* **deps:** 修复 13 项阻塞级依赖风险，解除 Docker 发布与安全门禁阻塞 ([39e00f2](https://github.com/CaoMeiYouRen/momei/commit/39e00f2))
* **deps:** 修复 3 项 high 依赖风险并登记 zod 开发链例外 ([c3eae42](https://github.com/CaoMeiYouRen/momei/commit/c3eae42))
* **deps:** 修复 follow-redirects、launch-editor、markdown-it 与 vite 的 high 风险 ([dc7120f](https://github.com/CaoMeiYouRen/momei/commit/dc7120f))
* **deps:** 修复 pnpm-lock.yaml 重复 mapping key 导致的锁文件损坏 ([d2475aa](https://github.com/CaoMeiYouRen/momei/commit/d2475aa))
* **deps:** 修复 pnpm-lock.yaml 重复映射键导致的 frozen-lockfile 安装失败 ([d2f32b8](https://github.com/CaoMeiYouRen/momei/commit/d2f32b8))
* **deps:** 收敛 @nuxt/kit override 为精确版本，修复 master 上 kit 双实例导致的 Unit/Coverage 红灯 ([5ea890a](https://github.com/CaoMeiYouRen/momei/commit/5ea890a)), closes [#877](https://github.com/CaoMeiYouRen/momei/issues/877)
* **deps:** 收紧 @nuxt/kit override 上界，修复 nuxt prepare 的 bundlerDiagnostics 崩溃 ([2fc3bf3](https://github.com/CaoMeiYouRen/momei/commit/2fc3bf3)), closes [#860](https://github.com/CaoMeiYouRen/momei/issues/860)
* **deps:** 锁步升级 nuxt 与 @nuxt/kit override 至 4.6 线（nuxt 4.5.2 → 4.6.1） ([f2bf89e](https://github.com/CaoMeiYouRen/momei/commit/f2bf89e)), closes [#870](https://github.com/CaoMeiYouRen/momei/issues/870)
* **docker:** 修复 builder 阶段因 simple-git 4.x 无 default 导出导致的镜像构建失败 ([863437c](https://github.com/CaoMeiYouRen/momei/commit/863437c))
* **docs:** 修复 3 处截断的回归窗口结束标记 ([5b0c665](https://github.com/CaoMeiYouRen/momei/commit/5b0c665))
* **mcp-server:** 适配 vitest 5 bench API 重写（test 上下文 fixture） ([0295cf7](https://github.com/CaoMeiYouRen/momei/commit/0295cf7))
* **migration:** 修复 caomei 迁移批次丢失的按钮可见文案与审核弹窗阻塞 ([bb3670d](https://github.com/CaoMeiYouRen/momei/commit/bb3670d)), closes [#icon](https://github.com/CaoMeiYouRen/momei/issues/icon)
* **migration:** 修复试点页分页栏右移回归（/admin/comments 补分页对齐 token） ([09aa51f](https://github.com/CaoMeiYouRen/momei/commit/09aa51f))
* **migration:** 收口第五路由复核残余项（行数口径 / 重复短语 / 笔误） ([0b8d92c](https://github.com/CaoMeiYouRen/momei/commit/0b8d92c))
* **migration:** 更正第五路由证据计数并补强启停/适配器断言 ([e25b5df](https://github.com/CaoMeiYouRen/momei/commit/e25b5df))
* **nitro:** 内联 @primeuix/utils 修复 Nuxt 4.6 产物漏收子路径导出导致的启动失败 ([d5ebee9](https://github.com/CaoMeiYouRen/momei/commit/d5ebee9))
* **security:** 修复依赖安全门禁阻断的 18 项 high 风险 ([a5b8274](https://github.com/CaoMeiYouRen/momei/commit/a5b8274))
* **security:** 刷新 braces 与 node-forge 的 allowlist 依赖路径 ([4bf0c57](https://github.com/CaoMeiYouRen/momei/commit/4bf0c57))
* **security:** 升级 Node 运行时到 24.22.1 ([311d97e](https://github.com/CaoMeiYouRen/momei/commit/311d97e))
* **security:** 拒绝第三方源返回的 Brotli 响应 ([95c95fe](https://github.com/CaoMeiYouRen/momei/commit/95c95fe))
* **security:** 消除文档检查脚本的 shell 注入面 ([4d56b06](https://github.com/CaoMeiYouRen/momei/commit/4d56b06))
* **sentry:** 适配 @sentry/nuxt v11 移除 sourceMapsUploadOptions 的破坏性变更 ([2744c74](https://github.com/CaoMeiYouRen/momei/commit/2744c74))
* **test:** 修复视觉门禁误判构建产物陈旧导致的重复构建 ([723c0cc](https://github.com/CaoMeiYouRen/momei/commit/723c0cc))

# [1.28.0](https://github.com/CaoMeiYouRen/momei/compare/v1.27.0...v1.28.0) (2026-09-26)


### ✨ 新功能

* **migration:** B2 试点页 /admin/comments 迁移到 caomei-ui ([4477414](https://github.com/CaoMeiYouRen/momei/commit/4477414)), closes [#prefix](https://github.com/CaoMeiYouRen/momei/issues/prefix)
* **migration:** 建立 caomei-ui 全局 token 语义层并存桥接 ([997313c](https://github.com/CaoMeiYouRen/momei/commit/997313c))
* **migration:** 接入 caomei-ui 与 PrimeVue 并存基座 ([9034441](https://github.com/CaoMeiYouRen/momei/commit/9034441))
* **test:** 新增截图识别层视觉回归工程与迁移前基线 ([df67679](https://github.com/CaoMeiYouRen/momei/commit/df67679))


### 🐛 Bug 修复

* **db:** 修复 pg-types 被摇树导致 PostgreSQL 值类型退化为字符串 ([79216c9](https://github.com/CaoMeiYouRen/momei/commit/79216c9))
* **mcp-server:** 拆分 stdio CLI 与库入口，修复 Nuxt 启动误执行 MCP 服务 ([1c2983a](https://github.com/CaoMeiYouRen/momei/commit/1c2983a))
* **perf:** 修正包体预算入口度量恒真与 admin chunk 误算 ([ed115a9](https://github.com/CaoMeiYouRen/momei/commit/ed115a9))
* **upload:** 添加音频上传支持和文件类型验证 ([0fab59d](https://github.com/CaoMeiYouRen/momei/commit/0fab59d))

# [1.27.0](https://github.com/CaoMeiYouRen/momei/compare/v1.26.1...v1.27.0) (2026-09-05)


### ✨ 新功能

* **security:** 新增 override 区间与 patched 版本对齐校验脚本 + CI 集成 ([e697289](https://github.com/CaoMeiYouRen/momei/commit/e697289))

## [1.26.1](https://github.com/CaoMeiYouRen/momei/compare/v1.26.0...v1.26.1) (2026-08-29)


### 🐛 Bug 修复

* **docs:** 修复 VitePress 构建：§3.5 反例占位符被 markdown-it 误识别为 HTML 标签 ([ee47625](https://github.com/CaoMeiYouRen/momei/commit/ee47625))
* **docs:** 修正 docs:check:links 12 处链接错位 ([9c528cf](https://github.com/CaoMeiYouRen/momei/commit/9c528cf))


### 📦 代码重构

* **docs:** 重写 docs:check:source-of-truth freshness 判定为 git log + 软上限 ([d8e5cff](https://github.com/CaoMeiYouRen/momei/commit/d8e5cff))

# [1.26.0](https://github.com/CaoMeiYouRen/momei/compare/v1.25.1...v1.26.0) (2026-08-22)


### ✨ 新功能

* **ai-settings:** AI 备用提供商补齐 API 密钥/模型/端点表单 (Phase 4) ([cfb2eb1](https://github.com/CaoMeiYouRen/momei/commit/cfb2eb1))
* **docs:** 引入文档链接校验脚本与 CI 门禁 ([5dee955](https://github.com/CaoMeiYouRen/momei/commit/5dee955)), closes [#L](https://github.com/CaoMeiYouRen/momei/issues/L)
* **editor:** 续写/扩写/缩写支持风格选择 (Phase B) ([456f97e](https://github.com/CaoMeiYouRen/momei/commit/456f97e))


### 🐛 Bug 修复

* **deps:** 强制升级 deepmerge-ts 至 ^8.0.0 修复 GHSA-ggr8-5vv4-36mx ([d043230](https://github.com/CaoMeiYouRen/momei/commit/d043230))
* **docs:** governance 文档中指向 gitignored 产物的链接改纯文本 ([09580c6](https://github.com/CaoMeiYouRen/momei/commit/09580c6))
* **docs:** 修复 code-quality-auditor 审查清单安全规范链接层级 ([cfd3d43](https://github.com/CaoMeiYouRen/momei/commit/cfd3d43))
* **docs:** 修复 todo-archive 中裸 <repo-root> 标签导致 VitePress 构建失败 ([0259805](https://github.com/CaoMeiYouRen/momei/commit/0259805))
* **docs:** 修复存量文档断链、失效锚点与路径层级 ([9364f66](https://github.com/CaoMeiYouRen/momei/commit/9364f66))
* **security:** 临时豁免 extract-zip 高危漏洞 GHSA-jmr9-qjv8-65gv ([419feb5](https://github.com/CaoMeiYouRen/momei/commit/419feb5))
* **security:** 打通 security:alerts 与 dependency-risk allowlist 豁免并修复翻译文档超期 ([9a01f5c](https://github.com/CaoMeiYouRen/momei/commit/9a01f5c))


### 📦 代码重构

* **theme-color-models:** 主题颜色 model 工厂抽取到共享 composable 消除两组件 41 行重复 (Phase 4) ([8fb91ec](https://github.com/CaoMeiYouRen/momei/commit/8fb91ec))

## [1.25.1](https://github.com/CaoMeiYouRen/momei/compare/v1.25.0...v1.25.1) (2026-08-08)


### 🐛 Bug 修复

* **deps:** 修复 brace-expansion 高危漏洞 (GHSA-rgw5-rvv9-x895) ([5bf84cd](https://github.com/CaoMeiYouRen/momei/commit/5bf84cd))

# [1.25.0](https://github.com/CaoMeiYouRen/momei/compare/v1.24.0...v1.25.0) (2026-08-01)


### ✨ 新功能

* **settings:** 添加 AI 设置选项和国际化支持 ([01ce967](https://github.com/CaoMeiYouRen/momei/commit/01ce967))
* **settings:** 设置表单 UI Phase 1 — 盘点与 SoT 映射补齐 ([2ac9365](https://github.com/CaoMeiYouRen/momei/commit/2ac9365))
* **settings:** 设置表单 UI Phase 2 — 首批 UI 组件 ([1ce8e88](https://github.com/CaoMeiYouRen/momei/commit/1ce8e88))


### 🐛 Bug 修复

* **changeset:** 移除 ignore 列表中不存在的 momei 包 ([b8e2830](https://github.com/CaoMeiYouRen/momei/commit/b8e2830))
* **editor:** AI 审校修复 - 合并 badge 计数与面板重叠 ([869f253](https://github.com/CaoMeiYouRen/momei/commit/869f253))
* **editor:** 修复工具栏收敛中的交互问题 ([9cff016](https://github.com/CaoMeiYouRen/momei/commit/9cff016))
* **editor:** 修复改写风格 Popover 定位与标题宽度 ([ed4ea79](https://github.com/CaoMeiYouRen/momei/commit/ed4ea79))
* **feedback:** 修复反馈页面图标显示问题 ([1fc450a](https://github.com/CaoMeiYouRen/momei/commit/1fc450a))
* **server:** 修复 typecheck 类型错误和单元测试 Promise 问题 ([e00da55](https://github.com/CaoMeiYouRen/momei/commit/e00da55))
* **settings:** 修复设置掩码类型推断逻辑 ([fa6a565](https://github.com/CaoMeiYouRen/momei/commit/fa6a565))
* **typecheck:** handleExternalLinkError 返回统一包含 data 字段 ([8584d1c](https://github.com/CaoMeiYouRen/momei/commit/8584d1c))


### 📦 代码重构

* **api:** 结构复用 — categories delete + external-links error 提取 ([d38a712](https://github.com/CaoMeiYouRen/momei/commit/d38a712))
* **api:** 重构分类和标签的查询逻辑 ([543bb92](https://github.com/CaoMeiYouRen/momei/commit/543bb92))
* **components:** reactive→ref Step 4 — 筛选类与表单错误类迁移 ([066d199](https://github.com/CaoMeiYouRen/momei/commit/066d199))
* **components:** reactive→ref Step 5 — 表单/弹窗类收尾 ([7858288](https://github.com/CaoMeiYouRen/momei/commit/7858288))
* **components:** 结构复用治理 — 热点切片收敛 ([1e754ab](https://github.com/CaoMeiYouRen/momei/commit/1e754ab))
* **composables:** 导出 AdminListFilterValue 消除 waitlist 重复定义 ([374e83b](https://github.com/CaoMeiYouRen/momei/commit/374e83b)), closes [#1](https://github.com/CaoMeiYouRen/momei/issues/1)
* **editor:** 将 AI 工具栏从 10 个按钮收敛为 5 个入口 ([e936ec1](https://github.com/CaoMeiYouRen/momei/commit/e936ec1))
* **server:** 优化函数定义方式 ([6ce07df](https://github.com/CaoMeiYouRen/momei/commit/6ce07df))

# [1.24.0](https://github.com/CaoMeiYouRen/momei/compare/v1.23.0...v1.24.0) (2026-07-26)


### ✨ 新功能

* **ai:** 增强 AI 改写功能与审查流程 ([d1c2828](https://github.com/CaoMeiYouRen/momei/commit/d1c2828))
* **ai:** 实现 AI 续写功能 — 编辑器工具栏新增续写按钮 ([697b00a](https://github.com/CaoMeiYouRen/momei/commit/697b00a))
* **ai:** 实现 AI 编辑增强 — 改写+审查功能 ([a4319a9](https://github.com/CaoMeiYouRen/momei/commit/a4319a9))
* **ai:** 实现 AI 编辑视角/读者视角检查功能 ([f48f39b](https://github.com/CaoMeiYouRen/momei/commit/f48f39b))
* **ai:** 添加 AI 任务清理功能 ([694b8ce](https://github.com/CaoMeiYouRen/momei/commit/694b8ce))
* **ai:** 添加扩写和缩写功能 ([d980cf6](https://github.com/CaoMeiYouRen/momei/commit/d980cf6))
* **api-client:** 添加文章标签筛选功能 ([1d0eb12](https://github.com/CaoMeiYouRen/momei/commit/1d0eb12))
* **calendar:** 支持自定义每周起始日 ([276c2d3](https://github.com/CaoMeiYouRen/momei/commit/276c2d3))
* **category:** 新增自动创建分类功能并支持并发冲突处理 ([88afa17](https://github.com/CaoMeiYouRen/momei/commit/88afa17))
* **cli:** 实现 Hugo 格式导入支持 — 多平台迁移适配器 ([6075d07](https://github.com/CaoMeiYouRen/momei/commit/6075d07))
* **cli:** 实现 WordPress WXR 解析适配器，支持 --format wordpress 参数 ([602326c](https://github.com/CaoMeiYouRen/momei/commit/602326c))
* **cli:** 添加 API 请求频率限制功能 ([7962bc9](https://github.com/CaoMeiYouRen/momei/commit/7962bc9))
* **cli:** 添加从 D1 同步阅读量到 Momei 的命令 ([95218ef](https://github.com/CaoMeiYouRen/momei/commit/95218ef))
* **cli:** 添加已同步文章的检测与显示 ([65c32c0](https://github.com/CaoMeiYouRen/momei/commit/65c32c0))
* **cli:** 添加语言选项以支持多语言同步 ([4226974](https://github.com/CaoMeiYouRen/momei/commit/4226974))
* **feed:** RSS 订阅链接美化 — 增加 xml-stylesheet 指向 feed-style.css ([c13b663](https://github.com/CaoMeiYouRen/momei/commit/c13b663))
* **image-migration:** 添加本地图片迁移功能 ([11e3314](https://github.com/CaoMeiYouRen/momei/commit/11e3314))
* **mcp-http:** 增加 MCP HTTP 传输与挂载功能 ([3f405e7](https://github.com/CaoMeiYouRen/momei/commit/3f405e7))
* **posts:** 新增近期热门文章列表（P2/[#16](https://github.com/CaoMeiYouRen/momei/issues/16)） ([b7b765d](https://github.com/CaoMeiYouRen/momei/commit/b7b765d))
* **post:** 添加更新时间和浏览量字段支持 ([193e0fc](https://github.com/CaoMeiYouRen/momei/commit/193e0fc))
* **rate-limit:** 新增 VIEWS 规则 + TEST_MODE 守卫 + test.yml 共享构建与 E2E 分片 ([b6b567a](https://github.com/CaoMeiYouRen/momei/commit/b6b567a))
* **sync-views:** 增强阅读量同步功能 ([bbf84b5](https://github.com/CaoMeiYouRen/momei/commit/bbf84b5))


### 🐛 Bug 修复

* **auth:** 为登录和注册表单添加 fluid 属性并优化样式 ([b0eefc3](https://github.com/CaoMeiYouRen/momei/commit/b0eefc3))
* **ci:** Release 工作流中缺少 momei-mcp-server 构建步骤，导致 nuxt typecheck 失败 ([b960945](https://github.com/CaoMeiYouRen/momei/commit/b960945))
* **ci:** 修复 CI 构建与测试失败 — mcp-server dist 缺失及 lint/test mock 不同步 ([3dc573b](https://github.com/CaoMeiYouRen/momei/commit/3dc573b))
* **cli:** WordPress WXR 解析中 GMT 日期字段应按 UTC 而非本地时区解析 ([0c316a7](https://github.com/CaoMeiYouRen/momei/commit/0c316a7))
* **cli:** 修复依赖兼容性及路径处理问题 ([57c5166](https://github.com/CaoMeiYouRen/momei/commit/57c5166))
* **demo-banner:** 修复暗色模式下 .demo-banner__stage 透明度问题 ([37b3877](https://github.com/CaoMeiYouRen/momei/commit/37b3877)), closes [#f1f5f9](https://github.com/CaoMeiYouRen/momei/issues/f1f5f9)
* **governance:** 新增 ESLint 类型债收紧治理的第五十七阶段切片 ([a7f0c60](https://github.com/CaoMeiYouRen/momei/commit/a7f0c60))
* **h3:** 锁定 h3 v1 版本并添加兼容性测试 ([d4807c1](https://github.com/CaoMeiYouRen/momei/commit/d4807c1))
* **i18n:** 补全 ja-JP、ko-KR、zh-TW 缺失的 perspective 国际化键 ([f7d1a58](https://github.com/CaoMeiYouRen/momei/commit/f7d1a58))
* **index.vue:** 移除不必要的 SSR 配置变量 ([e98221d](https://github.com/CaoMeiYouRen/momei/commit/e98221d))
* **mcp-server:** 在 package.json exports 中添加 types 条件以支持 TypeScript 类型解析 ([3476529](https://github.com/CaoMeiYouRen/momei/commit/3476529))
* **perf:** 上调 maxAsyncChunkJs 预算至 130KB 并创建 bundle 基线文件 ([06d4915](https://github.com/CaoMeiYouRen/momei/commit/06d4915)), closes [#30172701724](https://github.com/CaoMeiYouRen/momei/issues/30172701724)
* **test:** 修复 captcha 测试 \ mock 方式 ([36dcfdb](https://github.com/CaoMeiYouRen/momei/commit/36dcfdb))
* **test:** 适配 Nuxt 4.5.0 \ auto-import 变更，修复 40 个测试文件 ([966af0c](https://github.com/CaoMeiYouRen/momei/commit/966af0c))
* **typecheck:** 恢复 email-template-settings-panel.test.ts 中的 beforeEach 导入 ([42826fa](https://github.com/CaoMeiYouRen/momei/commit/42826fa))
* **umami-analytics:** 拒绝非 JSON 格式的原始字符串输入 ([dbc7430](https://github.com/CaoMeiYouRen/momei/commit/dbc7430))
* **vercel:** 添加 vercel-build 脚本预构建 momei-mcp-server ([999ac2a](https://github.com/CaoMeiYouRen/momei/commit/999ac2a))
* **vitest:** 添加 momei-mcp-server resolve alias 以修复 CI 模块解析失败 ([a90e31a](https://github.com/CaoMeiYouRen/momei/commit/a90e31a))


### 📦 代码重构

* **ai:** 使用 dayjs 优化 AI 任务清理时间计算 ([b56bfae](https://github.com/CaoMeiYouRen/momei/commit/b56bfae))
* **api-client:** 结构复用 — api-client 类型枚举收敛 + 接口重命名 ([2ab13f1](https://github.com/CaoMeiYouRen/momei/commit/2ab13f1))
* **api:** 合并首页三个 API 端点为单一 /api/posts/home ([721a563](https://github.com/CaoMeiYouRen/momei/commit/721a563))
* **cli:** 使用 exitCode 替代 process.exit 以改善异步流程 ([456f34f](https://github.com/CaoMeiYouRen/momei/commit/456f34f))
* **cli:** 重构限流器实现并修复 Hexo 解析兼容性 ([bcc9803](https://github.com/CaoMeiYouRen/momei/commit/bcc9803))
* **composables:** 响应式状态模型收敛 reactive→ref Step 2 - 后台列表页 9 处 reactive 对象迁移 ([a5bd2c7](https://github.com/CaoMeiYouRen/momei/commit/a5bd2c7))
* **middleware:** 重构限流中间件为可配置规则引擎 ([4556ee5](https://github.com/CaoMeiYouRen/momei/commit/4556ee5))
* **rate-limiter:** 优化令牌获取逻辑和错误检测 ([d74db19](https://github.com/CaoMeiYouRen/momei/commit/d74db19))
* **reactivity:** 完成 reactive→ref Step 1 迁移（5 文件登录/注册/权益/个人设置/安全设置） ([d3f7314](https://github.com/CaoMeiYouRen/momei/commit/d3f7314))
* **reactivity:** 完成 reactive→ref Step 3 迁移（settings-notifications/comments/submissions） ([405825c](https://github.com/CaoMeiYouRen/momei/commit/405825c))
* **schemas:** Zod Schema 复用治理第二批（候选 [#18](https://github.com/CaoMeiYouRen/momei/issues/18)） ([db424e4](https://github.com/CaoMeiYouRen/momei/commit/db424e4))
* **schemas:** 抽取 Ad Campaign + Ad Placement Zod schema 到 utils/schemas/ad.ts ([6216fed](https://github.com/CaoMeiYouRen/momei/commit/6216fed))
* **server:** 抽取 toDateOrNull/toDateOrUndefined 到独立工具文件，消除两处重复定义 ([c3554a1](https://github.com/CaoMeiYouRen/momei/commit/c3554a1)), closes [#3](https://github.com/CaoMeiYouRen/momei/issues/3)
* **sync-views:** 重构阅读量同步逻辑 ([00eb978](https://github.com/CaoMeiYouRen/momei/commit/00eb978))

# [1.23.0](https://github.com/CaoMeiYouRen/momei/compare/v1.22.0...v1.23.0) (2026-07-18)


### ✨ 新功能

* **ai-fallback:** 实现 AI 功能备用路线与自动降级 ([bbbd399](https://github.com/CaoMeiYouRen/momei/commit/bbbd399))
* **cli:** 添加导出命令以支持博客文章导出 ([1d00d4c](https://github.com/CaoMeiYouRen/momei/commit/1d00d4c))
* **external-api:** 新增分类/标签/灵感/文章版本外部接口及 CLI/MCP 支持 ([146dd23](https://github.com/CaoMeiYouRen/momei/commit/146dd23))


### 🐛 Bug 修复

* **ai-fallback:** 补齐 social-post 和 content-audit 的 fallback 支持 ([dc4b068](https://github.com/CaoMeiYouRen/momei/commit/dc4b068))
* **commercial-link-manager:** 修复社交链接验证逻辑 ([97da6e1](https://github.com/CaoMeiYouRen/momei/commit/97da6e1))
* **database:** 回退到 ESM import 方式，移除 createRequire 解决 CI 构建崩溃 ([d7951d7](https://github.com/CaoMeiYouRen/momei/commit/d7951d7))
* **database:** 惰性加载 better-sqlite3/mysql2 避免 Docker 等无 node_modules 环境启动崩溃 ([e784383](https://github.com/CaoMeiYouRen/momei/commit/e784383))
* **database:** 显式传入数据库驱动以绕过动态 require 问题 ([b873b92](https://github.com/CaoMeiYouRen/momei/commit/b873b92))
* **database:** 显式传入数据库驱动以绕过动态 require 问题 ([a40460e](https://github.com/CaoMeiYouRen/momei/commit/a40460e))
* **database:** 显式引入 Postgres 驱动以避免动态加载问题 ([4a35f5a](https://github.com/CaoMeiYouRen/momei/commit/4a35f5a))


### 📦 代码重构

* **api:** 提取公共请求参数解析逻辑 ([0d9b7a8](https://github.com/CaoMeiYouRen/momei/commit/0d9b7a8))
* **cli:** 重构命令行工具以使用共享的 API 客户端类型 ([96a6558](https://github.com/CaoMeiYouRen/momei/commit/96a6558))
* ESLint/类型债 3 组窄切片收敛 ([7e0cdad](https://github.com/CaoMeiYouRen/momei/commit/7e0cdad))
* 结构复用逻辑重复收敛 — 2 组抽象切片 ([e4cc0c3](https://github.com/CaoMeiYouRen/momei/commit/e4cc0c3))

# [1.22.0](https://github.com/CaoMeiYouRen/momei/compare/v1.21.1...v1.22.0) (2026-07-11)


### ✨ 新功能

* **api:** 新增文章管理功能 ([0e98e8e](https://github.com/CaoMeiYouRen/momei/commit/0e98e8e))


### 📦 代码重构

* **eslint:** 规则债 inventory 脚本 + no-explicit-any 窄切片 ([eae3a62](https://github.com/CaoMeiYouRen/momei/commit/eae3a62))
* **notification:** 添加调度时间字段支持 ([d977ad3](https://github.com/CaoMeiYouRen/momei/commit/d977ad3))
* **utils:** 完成单函数文件整合与逻辑重复检测脚本 ([8d098f2](https://github.com/CaoMeiYouRen/momei/commit/8d098f2))

## [1.21.1](https://github.com/CaoMeiYouRen/momei/compare/v1.21.0...v1.21.1) (2026-07-05)


### 🐛 Bug 修复

* **ci:** build 步骤设置 TEST_MODE，修复 seed-test 插件未执行的根因 ([1106639](https://github.com/CaoMeiYouRen/momei/commit/1106639))
* **seed-test:** 为 signUpEmail 添加 headers 参数，修复 CSRF 保护导致的用户创建失败 ([fe80263](https://github.com/CaoMeiYouRen/momei/commit/fe80263))
* **seed-test:** 修复 logger.error 参数数量超限 ([45c1a61](https://github.com/CaoMeiYouRen/momei/commit/45c1a61))
* **seed-test:** 添加详细日志和 asResponse 参数，调试 signUpEmail 失败原因 ([919119f](https://github.com/CaoMeiYouRen/momei/commit/919119f))
* **tags:** 更新平台标签渲染模式逻辑 ([8e0d1f3](https://github.com/CaoMeiYouRen/momei/commit/8e0d1f3))
* **tts:** 限制任务执行时长以防止整数溢出 ([4dbc0c4](https://github.com/CaoMeiYouRen/momei/commit/4dbc0c4))


### 📦 代码重构

* **benefits:** 优化项目结构和类型定义 ([bf0a9a0](https://github.com/CaoMeiYouRen/momei/commit/bf0a9a0))
* **dashboard:** 重构仪表盘样式和组件结构 ([21fd7b8](https://github.com/CaoMeiYouRen/momei/commit/21fd7b8))
* **helpers:** 导出 TranslateFn 类型以供其他模块使用 ([ca245d5](https://github.com/CaoMeiYouRen/momei/commit/ca245d5))

# [1.21.0](https://github.com/CaoMeiYouRen/momei/compare/v1.20.0...v1.21.0) (2026-06-27)


### ✨ 新功能

* **listmonk:** 添加远程活动调度功能 ([d47bef3](https://github.com/CaoMeiYouRen/momei/commit/d47bef3))
* **marketing:** 添加定时推送的取消和删除功能 ([b7e5673](https://github.com/CaoMeiYouRen/momei/commit/b7e5673))
* **post-distribution:** 增强预览渲染功能以支持内容配置文件 ([5821095](https://github.com/CaoMeiYouRen/momei/commit/5821095))
* **post-distribution:** 添加复制渲染后 HTML 功能 ([ef0e1f6](https://github.com/CaoMeiYouRen/momei/commit/ef0e1f6))


### 🐛 Bug 修复

* **distribution-tags:** 修复微信同步标签渲染模式返回值 ([9e98264](https://github.com/CaoMeiYouRen/momei/commit/9e98264))
* **distribution-template:** 修复公众号 URL 标签链接被二次替换 ([60aeb8f](https://github.com/CaoMeiYouRen/momei/commit/60aeb8f))
* **distribution:** 修复 WechatSync 标签尾注缺失和小红书版权格式问题 ([5a23e87](https://github.com/CaoMeiYouRen/momei/commit/5a23e87))
* **distribution:** 添加扩展预览控制器功能 ([a987a0e](https://github.com/CaoMeiYouRen/momei/commit/a987a0e))
* **i18n:** 修复首屏翻译模块加载及回退策略 ([78f3d85](https://github.com/CaoMeiYouRen/momei/commit/78f3d85))
* **nuxt.config:** 启用 PWA 功能并配置相关选项 ([e7bdc7b](https://github.com/CaoMeiYouRen/momei/commit/e7bdc7b))
* **perf:** 支持移动端 CWV 基线采集 ([f77158d](https://github.com/CaoMeiYouRen/momei/commit/f77158d))
* **request-feedback:** 添加服务器错误消息处理逻辑 ([a199f5b](https://github.com/CaoMeiYouRen/momei/commit/a199f5b))
* **security:** bump hono override to >=4.12.25 to resolve CVE GHSA-88fw-hqm2-52qc ([89a7731](https://github.com/CaoMeiYouRen/momei/commit/89a7731))
* **security:** resolve 3 high-risk dependency CVEs via pnpm overrides ([efbe95c](https://github.com/CaoMeiYouRen/momei/commit/efbe95c)), closes [hi#risk](https://github.com/hi/issues/risk)
* **settings:** 优化用户会话数据处理 ([9e114b4](https://github.com/CaoMeiYouRen/momei/commit/9e114b4))
* **tests:** complete commercial-link-manager.test API migration ([b60a55e](https://github.com/CaoMeiYouRen/momei/commit/b60a55e))
* **tests:** repair Phase 51 regressions in test suites ([f3a501f](https://github.com/CaoMeiYouRen/momei/commit/f3a501f))


### 📦 代码重构

* **distribution:** 重构扩展预览控制器逻辑 ([2884d62](https://github.com/CaoMeiYouRen/momei/commit/2884d62))
* **email:** 添加问候语选项并优化邮件模板链接 ([5c14222](https://github.com/CaoMeiYouRen/momei/commit/5c14222))
* **i18n:** 导出日期语言映射以供其他模块使用 ([5b051fe](https://github.com/CaoMeiYouRen/momei/commit/5b051fe))
* **types:** 收敛 SelectLocaleOption 类型定义至单一事实源 ([8d98574](https://github.com/CaoMeiYouRen/momei/commit/8d98574))
* **types:** 收窄类型断言与变量定义 ([d9a36b8](https://github.com/CaoMeiYouRen/momei/commit/d9a36b8))
* **types:** 迁移类型定义与运行时代码至正确目录 ([a48b698](https://github.com/CaoMeiYouRen/momei/commit/a48b698))
* 收敛重复代码与类型定义至统一事实源 ([a688a57](https://github.com/CaoMeiYouRen/momei/commit/a688a57))

# [1.20.0](https://github.com/CaoMeiYouRen/momei/compare/v1.19.0...v1.20.0) (2026-06-13)


### ⚡ 性能优化

* Phase 44 CWV 优化 — Logo 预加载 + CSS [@import](https://github.com/import) 扁平化 ([8669d0c](https://github.com/CaoMeiYouRen/momei/commit/8669d0c))
* **postgres:** 网络传输削减 — 公开列表移除 author.email 查询 + 详情移除非必要字段 ([80dc313](https://github.com/CaoMeiYouRen/momei/commit/80dc313))


### ✨ 新功能

* **analytics:** 添加 Umami 分析配置支持 ([d4a6e74](https://github.com/CaoMeiYouRen/momei/commit/d4a6e74))
* **api:** 增加查询参数处理工具函数 ([1753307](https://github.com/CaoMeiYouRen/momei/commit/1753307))
* **audit:** 添加 AI 评分生成和状态提示功能 ([f47375c](https://github.com/CaoMeiYouRen/momei/commit/f47375c))
* **friend-links:** 友链 RSS 聚合 — Blogroll Feed ([3fa5b92](https://github.com/CaoMeiYouRen/momei/commit/3fa5b92))
* **friend-link:** 后台友链管理新增「展示 RSS 动态」配置项 ([d580d6c](https://github.com/CaoMeiYouRen/momei/commit/d580d6c))
* **schema:** API Schema 覆盖 — 3 端点 RouterParam Zod 校验 + 2 测试 ([cf1a203](https://github.com/CaoMeiYouRen/momei/commit/cf1a203))
* 添加 Umami 自托管分析集成的相关文档与配置示例 ([efe4712](https://github.com/CaoMeiYouRen/momei/commit/efe4712))
* 添加用户 ID 支持到 AI 请求和翻译功能 ([2bcf60c](https://github.com/CaoMeiYouRen/momei/commit/2bcf60c))


### 🐛 Bug 修复

* **ai:** 增加生成图像提示的最大字符限制 ([ce0d069](https://github.com/CaoMeiYouRen/momei/commit/ce0d069))
* **date:** 优化日期格式化函数 ([003327a](https://github.com/CaoMeiYouRen/momei/commit/003327a))
* **deps:** sync lockfile overrides for hono@4.12.21, qs@6.15.2, brace-expansion@5.0.6 ([b5107a3](https://github.com/CaoMeiYouRen/momei/commit/b5107a3))
* **email:** 更新营销邮件模板以增强内容渲染 ([ee50cbb](https://github.com/CaoMeiYouRen/momei/commit/ee50cbb))
* **friend-link-feed:** 审计 blocker 修复 — ESM import + rate limit + 空结果缓存 ([432ac2e](https://github.com/CaoMeiYouRen/momei/commit/432ac2e))
* **i18n:** admin.json 补全 calendar.title，修复侧边栏加载时翻译缺失 ([a399c83](https://github.com/CaoMeiYouRen/momei/commit/a399c83))
* **i18n:** 将 show_rss_feed 从 feed.json 迁移至 admin-friend-links.json ([b06314b](https://github.com/CaoMeiYouRen/momei/commit/b06314b))
* **i18n:** 更新管理员路由模块以支持共享营销模块 ([36a9e43](https://github.com/CaoMeiYouRen/momei/commit/36a9e43))
* **lint:** 清除 friend-link-feed.ts 及 friend-links.vue 全部 warning ([d1deb78](https://github.com/CaoMeiYouRen/momei/commit/d1deb78))
* **lint:** 清除 Phase 48 引入的 3 处 lint warnings ([e969f02](https://github.com/CaoMeiYouRen/momei/commit/e969f02))
* **lint:** 清零全部 5 处既存 warning ([102fde2](https://github.com/CaoMeiYouRen/momei/commit/102fde2))
* **posts:** 添加重新推送功能及相关测试 ([52dabd7](https://github.com/CaoMeiYouRen/momei/commit/52dabd7))
* **schema:** friendLinkSchema 补全 showRssFeed 字段 ([e29e375](https://github.com/CaoMeiYouRen/momei/commit/e29e375))
* **test:** estimate test lint 修复回滚 — async/await 保留 + eslint-disable ([aacf1bc](https://github.com/CaoMeiYouRen/momei/commit/aacf1bc))
* **typecheck:** 审计 blocker 修复 — reduce accumulator type + remoteId narrowing ([53f1f1b](https://github.com/CaoMeiYouRen/momei/commit/53f1f1b))
* **typecheck:** 补全 FriendLinkItem / linkForm 的 showRssFeed 类型定义 ([e545baa](https://github.com/CaoMeiYouRen/momei/commit/e545baa))


### 📦 代码重构

* **ai:** 优化 AI 视觉提示词生成逻辑 ([9549d77](https://github.com/CaoMeiYouRen/momei/commit/9549d77))
* **ai:** 重构 TTS 请求逻辑以提高代码复用性 ([490b7fc](https://github.com/CaoMeiYouRen/momei/commit/490b7fc))
* **api:** 优化缓存调用方式 ([309bbae](https://github.com/CaoMeiYouRen/momei/commit/309bbae))
* **api:** 未使用 API 安全删除 — 2 端点 + 测试清理 ([15658bd](https://github.com/CaoMeiYouRen/momei/commit/15658bd))
* **formatDate:** 函数级复用 — 6 处自定义 formatDate → formatDateTime ([793e5af](https://github.com/CaoMeiYouRen/momei/commit/793e5af))
* **governance:** ESLint 窄切片 — 收敛 6 处生产代码 as any ([b704618](https://github.com/CaoMeiYouRen/momei/commit/b704618))
* **governance:** ESLint 窄切片 — 收敛 9 处 as any (≥5 模块) ([a949997](https://github.com/CaoMeiYouRen/momei/commit/a949997))
* **governance:** ESLint 类型债 — 3 组窄切片 (no-non-null-assertion + no-explicit-any) ([28e171f](https://github.com/CaoMeiYouRen/momei/commit/28e171f))
* **governance:** type 收敛 — AdAdapterConfig 统一到 types/ad.ts ([10eb6ff](https://github.com/CaoMeiYouRen/momei/commit/10eb6ff))
* **governance:** 结构复用 — 3 组类型收敛 ([2f09978](https://github.com/CaoMeiYouRen/momei/commit/2f09978))
* **governance:** 结构复用 — 3 组类型收敛 ([7ef401b](https://github.com/CaoMeiYouRen/momei/commit/7ef401b))
* **governance:** 页面路由规范化 — calendar/marketing → index.vue 目录模式 ([102b107](https://github.com/CaoMeiYouRen/momei/commit/102b107))
* **schema:** API Schema 覆盖与复用 — 3 组样板 ([09924a4](https://github.com/CaoMeiYouRen/momei/commit/09924a4))
* **settings:** 收敛设置模型类型定义与语言偏好处理 ([5c65cb9](https://github.com/CaoMeiYouRen/momei/commit/5c65cb9))
* **settings:** 重构 Umami 分析配置处理逻辑 ([fd3dede](https://github.com/CaoMeiYouRen/momei/commit/fd3dede))
* 优化可读性评分计算逻辑 ([1513755](https://github.com/CaoMeiYouRen/momei/commit/1513755))

# [1.19.0](https://github.com/CaoMeiYouRen/momei/compare/v1.18.0...v1.19.0) (2026-06-06)


### ⚡ 性能优化

* **windows:** build 挂起根因修复 — Nitro inline 瘦身 + sourceMap 关闭 + build:done 跳过 ([c8e5ba3](https://github.com/CaoMeiYouRen/momei/commit/c8e5ba3)), closes [#31836](https://github.com/CaoMeiYouRen/momei/issues/31836)
* **windows:** Vite server.warmup + resolve.extensions 收紧 ([227eca8](https://github.com/CaoMeiYouRen/momei/commit/227eca8))


### ✨ 新功能

* **calendar:** 添加内容日历与编辑排期 — 月/周日历视图 + 草稿管线看板 ([0966014](https://github.com/CaoMeiYouRen/momei/commit/0966014))
* **posts:** AI 内容多格式复用 — 一键生成社交帖子 ([e749f3d](https://github.com/CaoMeiYouRen/momei/commit/e749f3d)), closes [#audit](https://github.com/CaoMeiYouRen/momei/issues/audit)
* **posts:** 审计入口优化 + 审计失败 i18n 键 + force 参数修复 ([8b6d89f](https://github.com/CaoMeiYouRen/momei/commit/8b6d89f)), closes [#audit](https://github.com/CaoMeiYouRen/momei/issues/audit)
* **posts:** 添加 AI 内容审计 — 后台文章质量评分徽章与审计报告 ([4832e36](https://github.com/CaoMeiYouRen/momei/commit/4832e36))


### 🐛 Bug 修复

* **audit:** Phase 43 审计修复 — i18n nesting + sourceMap 跨平台 ([af20205](https://github.com/CaoMeiYouRen/momei/commit/af20205))
* **audit:** 审计评分消息从硬编码英文重构为 i18n 键系统 ([9dfc69c](https://github.com/CaoMeiYouRen/momei/commit/9dfc69c))
* **calendar:** 修复 i18n 加载、周视图、SelectButton 切换与语言过滤 ([13df506](https://github.com/CaoMeiYouRen/momei/commit/13df506))
* **calendar:** 修复审计发现 — 月导航数据刷新、CSS 选择器、类型统一 ([f443737](https://github.com/CaoMeiYouRen/momei/commit/f443737))
* **i18n:** Phase 42 合并遗漏 — 补全 common.year/month 键 + locale-modules 测试白名单 ([ab30fcc](https://github.com/CaoMeiYouRen/momei/commit/ab30fcc))
* **posts:** [@input](https://github.com/input) 兜底同步 title DOM 值到 model，防御 Firefox CI 下 fill() 不触发 v-model 的问题 ([82943a8](https://github.com/CaoMeiYouRen/momei/commit/82943a8))
* **posts:** CSS pointer-events + click.capture 双重阻断未保存草稿的语言切换 ([559f7e6](https://github.com/CaoMeiYouRen/momei/commit/559f7e6))
* **posts:** 修复翻译徽章点击时未保存内容处理逻辑 ([caf6fed](https://github.com/CaoMeiYouRen/momei/commit/caf6fed))
* **posts:** 修复翻译徽章点击时的未保存内容处理逻辑 ([c292aef](https://github.com/CaoMeiYouRen/momei/commit/c292aef))
* **posts:** 双重守卫 — DOM + model 直接读值替代 prop 传播，消除 CI 时序竞态 ([0a76198](https://github.com/CaoMeiYouRen/momei/commit/0a76198))
* **posts:** 在 Firefox 下语言切换前置拦截未保存草稿 ([5c98003](https://github.com/CaoMeiYouRen/momei/commit/5c98003))
* **posts:** 添加语言徽章点击事件的处理逻辑 ([c9feb2e](https://github.com/CaoMeiYouRen/momei/commit/c9feb2e))
* **posts:** 编辑页加载 admin-posts i18n 模块解决审计弹窗缺翻译 ([a4809e9](https://github.com/CaoMeiYouRen/momei/commit/a4809e9))
* **posts:** 翻译切换前 blur 编辑器以确保内容提交 ([3823775](https://github.com/CaoMeiYouRen/momei/commit/3823775))
* **posts:** 通过 ref 原生 DOM input 事件同步 title 值，根治 Firefox CI fill() 不触发 model 更新 ([baf6f0d](https://github.com/CaoMeiYouRen/momei/commit/baf6f0d))
* **typecheck:** Phase 42 合并遗漏 — relations 数组语法改为对象语法 ([de7e3c5](https://github.com/CaoMeiYouRen/momei/commit/de7e3c5))
* **typecheck:** SOCIAL_POST_PLATFORMS 空数组防护 — index[0] 可选链 + map nullish ([1264457](https://github.com/CaoMeiYouRen/momei/commit/1264457))


### 📦 代码重构

* **adapters:** 统一广告适配器配置类型 ([8bc7b4c](https://github.com/CaoMeiYouRen/momei/commit/8bc7b4c))
* **calendar:** 优化代码格式和审计版本号更新 ([6529d2c](https://github.com/CaoMeiYouRen/momei/commit/6529d2c))
* **eslint:** tighten api no-explicit-any slices ([c983b7b](https://github.com/CaoMeiYouRen/momei/commit/c983b7b))
* **eslint:** 三组 no-explicit-any 窄切片 — agreements/submissions API + AI utils ([001eafa](https://github.com/CaoMeiYouRen/momei/commit/001eafa))
* **eslint:** 第四组窄切片 — 消除 upload/setting 服务中的 explicit any ([3905895](https://github.com/CaoMeiYouRen/momei/commit/3905895))
* **governance:** ESLint 类型债窄切片 — 3 组规则族清零 + no-non-null-assertion 治理面扩增 ([d3068ab](https://github.com/CaoMeiYouRen/momei/commit/d3068ab))
* **governance:** 三组结构复用热点切片 — parseTaskResultRecord、requestVolcengineJWTToken、normalizeRoutePath 收敛 ([cc4ffa8](https://github.com/CaoMeiYouRen/momei/commit/cc4ffa8))
* **governance:** 结构复用治理 — commercial-link-manager 自重复 + 3 组热点切片 ([a9cf62f](https://github.com/CaoMeiYouRen/momei/commit/a9cf62f))
* **governance:** 结构复用治理 — SettingFieldMetadata + AgreementFormData 收敛 ([249eb90](https://github.com/CaoMeiYouRen/momei/commit/249eb90))
* **i18n:** duplicates 归属漂移收敛 — voice/actions 键统一至 common ([7bc309d](https://github.com/CaoMeiYouRen/momei/commit/7bc309d))
* **posts:** 优化归档请求的查询逻辑 ([3af52a1](https://github.com/CaoMeiYouRen/momei/commit/3af52a1))
* **posts:** 社交帖子平台配置化 — 复用现有平台体系 + 多平台支持 ([e7eb381](https://github.com/CaoMeiYouRen/momei/commit/e7eb381))
* **reuse:** 提取用户和分发共享类型 ([cd2e44f](https://github.com/CaoMeiYouRen/momei/commit/cd2e44f))
* **typeorm:** 迁移 select 旧语法为 TypeORM 1.0 兼容对象语法 ([2f655d2](https://github.com/CaoMeiYouRen/momei/commit/2f655d2))
* **utils:** 重构 JSON 克隆功能 ([537d5f6](https://github.com/CaoMeiYouRen/momei/commit/537d5f6))

# [1.18.0](https://github.com/CaoMeiYouRen/momei/compare/v1.17.0...v1.18.0) (2026-05-30)


### ✨ 新功能

* **auth:** 增加会话管理功能 ([d2a709f](https://github.com/CaoMeiYouRen/momei/commit/d2a709f))
* **posts:** 增强分发按钮功能与样式 ([da3234f](https://github.com/CaoMeiYouRen/momei/commit/da3234f))
* **wechat_mp:** 增加外链自动转文末引用功能 ([9c7a5eb](https://github.com/CaoMeiYouRen/momei/commit/9c7a5eb))
* **wechat_mp:** 实现微信公众号预览与复制功能 ([3f0989d](https://github.com/CaoMeiYouRen/momei/commit/3f0989d))


### 🐛 Bug 修复

* **auth:** 添加演示模式支持 ([48c6500](https://github.com/CaoMeiYouRen/momei/commit/48c6500))
* **feed:** 增强生成 Feed 功能与测试用例 ([494af72](https://github.com/CaoMeiYouRen/momei/commit/494af72))
* **post-distribution:** 修复加载错误提示信息 ([a08adbd](https://github.com/CaoMeiYouRen/momei/commit/a08adbd))
* **tts:** 添加语音资源 ID 解析和会话启动帧构建功能 ([38de6e0](https://github.com/CaoMeiYouRen/momei/commit/38de6e0))


### 📦 代码重构

* **ai:** 优化 AI 提供者类型处理逻辑 ([7d72043](https://github.com/CaoMeiYouRen/momei/commit/7d72043))
* **api:** 更新关系和选择字段的语法 ([a777c56](https://github.com/CaoMeiYouRen/momei/commit/a777c56))
* **asr:** 优化音频处理和错误处理逻辑 ([32e4932](https://github.com/CaoMeiYouRen/momei/commit/32e4932))
* **audit-simple-duplicates:** 优化全局桶构建逻辑 ([7c8d9cd](https://github.com/CaoMeiYouRen/momei/commit/7c8d9cd))
* **auth:** 重构认证会话管理逻辑 ([7894214](https://github.com/CaoMeiYouRen/momei/commit/7894214))
* **components:** 重构分发按钮相关逻辑以提高可读性和可维护性 ([6c2eecd](https://github.com/CaoMeiYouRen/momei/commit/6c2eecd))
* **components:** 重构商业链接管理器组件以使用共享组件 ([10731b6](https://github.com/CaoMeiYouRen/momei/commit/10731b6))
* **composables:** 完善多个 composable 的注释和文档说明 ([a908c39](https://github.com/CaoMeiYouRen/momei/commit/a908c39))
* **database:** 优化数据库连接初始化逻辑 ([356026e](https://github.com/CaoMeiYouRen/momei/commit/356026e))
* **database:** 重构数据库连接逻辑以提高可维护性和可重用性 ([d6bd00f](https://github.com/CaoMeiYouRen/momei/commit/d6bd00f))
* **i18n:** 优化国际化文案复用治理与测试覆盖 ([b7c0ea2](https://github.com/CaoMeiYouRen/momei/commit/b7c0ea2))
* **i18n:** 更新语言支持与 SEO 配置 ([db828ee](https://github.com/CaoMeiYouRen/momei/commit/db828ee))
* **i18n:** 统一刷新文案为通用键值 ([a4840bc](https://github.com/CaoMeiYouRen/momei/commit/a4840bc))
* **nuxt.config:** 优化 Windows 本地开发配置 ([4340004](https://github.com/CaoMeiYouRen/momei/commit/4340004))
* **post-distribution:** 重构分发访问控制逻辑 ([a1395e2](https://github.com/CaoMeiYouRen/momei/commit/a1395e2))
* **posts:** 隐藏匿名主页卡片的作者邮箱信息 ([ca578a9](https://github.com/CaoMeiYouRen/momei/commit/ca578a9))
* **translation:** 更新查询选项处理逻辑 ([f80424c](https://github.com/CaoMeiYouRen/momei/commit/f80424c))
* **tts:** 添加音色规范化和资源 ID 解析功能 ([c9efbd2](https://github.com/CaoMeiYouRen/momei/commit/c9efbd2))
* **workflow:** 优化发布工作流与回归检查顺序 ([355d3be](https://github.com/CaoMeiYouRen/momei/commit/355d3be))
* 重命名删除确认函数并更新相关测试用例 ([eb3eed0](https://github.com/CaoMeiYouRen/momei/commit/eb3eed0))
* 重命名删除确认函数并重构相关逻辑 ([a5cc32d](https://github.com/CaoMeiYouRen/momei/commit/a5cc32d))
* 重构模型解析和错误处理逻辑 ([f68cc49](https://github.com/CaoMeiYouRen/momei/commit/f68cc49))

# [1.17.0](https://github.com/CaoMeiYouRen/momei/compare/v1.16.0...v1.17.0) (2026-05-16)


### ✨ 新功能

* **ad:** 添加广告位和广告活动相关接口及功能 ([588c11e](https://github.com/CaoMeiYouRen/momei/commit/588c11e))
* **performance:** 添加性能监控和日志记录功能 ([9484ace](https://github.com/CaoMeiYouRen/momei/commit/9484ace))
* 添加 Windows 本地开发模式支持 ([2b116ca](https://github.com/CaoMeiYouRen/momei/commit/2b116ca))


### 🐛 Bug 修复

* **admin:** 引入 CreatorStatsPanel 组件 ([1550ce2](https://github.com/CaoMeiYouRen/momei/commit/1550ce2))
* **creator-stats-panel:** 添加 refreshSignal 属性以支持父组件刷新 ([f262091](https://github.com/CaoMeiYouRen/momei/commit/f262091))
* **creator-stats-panel:** 添加创作者统计面板的功能和国际化支持 ([debb497](https://github.com/CaoMeiYouRen/momei/commit/debb497))
* **database:** 更新 typeorm 适配器以支持 consumeOne 方法 ([410277a](https://github.com/CaoMeiYouRen/momei/commit/410277a))
* **tts:** prevent double processing of frontend-direct TTS tasks ([9a296e0](https://github.com/CaoMeiYouRen/momei/commit/9a296e0))
* **volcengine:** 添加语音和播客相关的帧构建函数 ([ba98ae1](https://github.com/CaoMeiYouRen/momei/commit/ba98ae1))
* 优化 ANSI 转义字符处理逻辑 ([1885767](https://github.com/CaoMeiYouRen/momei/commit/1885767))


### 📦 代码重构

* **api:** 优化设置项的布尔值处理逻辑 ([1fe2722](https://github.com/CaoMeiYouRen/momei/commit/1fe2722))
* **middleware:** 优化安装态探测与日志记录机制 ([00d54c3](https://github.com/CaoMeiYouRen/momei/commit/00d54c3))
* **middleware:** 收紧数据库初始化逻辑 ([41e3916](https://github.com/CaoMeiYouRen/momei/commit/41e3916))
* **perf:** 优化 Nuxt 启动命令和内存配置 ([90bd663](https://github.com/CaoMeiYouRen/momei/commit/90bd663))
* **perf:** 优化命令行执行和进程管理逻辑 ([771242a](https://github.com/CaoMeiYouRen/momei/commit/771242a))
* **perf:** 移除不必要的 max-lines 例外文件配置 ([9c9e2f4](https://github.com/CaoMeiYouRen/momei/commit/9c9e2f4))
* **post-export:** 格式化音频持续时间为 "hh:mm:ss" 字符串 ([84aa67c](https://github.com/CaoMeiYouRen/momei/commit/84aa67c))
* **tts-credentials:** 优化凭证生成逻辑 ([d0a9f22](https://github.com/CaoMeiYouRen/momei/commit/d0a9f22))
* **tts-credentials:** 更新 TTS 单向流式端点为双向流式 WebSocket 端点 ([7439641](https://github.com/CaoMeiYouRen/momei/commit/7439641))
* **tts-credentials:** 更新 TTS 双向流式 WebSocket 端点描述 ([3191441](https://github.com/CaoMeiYouRen/momei/commit/3191441))
* **tts-credentials:** 更新 Volcengine 配置获取逻辑 ([920b2bb](https://github.com/CaoMeiYouRen/momei/commit/920b2bb))
* **tts-volcengine:** 实现基于 WebSocket 的语音合成功能 ([e2cd943](https://github.com/CaoMeiYouRen/momei/commit/e2cd943))
* 将 Cron 注册逻辑改为仅生产环境自动启用，非生产环境需显式设置 ([e18c5df](https://github.com/CaoMeiYouRen/momei/commit/e18c5df))
* 更新 Windows 本地 Dev / Build 性能治理文档 ([368e292](https://github.com/CaoMeiYouRen/momei/commit/368e292))

# [1.16.0](https://github.com/CaoMeiYouRen/momei/compare/v1.15.0...v1.16.0) (2026-05-09)


### ✨ 新功能

* **admin:** 添加创作者统计功能 ([68ad449](https://github.com/CaoMeiYouRen/momei/commit/68ad449))
* **api:** 增加前端直连 TTS 任务处理与结算功能 ([0ba4f29](https://github.com/CaoMeiYouRen/momei/commit/0ba4f29))
* **api:** 将多个接口的查询参数和路由参数迁移到共享 schema 中 ([6b27283](https://github.com/CaoMeiYouRen/momei/commit/6b27283))
* **api:** 添加 API 校验治理文档及相关模式 ([8df6834](https://github.com/CaoMeiYouRen/momei/commit/8df6834))
* **api:** 添加前端直连 TTS 功能 ([591a80f](https://github.com/CaoMeiYouRen/momei/commit/591a80f))
* **api:** 重构 TTS 任务创建逻辑为共享 helper ([fb730e9](https://github.com/CaoMeiYouRen/momei/commit/fb730e9))
* **app-footer:** 添加增强包链接至页脚 ([c00e501](https://github.com/CaoMeiYouRen/momei/commit/c00e501))
* **dashboard:** 添加创作者指标卡组件及其测试用例 ([86ada08](https://github.com/CaoMeiYouRen/momei/commit/86ada08))
* **enhanced_pack:** 添加增强包功能页面及相关内容 ([47a3db2](https://github.com/CaoMeiYouRen/momei/commit/47a3db2))
* **enhanced_pack:** 添加多语言内容资产化功能及相关内容 ([8ce3f20](https://github.com/CaoMeiYouRen/momei/commit/8ce3f20))
* **legal-agreement:** 新增法律协议页面组合逻辑和组件重构 ([a6b2fef](https://github.com/CaoMeiYouRen/momei/commit/a6b2fef))
* **search:** 添加公开搜索结果的短 TTL 缓存功能 ([eb100c0](https://github.com/CaoMeiYouRen/momei/commit/eb100c0))
* **tts:** 完成 TTS 前端直出设计 ([ffe2be4](https://github.com/CaoMeiYouRen/momei/commit/ffe2be4))
* **tts:** 更新火山引擎 WebSocket 端点及凭证有效期配置 ([2da1f0e](https://github.com/CaoMeiYouRen/momei/commit/2da1f0e))
* **tts:** 添加前端直连提示与状态管理 ([a9ae640](https://github.com/CaoMeiYouRen/momei/commit/a9ae640))
* **tts:** 添加文本、语言和语速参数以支持 TTS 元数据回写 ([51cb5e9](https://github.com/CaoMeiYouRen/momei/commit/51cb5e9))
* **tts:** 添加文本长度参数以支持计费统计 ([ff27168](https://github.com/CaoMeiYouRen/momei/commit/ff27168))
* **waitlist:** 添加候补名单功能 ([446c53f](https://github.com/CaoMeiYouRen/momei/commit/446c53f))


### 🐛 Bug 修复

* **admin:** 优化创作者统计面板组件 ([a3b14e6](https://github.com/CaoMeiYouRen/momei/commit/a3b14e6))
* **api:** 添加分类公开列表的显式泛型调用 ([cbb4655](https://github.com/CaoMeiYouRen/momei/commit/cbb4655))
* **benefit-waitlist:** 优化等待列表服务中的数据处理逻辑 ([a74dbd3](https://github.com/CaoMeiYouRen/momei/commit/a74dbd3))
* **database:** 修复数据库初始化竞态问题 ([8a1adfc](https://github.com/CaoMeiYouRen/momei/commit/8a1adfc))
* **i18n:** 添加直连模式的 TTS 和播客翻译项 ([71df40f](https://github.com/CaoMeiYouRen/momei/commit/71df40f))
* **media-task-monitor:** 移除可恢复媒体任务扫描项中的错误字段 ([e5babe9](https://github.com/CaoMeiYouRen/momei/commit/e5babe9))
* **scripts:** 优化文档行数检查输出格式 ([57fa4df](https://github.com/CaoMeiYouRen/momei/commit/57fa4df))
* **taxonomy-post-page:** 添加 404 错误处理界面 ([b4f2310](https://github.com/CaoMeiYouRen/momei/commit/b4f2310))
* **tts:** 修正 TTS 完成提示信息的翻译路径 ([3bb1df3](https://github.com/CaoMeiYouRen/momei/commit/3bb1df3))
* **tts:** 修正元数据回写 API 的请求方法为 PUT ([47c8774](https://github.com/CaoMeiYouRen/momei/commit/47c8774))
* **use-post-editor-voice:** 添加云端语音配置与错误处理优化 ([c4daa0c](https://github.com/CaoMeiYouRen/momei/commit/c4daa0c))
* 添加对 AITask stale compensation 扫描的字段选择验证 ([29f5ff1](https://github.com/CaoMeiYouRen/momei/commit/29f5ff1))


### 📦 代码重构

* **ad-injection:** 更新广告位元数据类型为未知类型 ([15f1380](https://github.com/CaoMeiYouRen/momei/commit/15f1380))
* **ad:** 更新广告配置类型为未知类型并优化错误处理 ([cfe8293](https://github.com/CaoMeiYouRen/momei/commit/cfe8293))
* **api:** 优化 TTS 元数据处理逻辑 ([228fcb7](https://github.com/CaoMeiYouRen/momei/commit/228fcb7))
* **api:** 优化公开列表查询逻辑 ([efb9f66](https://github.com/CaoMeiYouRen/momei/commit/efb9f66))
* **api:** 优化创作者统计功能的聚合粒度处理 ([1b3e968](https://github.com/CaoMeiYouRen/momei/commit/1b3e968))
* **api:** 移除未使用的类型导入 ([59be2f0](https://github.com/CaoMeiYouRen/momei/commit/59be2f0))
* **asr:** 复用 PCM 转换工具以减少行数 ([301d913](https://github.com/CaoMeiYouRen/momei/commit/301d913))
* **auth-card:** 移除 AuthCard 组件中的 i18n 绑定 ([a92ae9e](https://github.com/CaoMeiYouRen/momei/commit/a92ae9e))
* **auth:** 添加认证卡组件并重构重置密码和忘记密码页面 ([fcdd121](https://github.com/CaoMeiYouRen/momei/commit/fcdd121))
* **composables:** 收敛类型与错误处理逻辑 ([ea3eb65](https://github.com/CaoMeiYouRen/momei/commit/ea3eb65))
* **composables:** 收窄 use-tts-task 中的 any 类型使用 ([10b12f7](https://github.com/CaoMeiYouRen/momei/commit/10b12f7))
* **eslint:** 收紧 composables 子桶非空断言规则 ([8467fa0](https://github.com/CaoMeiYouRen/momei/commit/8467fa0))
* **parser:** 更新 HTML 转换逻辑以使用新的工具函数 ([72b04b0](https://github.com/CaoMeiYouRen/momei/commit/72b04b0))
* **settings:** 优化通知设置页面的国际化处理 ([a209c41](https://github.com/CaoMeiYouRen/momei/commit/a209c41))
* **taxonomy:** 优化分类与标签路径构建逻辑 ([9b0a556](https://github.com/CaoMeiYouRen/momei/commit/9b0a556))
* **taxonomy:** 优化分类和标签页面的 API 请求逻辑 ([68f3a6b](https://github.com/CaoMeiYouRen/momei/commit/68f3a6b))
* **taxonomy:** 添加分类和标签页面组件 ([b510bc1](https://github.com/CaoMeiYouRen/momei/commit/b510bc1))
* **tts:** 优化二进制帧构建逻辑 ([ed12628](https://github.com/CaoMeiYouRen/momei/commit/ed12628))
* **tts:** 优化前端直连逻辑与状态管理 ([76639a7](https://github.com/CaoMeiYouRen/momei/commit/76639a7))
* **tts:** 优化音频流式读取与进度更新逻辑 ([e43a476](https://github.com/CaoMeiYouRen/momei/commit/e43a476))
* **tts:** 重构 TTS 任务处理逻辑 ([84df6ff](https://github.com/CaoMeiYouRen/momei/commit/84df6ff))
* **upload:** 增强上传服务与文章访问控制的文档注释 ([de963c2](https://github.com/CaoMeiYouRen/momei/commit/de963c2))
* **voice-popover:** 重构语音弹出框样式并优化结构 ([32d3bc8](https://github.com/CaoMeiYouRen/momei/commit/32d3bc8))
* 收敛重复类型定义至单一文件 ([7d5535a](https://github.com/CaoMeiYouRen/momei/commit/7d5535a))
* 更新存量代码注释治理内容 ([667a699](https://github.com/CaoMeiYouRen/momei/commit/667a699))

# [1.15.0](https://github.com/CaoMeiYouRen/momei/compare/v1.14.0...v1.15.0) (2026-04-25)


### ✨ 新功能

* **admin-ai:** 增加任务详情加载功能 ([8615558](https://github.com/CaoMeiYouRen/momei/commit/8615558))
* **api:** 增强 API 类型安全与错误处理 ([d861917](https://github.com/CaoMeiYouRen/momei/commit/d861917))
* **comment:** 增加评论翻译功能及跨语言提示 ([4aeb56b](https://github.com/CaoMeiYouRen/momei/commit/4aeb56b))
* **friend-links:** 增加友链元信息接口的本地化支持 ([37fa5dd](https://github.com/CaoMeiYouRen/momei/commit/37fa5dd))
* **friend-links:** 添加友链管理功能及国际化支持 ([c62a79f](https://github.com/CaoMeiYouRen/momei/commit/c62a79f))
* **governance:** 完成存量代码注释治理首轮并固化 JSDoc 模板 ([03f98a9](https://github.com/CaoMeiYouRen/momei/commit/03f98a9))
* **governance:** 添加 ESLint / 类型债治理文档及相关配置 ([6cdc601](https://github.com/CaoMeiYouRen/momei/commit/6cdc601))
* **governance:** 添加存量代码注释治理与注释漂移治理文档及相关注释 ([3d1e553](https://github.com/CaoMeiYouRen/momei/commit/3d1e553))
* **hexo-sync:** 新增 Hexo 风格文章仓库同步能力 ([b77a9fd](https://github.com/CaoMeiYouRen/momei/commit/b77a9fd))
* **hexorepositorysync:** 添加 Hexo 仓库同步功能 ([ebd510d](https://github.com/CaoMeiYouRen/momei/commit/ebd510d))
* **i18n:** 增强国际化审计功能 ([0440a93](https://github.com/CaoMeiYouRen/momei/commit/0440a93))
* **i18n:** 完善 admin-posts 模块的翻译内容 ([c4313b3](https://github.com/CaoMeiYouRen/momei/commit/c4313b3))
* **i18n:** 更新多语言支持和管理界面文本 ([2a94258](https://github.com/CaoMeiYouRen/momei/commit/2a94258))
* **markdown-editor:** 添加 Markdown 编辑器功能和代码复制支持 ([a7c170d](https://github.com/CaoMeiYouRen/momei/commit/a7c170d))
* **pagination:** 添加安全解析分页查询功能 ([cf20841](https://github.com/CaoMeiYouRen/momei/commit/cf20841))
* **post-list-query:** 添加语言回退过滤器功能 ([f65e610](https://github.com/CaoMeiYouRen/momei/commit/f65e610))
* **seo:** 增加页面 SEO 相关功能 ([3fb4b4e](https://github.com/CaoMeiYouRen/momei/commit/3fb4b4e))
* 新增 评论区 AI 翻译功能 ([5ac60f7](https://github.com/CaoMeiYouRen/momei/commit/5ac60f7))
* 添加标签页面的结构化数据和 SEO 优化 ([03cff13](https://github.com/CaoMeiYouRen/momei/commit/03cff13))
* 统一字符串列表解析逻辑 ([21981ca](https://github.com/CaoMeiYouRen/momei/commit/21981ca))


### 🐛 Bug 修复

* **admin-posts:** 添加文章管理功能及国际化支持 ([630a968](https://github.com/CaoMeiYouRen/momei/commit/630a968))
* **email:** 添加邮件模板的运行时字段支持 ([c078ff1](https://github.com/CaoMeiYouRen/momei/commit/c078ff1))
* **external-feed-panel:** 优化测试用例结构 ([c638a89](https://github.com/CaoMeiYouRen/momei/commit/c638a89))
* **external-feed:** 处理无标题项的情况 ([3f8a2b3](https://github.com/CaoMeiYouRen/momei/commit/3f8a2b3))
* **governance:** 完成 ESLint / 类型债第二轮收紧 ([88149f4](https://github.com/CaoMeiYouRen/momei/commit/88149f4))
* **i18n:** 优化仓库同步信息的本地化文本 ([20b0e69](https://github.com/CaoMeiYouRen/momei/commit/20b0e69))
* **i18n:** 添加用户协议管理功能的国际化支持 ([a1ac635](https://github.com/CaoMeiYouRen/momei/commit/a1ac635))
* **settings:** 优化设置字段解析逻辑 ([4029d45](https://github.com/CaoMeiYouRen/momei/commit/4029d45))
* **settings:** 添加外部源编辑器功能 ([c26556b](https://github.com/CaoMeiYouRen/momei/commit/c26556b))


### 📦 代码重构

* **ai:** 统一去除末尾斜杠的处理逻辑 ([de1371a](https://github.com/CaoMeiYouRen/momei/commit/de1371a))
* **asr:** 使用 toWebSocketBuffer 函数发送数据 ([ef7ff9c](https://github.com/CaoMeiYouRen/momei/commit/ef7ff9c))
* **database:** 增加数据库就绪检查功能 ([b67a2bb](https://github.com/CaoMeiYouRen/momei/commit/b67a2bb))
* **governance:** 更新 Hexo 仓库同步为远程仓库同步 ([dc95edf](https://github.com/CaoMeiYouRen/momei/commit/dc95edf))
* **i18n:** 重构国际化动态键处理逻辑 ([8921e65](https://github.com/CaoMeiYouRen/momei/commit/8921e65))
* **settings:** 增强设置 API 的类型处理逻辑 ([8bc931d](https://github.com/CaoMeiYouRen/momei/commit/8bc931d))
* **third-party-settings:** 优化外部源设置模型绑定 ([c7a5eb6](https://github.com/CaoMeiYouRen/momei/commit/c7a5eb6))
* 优化效果挂载条件 ([3cfa247](https://github.com/CaoMeiYouRen/momei/commit/3cfa247))

# [1.14.0](https://github.com/CaoMeiYouRen/momei/compare/v1.13.0...v1.14.0) (2026-04-18)


### ✨ 新功能

* **admin-content-insights:** 添加内容洞察趋势点功能 ([24faa23](https://github.com/CaoMeiYouRen/momei/commit/24faa23))
* **admin:** 添加内容洞察 API 及相关功能 ([f6fc530](https://github.com/CaoMeiYouRen/momei/commit/f6fc530))
* **api:** 增强 PostgreSQL 查询与数据库出网流量治理功能 ([e77c202](https://github.com/CaoMeiYouRen/momei/commit/e77c202))
* **api:** 增强分类和标签的帖子计数查询功能 ([8b8006e](https://github.com/CaoMeiYouRen/momei/commit/8b8006e))
* **api:** 增强缓存机制与性能优化 ([1639afc](https://github.com/CaoMeiYouRen/momei/commit/1639afc))
* **api:** 增强缓存机制与接口优化 ([3dc01ec](https://github.com/CaoMeiYouRen/momei/commit/3dc01ec))
* **api:** 增强缓存机制以提高性能 ([069cacb](https://github.com/CaoMeiYouRen/momei/commit/069cacb))
* **api:** 提取公共分页逻辑到 useTaxonomyPostPage 组合式函数 ([9358176](https://github.com/CaoMeiYouRen/momei/commit/9358176))
* **api:** 收紧 ESLint 规则与优化类型参数使用 ([5de43e8](https://github.com/CaoMeiYouRen/momei/commit/5de43e8))
* **article-share:** 添加文章分享功能 ([ea5f3d8](https://github.com/CaoMeiYouRen/momei/commit/ea5f3d8))
* **components:** 添加商业链接管理器的测试用例 ([dc4e969](https://github.com/CaoMeiYouRen/momei/commit/dc4e969))
* **config:** 增强配置加载逻辑与测试用例 ([8728d06](https://github.com/CaoMeiYouRen/momei/commit/8728d06))
* **distribution:** 增强分发功能与观察机制 ([7d26899](https://github.com/CaoMeiYouRen/momei/commit/7d26899))
* **i18n:** 添加重复文案审计脚本及测试用例 ([a1415de](https://github.com/CaoMeiYouRen/momei/commit/a1415de))
* **i18n:** 统一社交平台名称管理 ([e152975](https://github.com/CaoMeiYouRen/momei/commit/e152975))
* **search:** 增强搜索功能与快捷键支持 ([66bf8a4](https://github.com/CaoMeiYouRen/momei/commit/66bf8a4))
* **share:** 优化分享功能与样式 ([62a3e56](https://github.com/CaoMeiYouRen/momei/commit/62a3e56))
* **wechatsync:** 添加微信同步观察功能及相关结构 ([cb564d6](https://github.com/CaoMeiYouRen/momei/commit/cb564d6))


### 🐛 Bug 修复

* **api:** 处理空内容语言查询参数 ([bd61b59](https://github.com/CaoMeiYouRen/momei/commit/bd61b59))
* **app-header:** 修复管理员链接图标位置 ([0544ef5](https://github.com/CaoMeiYouRen/momei/commit/0544ef5))
* **feed:** 修复生成的 Feed 描述和版权信息 ([3fb853f](https://github.com/CaoMeiYouRen/momei/commit/3fb853f))
* **i18n:** 添加小红书兼容性支持 ([4a17887](https://github.com/CaoMeiYouRen/momei/commit/4a17887))
* **middleware:** 添加数据库准备中间件及其测试 ([ba1101d](https://github.com/CaoMeiYouRen/momei/commit/ba1101d))
* **posts:** 修复分发失败错误信息提示 ([0f8620d](https://github.com/CaoMeiYouRen/momei/commit/0f8620d))
* **posts:** 更新离开确认提示信息 ([37c4cd5](https://github.com/CaoMeiYouRen/momei/commit/37c4cd5))
* **share:** 修复分享链接生成逻辑 ([d883ee3](https://github.com/CaoMeiYouRen/momei/commit/d883ee3))
* 修复分类/标签页与 RSS/站点地图链路异常 ([6aa5fa4](https://github.com/CaoMeiYouRen/momei/commit/6aa5fa4))
* 添加微信同步和分发预览相关测试用例 ([d2b4a2d](https://github.com/CaoMeiYouRen/momei/commit/d2b4a2d))


### 📦 代码重构

* **ai:** 优化配额策略逻辑与注释 ([39475d6](https://github.com/CaoMeiYouRen/momei/commit/39475d6))
* **api:** 统一查询字段命名规范 ([b54349e](https://github.com/CaoMeiYouRen/momei/commit/b54349e))
* **api:** 重构缓存逻辑与接口 ([8e2d583](https://github.com/CaoMeiYouRen/momei/commit/8e2d583))
* 优化 TypeScript 规则配置 ([20f03e2](https://github.com/CaoMeiYouRen/momei/commit/20f03e2))
* 优化接口缓存逻辑与异步导入 ([0a1179d](https://github.com/CaoMeiYouRen/momei/commit/0a1179d))
* 优化注释与代码逻辑 ([4a3ab39](https://github.com/CaoMeiYouRen/momei/commit/4a3ab39))
* 简化微信同步 Markdown 处理逻辑 ([b83ba2f](https://github.com/CaoMeiYouRen/momei/commit/b83ba2f))
* 重构分类和标签查询逻辑 ([c320fc0](https://github.com/CaoMeiYouRen/momei/commit/c320fc0))

# [1.13.0](https://github.com/CaoMeiYouRen/momei/compare/v1.12.0...v1.13.0) (2026-04-11)


### ✨ 新功能

* **ai:** 添加媒体任务监控与补偿机制 ([f5c13d7](https://github.com/CaoMeiYouRen/momei/commit/f5c13d7))
* **article-sponsor:** 扩展社交与赞助平台支持 ([5d7d1c8](https://github.com/CaoMeiYouRen/momei/commit/5d7d1c8))
* **article:** 增加文章内容安全处理功能 ([c12335e](https://github.com/CaoMeiYouRen/momei/commit/c12335e))
* **asr:** 优化实时语音识别鉴权有效期管理 ([fec8fef](https://github.com/CaoMeiYouRen/momei/commit/fec8fef))
* **eslint:** 收紧生产环境 TS 代码的 ESLint 规则 ([4035905](https://github.com/CaoMeiYouRen/momei/commit/4035905))
* **installation:** 增加安装环境诊断功能 ([e5809f6](https://github.com/CaoMeiYouRen/momei/commit/e5809f6))
* **post:** 添加相关文章推荐功能 ([4d1f415](https://github.com/CaoMeiYouRen/momei/commit/4d1f415))
* **routes:** 重构分类与标签路由处理逻辑 ([f899f58](https://github.com/CaoMeiYouRen/momei/commit/f899f58))
* **tags:** 重构标签管理页面 ([39dc7e4](https://github.com/CaoMeiYouRen/momei/commit/39dc7e4))


### 🐛 Bug 修复

* **app-header:** 更新管理员链接显示逻辑 ([c389c55](https://github.com/CaoMeiYouRen/momei/commit/c389c55))
* **cli:** 忽略 pnpm 参数分隔符并继续解析转发选项 ([ea8f5aa](https://github.com/CaoMeiYouRen/momei/commit/ea8f5aa))
* **dependency-risk:** 增强依赖风险告警同步功能 ([220d343](https://github.com/CaoMeiYouRen/momei/commit/220d343))
* **nuxt.config:** 优化客户端手动分块配置 ([528c269](https://github.com/CaoMeiYouRen/momei/commit/528c269))
* **package:** 更新 unhead 依赖版本至 2.1.13 ([38d13cb](https://github.com/CaoMeiYouRen/momei/commit/38d13cb))
* **table-of-contents:** 增强目录组件的标题锚点处理 ([f69360e](https://github.com/CaoMeiYouRen/momei/commit/f69360e))
* **task-scheduler:** 添加媒体任务补偿到定时任务扫描中 ([a0628af](https://github.com/CaoMeiYouRen/momei/commit/a0628af))
* 添加 onboarding 样式并移除冗余引用 ([23d4c03](https://github.com/CaoMeiYouRen/momei/commit/23d4c03))


### 📦 代码重构

* **api:** 优化内容访问异常映射与解锁凭据管理 ([af1fee3](https://github.com/CaoMeiYouRen/momei/commit/af1fee3))
* **api:** 增强内容访问控制与密码解锁逻辑 ([1772a50](https://github.com/CaoMeiYouRen/momei/commit/1772a50))
* **api:** 实施 ESLint 规则收紧治理首批实装 ([08322aa](https://github.com/CaoMeiYouRen/momei/commit/08322aa))
* **api:** 统一返回对象格式为 plain object ([0467486](https://github.com/CaoMeiYouRen/momei/commit/0467486))
* **eslint:** 扩展规则收紧范围至全量生产 TS ([9a8d528](https://github.com/CaoMeiYouRen/momei/commit/9a8d528))
* **installation-doc-links:** 重构文档链接构建逻辑 ([c52e8ca](https://github.com/CaoMeiYouRen/momei/commit/c52e8ca))
* **tests:** 优化测试用例中的 mock 数据构造 ([fb42017](https://github.com/CaoMeiYouRen/momei/commit/fb42017))
* **utils:** 重构 HTML 处理工具函数 ([c7a406a](https://github.com/CaoMeiYouRen/momei/commit/c7a406a))

# [1.12.0](https://github.com/CaoMeiYouRen/momei/compare/v1.11.0...v1.12.0) (2026-04-05)


### ✨ 新功能

* **api:** 优化公开设置获取逻辑 ([6404b02](https://github.com/CaoMeiYouRen/momei/commit/6404b02))
* **app-header:** 增加管理员快捷方式按钮及其测试用例 ([29fde04](https://github.com/CaoMeiYouRen/momei/commit/29fde04))
* **date:** 增加获取 UTC 日期部分的功能 ([40c932b](https://github.com/CaoMeiYouRen/momei/commit/40c932b))
* **external-feed:** 添加外部动态缓存刷新功能 ([3dc6953](https://github.com/CaoMeiYouRen/momei/commit/3dc6953))
* **external-feed:** 添加外部源聚合功能 ([d613127](https://github.com/CaoMeiYouRen/momei/commit/d613127))
* **github:** 添加外部 Skills 准入清单与治理机制 ([a5cf119](https://github.com/CaoMeiYouRen/momei/commit/a5cf119))
* **i18n:** 支持可读时长格式的设置 ([f56acce](https://github.com/CaoMeiYouRen/momei/commit/f56acce))
* **review-gate:** 增加重复代码检测自动化支持 ([1892cff](https://github.com/CaoMeiYouRen/momei/commit/1892cff))
* **security:** 增强本地环境变量加载支持 ([0aa4a14](https://github.com/CaoMeiYouRen/momei/commit/0aa4a14))
* **security:** 添加 GitHub 安全告警检查脚本及相关功能 ([e0ff322](https://github.com/CaoMeiYouRen/momei/commit/e0ff322))
* **shared:** 添加字符串列表处理工具函数 ([4316912](https://github.com/CaoMeiYouRen/momei/commit/4316912))
* **shared:** 添加字符串和 URL 处理工具函数及相关测试 ([8ad552b](https://github.com/CaoMeiYouRen/momei/commit/8ad552b))
* **shared:** 添加字符串归一化工具函数及相关测试 ([6316176](https://github.com/CaoMeiYouRen/momei/commit/6316176))
* **translation:** 增强翻译功能与进度管理 ([556cbfa](https://github.com/CaoMeiYouRen/momei/commit/556cbfa))
* 增加时间配置解析与日期处理功能 ([e1d15ca](https://github.com/CaoMeiYouRen/momei/commit/e1d15ca))
* 增强封面生成 ([d223f3c](https://github.com/CaoMeiYouRen/momei/commit/d223f3c))


### 🐛 Bug 修复

* **app-header:** 增加桌面管理员帖子链接及其样式 ([8766194](https://github.com/CaoMeiYouRen/momei/commit/8766194))
* **e2e:** add dayjs to nitro inline externals to fix ESM module resolution ([d5cfe8a](https://github.com/CaoMeiYouRen/momei/commit/d5cfe8a))
* **e2e:** use toHaveCount(1) to guard against missing DOM elements ([95d9b18](https://github.com/CaoMeiYouRen/momei/commit/95d9b18))
* **e2e:** 修复 admin-posts-shortcut 测试中错误的 DOM 可见性断言 ([ddc86b0](https://github.com/CaoMeiYouRen/momei/commit/ddc86b0))
* **external-feed:** 忽略 RSSHub 语言元数据以过滤本地化结果 ([382bf3e](https://github.com/CaoMeiYouRen/momei/commit/382bf3e))
* **external-feed:** 更新外部动态描述信息 ([340385e](https://github.com/CaoMeiYouRen/momei/commit/340385e))
* **external-feed:** 添加外部源数据模拟及测试用例 ([db6a914](https://github.com/CaoMeiYouRen/momei/commit/db6a914))
* **i18n:** 更新通知管理界面的标题翻译 ([4e29313](https://github.com/CaoMeiYouRen/momei/commit/4e29313))
* **notifications:** 修复通知管理功能及其国际化支持 ([9d89c22](https://github.com/CaoMeiYouRen/momei/commit/9d89c22))
* **release:** 修复 Playwright 浏览器安装命令 ([ed3955a](https://github.com/CaoMeiYouRen/momei/commit/ed3955a))
* **security:** 更新安全警报例外配置 ([0d91143](https://github.com/CaoMeiYouRen/momei/commit/0d91143))
* **security:** 添加 GitHub 令牌解析功能 ([50c4ff7](https://github.com/CaoMeiYouRen/momei/commit/50c4ff7))
* **slug:** 添加 normalizeAsciiSlug 函数以处理 ASCII slug ([01e0d64](https://github.com/CaoMeiYouRen/momei/commit/01e0d64))


### 📦 代码重构

* **api:** 优化演示模式判断逻辑 ([cb58b42](https://github.com/CaoMeiYouRen/momei/commit/cb58b42))
* **cli:** 优化命令行参数解析逻辑 ([00c446d](https://github.com/CaoMeiYouRen/momei/commit/00c446d))
* **cli:** 重构命令行参数解析逻辑 ([5c04f5e](https://github.com/CaoMeiYouRen/momei/commit/5c04f5e))
* **scripts:** 重构脚本执行逻辑 ([ca6ac12](https://github.com/CaoMeiYouRen/momei/commit/ca6ac12))
* **services:** 优化类型定义和函数返回值 ([21b9b8e](https://github.com/CaoMeiYouRen/momei/commit/21b9b8e))
* **types:** 修改类型定义以提高可读性 ([a9c82d3](https://github.com/CaoMeiYouRen/momei/commit/a9c82d3))
* 优化数据库流量消耗 ([7559605](https://github.com/CaoMeiYouRen/momei/commit/7559605))

# [1.11.0](https://github.com/CaoMeiYouRen/momei/compare/v1.10.0...v1.11.0) (2026-03-29)


### ✨ 新功能

* **admin-settings:** 添加系统设置和主题自定义功能 ([3fb528e](https://github.com/CaoMeiYouRen/momei/commit/3fb528e))
* **dependency:** 替换高风险依赖并清空白名单 ([c9928fe](https://github.com/CaoMeiYouRen/momei/commit/c9928fe))
* **email-templates:** 增强邮件模板预览功能 ([c8e29b1](https://github.com/CaoMeiYouRen/momei/commit/c8e29b1))
* **email:** 更新邮件模板和本地化消息 ([5bfc13c](https://github.com/CaoMeiYouRen/momei/commit/5bfc13c))
* **i18n:** 增强日语本地化支持与同步检查功能 ([8345ee7](https://github.com/CaoMeiYouRen/momei/commit/8345ee7))
* **i18n:** 完成日语本地化与内容对齐 ([95a41e1](https://github.com/CaoMeiYouRen/momei/commit/95a41e1))
* **i18n:** 完成日语本地化的正式发布准备 ([73fc0ef](https://github.com/CaoMeiYouRen/momei/commit/73fc0ef))
* **i18n:** 更新日文本地化文件与快速开始文档 ([1cb007e](https://github.com/CaoMeiYouRen/momei/commit/1cb007e))
* **markdown:** 独立 Markdown 格式化功能 ([0ef5f21](https://github.com/CaoMeiYouRen/momei/commit/0ef5f21))
* **migration-link-governance:** 添加链接治理的干跑和应用功能 ([7fd36c4](https://github.com/CaoMeiYouRen/momei/commit/7fd36c4))
* **post-translation:** 添加任务轮询翻译模式 ([a14f454](https://github.com/CaoMeiYouRen/momei/commit/a14f454))
* **posts:** 添加 WechatSync 兼容性检查功能 ([6aa2bdd](https://github.com/CaoMeiYouRen/momei/commit/6aa2bdd))
* **posts:** 添加内容预览功能和 Markdown 渲染支持 ([27ef167](https://github.com/CaoMeiYouRen/momei/commit/27ef167))
* **posts:** 添加内容预览对话框和 Markdown 渲染支持 ([df9fef2](https://github.com/CaoMeiYouRen/momei/commit/df9fef2))
* **posts:** 添加投递内容预览功能 ([4434123](https://github.com/CaoMeiYouRen/momei/commit/4434123))
* **security:** 增加依赖风险审计门禁功能 ([e84c1c3](https://github.com/CaoMeiYouRen/momei/commit/e84c1c3))
* **translation:** 增强翻译任务处理和内容分割功能 ([27aae77](https://github.com/CaoMeiYouRen/momei/commit/27aae77))
* **translation:** 增强翻译编辑器功能 ([3a20120](https://github.com/CaoMeiYouRen/momei/commit/3a20120))
* **translation:** 扩展翻译工作流以支持标签进度展示 ([3b2508a](https://github.com/CaoMeiYouRen/momei/commit/3b2508a))
* **translation:** 添加长文本翻译任务轮询支持 ([e7c3522](https://github.com/CaoMeiYouRen/momei/commit/e7c3522))
* **wechatsync:** 优化微信同步功能和兼容性检查 ([362405d](https://github.com/CaoMeiYouRen/momei/commit/362405d))
* 后台 admin locale 大文件拆分与加载注册表治理 ([f3f18af](https://github.com/CaoMeiYouRen/momei/commit/f3f18af))
* 完成 AI 视觉资产收敛 ([7e4a6af](https://github.com/CaoMeiYouRen/momei/commit/7e4a6af))


### 🐛 Bug 修复

* **ai:** 修复任务结果解析逻辑 ([67533fb](https://github.com/CaoMeiYouRen/momei/commit/67533fb))
* **auth:** 添加测试模式支持以跳过认证端点速率限制 ([3ce5eb1](https://github.com/CaoMeiYouRen/momei/commit/3ce5eb1))
* **distribution:** 更新依赖并增强微信同步功能的 Markdown 处理 ([22727d0](https://github.com/CaoMeiYouRen/momei/commit/22727d0))
* **middleware:** 添加测试模式支持以跳过请求限制 ([ac83e0e](https://github.com/CaoMeiYouRen/momei/commit/ac83e0e))
* **nuxt.config:** 添加导航兜底禁止列表配置 ([5b798a3](https://github.com/CaoMeiYouRen/momei/commit/5b798a3))
* **onboarding:** 添加测试模式支持和优化导航测试用例 ([3322022](https://github.com/CaoMeiYouRen/momei/commit/3322022))
* **post-distribution:** 添加微信同步和备份分发功能 ([8fa5477](https://github.com/CaoMeiYouRen/momei/commit/8fa5477))
* **security:** 添加 pnpm 审计命令支持 ([d74cb33](https://github.com/CaoMeiYouRen/momei/commit/d74cb33))
* **test:** 优化测试用例中的异步实现 ([8de5983](https://github.com/CaoMeiYouRen/momei/commit/8de5983))


### 📦 代码重构

* **ai:** 绑定聊天提供者上下文 ([a3cf6d7](https://github.com/CaoMeiYouRen/momei/commit/a3cf6d7))
* **composables:** 重构翻译 AI 逻辑并提取运行时模块 ([33575e6](https://github.com/CaoMeiYouRen/momei/commit/33575e6))

# [1.10.0](https://github.com/CaoMeiYouRen/momei/compare/v1.9.0...v1.10.0) (2026-03-21)


### ✨ 新功能

* **admin:** 添加浮动操作按钮以增强用户体验 ([4a842f5](https://github.com/CaoMeiYouRen/momei/commit/4a842f5))
* **agreement:** 添加 AI 草稿生成和审校状态管理功能 ([68fbdc1](https://github.com/CaoMeiYouRen/momei/commit/68fbdc1))
* **ai:** 增加多语言封面与音频资产一致性支持 ([23e2f1b](https://github.com/CaoMeiYouRen/momei/commit/23e2f1b))
* **ai:** 增加音频与封面生成的多语言支持 ([d97a9c4](https://github.com/CaoMeiYouRen/momei/commit/d97a9c4))
* **auth:** 优化认证会话管理与测试用例 ([ce1dc63](https://github.com/CaoMeiYouRen/momei/commit/ce1dc63))
* **auth:** 增强身份验证会话管理 ([ba1dd27](https://github.com/CaoMeiYouRen/momei/commit/ba1dd27))
* **cli:** 增加导入路径别名验证功能 ([868bd12](https://github.com/CaoMeiYouRen/momei/commit/868bd12))
* **distribution:** 增强内容分发模板与标签适配功能 ([e791d64](https://github.com/CaoMeiYouRen/momei/commit/e791d64))
* **docs:** 添加中文文档翻译与开发规范 ([03b85b1](https://github.com/CaoMeiYouRen/momei/commit/03b85b1))
* **email-templates:** 添加多语言支持的邮件模板功能 ([5cab5ac](https://github.com/CaoMeiYouRen/momei/commit/5cab5ac))
* **email:** 重构邮件模板处理逻辑 ([83e2bc0](https://github.com/CaoMeiYouRen/momei/commit/83e2bc0))
* **i18n:** 添加批量翻译名称字段 ([3edd80f](https://github.com/CaoMeiYouRen/momei/commit/3edd80f))
* **i18n:** 添加日语支持及相关翻译文件 ([9f50e30](https://github.com/CaoMeiYouRen/momei/commit/9f50e30))
* **installation:** 支持本地化站点配置的保存与合并 ([dfc7016](https://github.com/CaoMeiYouRen/momei/commit/dfc7016))
* **metadata:** 增强音频和 TTS 元数据支持 ([fcfbb46](https://github.com/CaoMeiYouRen/momei/commit/fcfbb46))
* **notification:** 添加对 Listmonk 的支持 ([02b7511](https://github.com/CaoMeiYouRen/momei/commit/02b7511))
* **post-translation:** 增加音频翻译支持与直接返回模式 ([cde8c2a](https://github.com/CaoMeiYouRen/momei/commit/cde8c2a))
* **posts:** 增加文章详情页的上一篇/下一篇导航功能 ([4752f49](https://github.com/CaoMeiYouRen/momei/commit/4752f49))
* **settings:** 增强公共设置接口的本地化功能 ([741a019](https://github.com/CaoMeiYouRen/momei/commit/741a019))
* **settings:** 增强设置管理与公开字段处理逻辑 ([1910168](https://github.com/CaoMeiYouRen/momei/commit/1910168))
* **setting:** 提取设置常量到独立文件 ([098ff23](https://github.com/CaoMeiYouRen/momei/commit/098ff23))
* **translation:** 完善翻译工作流功能 ([69b2b9b](https://github.com/CaoMeiYouRen/momei/commit/69b2b9b))
* 新增治理与指令文档入口 ([3bb9773](https://github.com/CaoMeiYouRen/momei/commit/3bb9773))


### 🐛 Bug 修复

* **database:** 添加广告相关表和字段 ([9aac98a](https://github.com/CaoMeiYouRen/momei/commit/9aac98a))
* **docs:** 修复国际化重复检查日志输出 ([819f529](https://github.com/CaoMeiYouRen/momei/commit/819f529))
* **i18n:** 增强多语言支持功能 ([72bee71](https://github.com/CaoMeiYouRen/momei/commit/72bee71))
* **package:** 更新依赖项以修复潜在问题 ([0c27e4c](https://github.com/CaoMeiYouRen/momei/commit/0c27e4c))
* **posts:** 优化导入路径别名处理逻辑 ([dfb3f8d](https://github.com/CaoMeiYouRen/momei/commit/dfb3f8d))
* **posts:** 修改封面字段为缩略图字段 ([722c0ad](https://github.com/CaoMeiYouRen/momei/commit/722c0ad))
* **sentry:** 修复 Sentry 配置访问方式 ([01566a8](https://github.com/CaoMeiYouRen/momei/commit/01566a8))
* **settings:** 修复设置级别解析逻辑 ([ee274ad](https://github.com/CaoMeiYouRen/momei/commit/ee274ad))
* **settings:** 统一第三方启用开关的布尔值解析逻辑 ([b75892f](https://github.com/CaoMeiYouRen/momei/commit/b75892f))
* **test:** 修复协议记录接口的审核状态类型引用 ([2cc5668](https://github.com/CaoMeiYouRen/momei/commit/2cc5668))
* **todos:** 更新待办事项描述与状态 ([758539d](https://github.com/CaoMeiYouRen/momei/commit/758539d))
* **translation:** 添加翻译功能的辅助方法和重构逻辑 ([d614ebc](https://github.com/CaoMeiYouRen/momei/commit/d614ebc))
* **wechatsync:** 修复文章同步功能支持 ([4a2b556](https://github.com/CaoMeiYouRen/momei/commit/4a2b556))
* 清理无效 Frontmatter ([3708548](https://github.com/CaoMeiYouRen/momei/commit/3708548))


### 📦 代码重构

* **agents:** 优化各角色职责与交接规则 ([8fa941d](https://github.com/CaoMeiYouRen/momei/commit/8fa941d))
* **agents:** 优化智能体角色与职责边界定义 ([679d594](https://github.com/CaoMeiYouRen/momei/commit/679d594))
* **ai:** 优化图像上传逻辑 ([40eb7d2](https://github.com/CaoMeiYouRen/momei/commit/40eb7d2))
* **ai:** 更新翻译任务相关类型以增强可读性 ([9eb4712](https://github.com/CaoMeiYouRen/momei/commit/9eb4712))
* **ai:** 重构文本处理服务以提高可维护性和可读性 ([3fd7d77](https://github.com/CaoMeiYouRen/momei/commit/3fd7d77))
* **auth:** 调整限流配置 ([1841f80](https://github.com/CaoMeiYouRen/momei/commit/1841f80))
* **cli:** 精简音频和 TTS 元数据处理逻辑 ([e5c0b06](https://github.com/CaoMeiYouRen/momei/commit/e5c0b06))
* **docs:** 更新文档一致性检查输出方式 ([34a09e9](https://github.com/CaoMeiYouRen/momei/commit/34a09e9))
* **docs:** 更新文档规范与规划流程 ([d002b90](https://github.com/CaoMeiYouRen/momei/commit/d002b90))
* **eslint:** 调整函数最大行数限制 ([e75863e](https://github.com/CaoMeiYouRen/momei/commit/e75863e))
* **logger:** 优化日志记录中的输出方式 ([0244ad5](https://github.com/CaoMeiYouRen/momei/commit/0244ad5))
* **scripts:** 增强脚本治理与引用检查机制 ([c3e60bb](https://github.com/CaoMeiYouRen/momei/commit/c3e60bb))
* **todos:** 更新待办事项与治理规范 ([91b3f75](https://github.com/CaoMeiYouRen/momei/commit/91b3f75))

# [1.9.0](https://github.com/CaoMeiYouRen/momei/compare/v1.8.0...v1.9.0) (2026-03-14)


### ✨ 新功能

* **admin:** 添加主题颜色字段组件并重构主题配置部分 ([a3df76f](https://github.com/CaoMeiYouRen/momei/commit/a3df76f))
* **admin:** 添加管理员设置页面导航和选项卡处理功能 ([f6f7347](https://github.com/CaoMeiYouRen/momei/commit/f6f7347))
* **agreements:** 增加协议管理视图切换功能 ([f18a87d](https://github.com/CaoMeiYouRen/momei/commit/f18a87d))
* **agreement:** 增加协议管理功能 ([8b1904e](https://github.com/CaoMeiYouRen/momei/commit/8b1904e))
* **ai:** 增加 AI 任务反馈信息和成本估算功能 ([170f74d](https://github.com/CaoMeiYouRen/momei/commit/170f74d))
* **ai:** 增加 AI 任务的费用治理功能 ([cc11aa5](https://github.com/CaoMeiYouRen/momei/commit/cc11aa5))
* **ai:** 增加翻译任务和推荐类别功能 ([231810e](https://github.com/CaoMeiYouRen/momei/commit/231810e))
* **ai:** 增强 AI 管理模块类型定义与数据处理逻辑 ([eeee65a](https://github.com/CaoMeiYouRen/momei/commit/eeee65a))
* **ai:** 增强任务状态获取功能与权限控制 ([4168231](https://github.com/CaoMeiYouRen/momei/commit/4168231))
* **ai:** 增强翻译任务处理功能 ([eb8a492](https://github.com/CaoMeiYouRen/momei/commit/eb8a492))
* **ai:** 添加 AI 任务详情页面及相关 API 支持 ([a0cbb3e](https://github.com/CaoMeiYouRen/momei/commit/a0cbb3e))
* **ai:** 添加 AI 使用警报评估功能 ([6b4b903](https://github.com/CaoMeiYouRen/momei/commit/6b4b903))
* **ai:** 添加 AI 成本映射功能 ([41488eb](https://github.com/CaoMeiYouRen/momei/commit/41488eb))
* **ai:** 添加 AI 配额管理功能 ([cf20047](https://github.com/CaoMeiYouRen/momei/commit/cf20047))
* **api:** 增加翻译功能的上下文转发支持 ([68968bc](https://github.com/CaoMeiYouRen/momei/commit/68968bc))
* **api:** 添加链接治理相关的 API 测试和类型定义 ([25b0ba8](https://github.com/CaoMeiYouRen/momei/commit/25b0ba8))
* **article-card:** 添加文章卡片链接语义导航功能 ([8dbd625](https://github.com/CaoMeiYouRen/momei/commit/8dbd625))
* **audit:** 添加配置变更审计日志功能 ([6f278eb](https://github.com/CaoMeiYouRen/momei/commit/6f278eb))
* **cli:** 更新命令行工具文档和功能实现 ([4a30fbd](https://github.com/CaoMeiYouRen/momei/commit/4a30fbd))
* **config:** 更新版权相关配置项 ([c2247fe](https://github.com/CaoMeiYouRen/momei/commit/c2247fe))
* **config:** 添加站点名称配置及相关功能 ([c488508](https://github.com/CaoMeiYouRen/momei/commit/c488508))
* **demo:** 增强演示模式体验 ([1759135](https://github.com/CaoMeiYouRen/momei/commit/1759135))
* **env:** 添加新的环境变量和配置映射 ([042e3c2](https://github.com/CaoMeiYouRen/momei/commit/042e3c2))
* **feedback:** 添加反馈页面和相关功能 ([3972ba7](https://github.com/CaoMeiYouRen/momei/commit/3972ba7))
* **friend-links:** 添加友链健康状态监控功能 ([6582093](https://github.com/CaoMeiYouRen/momei/commit/6582093))
* **friend-links:** 添加友链申请功能及相关验证 ([2f55b8d](https://github.com/CaoMeiYouRen/momei/commit/2f55b8d))
* **friend-links:** 添加友链管理功能 ([4650c8e](https://github.com/CaoMeiYouRen/momei/commit/4650c8e))
* **friend-link:** 增强友链巡检功能与配置选项 ([34c0007](https://github.com/CaoMeiYouRen/momei/commit/34c0007))
* **i18n:** 增强国际化支持与文件管理 ([13d8fd3](https://github.com/CaoMeiYouRen/momei/commit/13d8fd3))
* **i18n:** 更新繁体中文翻译内容 ([c5a9537](https://github.com/CaoMeiYouRen/momei/commit/c5a9537))
* **i18n:** 添加中文本地化支持 ([2f7d1a9](https://github.com/CaoMeiYouRen/momei/commit/2f7d1a9))
* **i18n:** 添加繁体中文和韩文支持及相关文档 ([e0b9d1f](https://github.com/CaoMeiYouRen/momei/commit/e0b9d1f))
* **i18n:** 添加繁体中文和韩文邮件国际化支持 ([d219c8f](https://github.com/CaoMeiYouRen/momei/commit/d219c8f))
* **i18n:** 添加繁体中文语言支持及相关翻译文件 ([43cdb82](https://github.com/CaoMeiYouRen/momei/commit/43cdb82))
* **installation:** 添加版权选项和环境设置映射 ([6c235c9](https://github.com/CaoMeiYouRen/momei/commit/6c235c9))
* **installation:** 添加页脚版权信息配置 ([b866d9b](https://github.com/CaoMeiYouRen/momei/commit/b866d9b))
* **link-governance:** 添加链接治理报告相关 API 和测试用例 ([52ea330](https://github.com/CaoMeiYouRen/momei/commit/52ea330))
* **locale:** 增强认证本地化支持 ([d54fdd9](https://github.com/CaoMeiYouRen/momei/commit/d54fdd9))
* **locale:** 添加创作共用许可证后缀支持 ([dbf9e8d](https://github.com/CaoMeiYouRen/momei/commit/dbf9e8d))
* **middleware:** 增强作者权限中间件的重定向功能 ([e013f05](https://github.com/CaoMeiYouRen/momei/commit/e013f05))
* **nav:** 添加首页链接到导航栏和页脚 ([a2bac86](https://github.com/CaoMeiYouRen/momei/commit/a2bac86))
* **notifications:** 更新用户通知设置功能 ([45ec073](https://github.com/CaoMeiYouRen/momei/commit/45ec073))
* **notification:** 添加 Web Push 通知功能 ([f2b465b](https://github.com/CaoMeiYouRen/momei/commit/f2b465b))
* **notification:** 添加 Web Push 通知配置功能 ([7b94c2d](https://github.com/CaoMeiYouRen/momei/commit/7b94c2d))
* **notification:** 添加生成 Web Push VAPID 密钥的功能 ([288f586](https://github.com/CaoMeiYouRen/momei/commit/288f586))
* **notification:** 添加通知投递日志功能 ([d931c17](https://github.com/CaoMeiYouRen/momei/commit/d931c17))
* **post-automation:** 添加翻译帖子任务功能 ([e10ba29](https://github.com/CaoMeiYouRen/momei/commit/e10ba29))
* **post-publish:** 移除对 Memos 的同步功能并简化发布效果处理 ([36ad13c](https://github.com/CaoMeiYouRen/momei/commit/36ad13c))
* **post-translation:** 增强文章翻译标签绑定功能 ([90513f3](https://github.com/CaoMeiYouRen/momei/commit/90513f3))
* **post-version:** 添加文章版本管理功能 ([7f31fb6](https://github.com/CaoMeiYouRen/momei/commit/7f31fb6))
* **posts:** 增强文章管理页媒体预览功能 ([12cb65e](https://github.com/CaoMeiYouRen/momei/commit/12cb65e))
* **posts:** 增强文章编辑器标签管理功能 ([569d860](https://github.com/CaoMeiYouRen/momei/commit/569d860))
* **posts:** 添加文章置顶功能 ([89bf83d](https://github.com/CaoMeiYouRen/momei/commit/89bf83d))
* **posts:** 添加文章置顶功能及相关样式和国际化支持 ([161de23](https://github.com/CaoMeiYouRen/momei/commit/161de23))
* **posts:** 添加默认分页限制功能 ([27cc6a2](https://github.com/CaoMeiYouRen/momei/commit/27cc6a2))
* **post:** 增加文章版权声明功能与测试用例 ([5d72b0f](https://github.com/CaoMeiYouRen/momei/commit/5d72b0f))
* **post:** 增强文章发布功能与 Memos 集成 ([dfc7cec](https://github.com/CaoMeiYouRen/momei/commit/dfc7cec))
* **security:** 增强演示模式的安全性 ([f8a2fc1](https://github.com/CaoMeiYouRen/momei/commit/f8a2fc1))
* **seo:** 增强页面 SEO 支持与结构化数据生成 ([859233a](https://github.com/CaoMeiYouRen/momei/commit/859233a))
* **seo:** 增强页面 SEO 支持与静态站点地图生成 ([6550b30](https://github.com/CaoMeiYouRen/momei/commit/6550b30))
* **settings:** 添加上传限制设置功能 ([836ecc8](https://github.com/CaoMeiYouRen/momei/commit/836ecc8))
* **settings:** 添加智能混合模式设置说明卡片及相关功能 ([f815ff0](https://github.com/CaoMeiYouRen/momei/commit/f815ff0))
* **settings:** 添加静态资源配置选项 ([4f16f3c](https://github.com/CaoMeiYouRen/momei/commit/4f16f3c))
* **snippets:** 添加通用文本域语音输入能力 ([c20ae1b](https://github.com/CaoMeiYouRen/momei/commit/c20ae1b))
* **tasks:** 添加 Vercel Cron 鉴权支持及相关文档更新 ([08d16b9](https://github.com/CaoMeiYouRen/momei/commit/08d16b9))
* **taxonomy:** 增加分类翻译选项构建功能 ([78a3c46](https://github.com/CaoMeiYouRen/momei/commit/78a3c46))
* **taxonomy:** 添加分类和标签翻译关联功能 ([9edf57c](https://github.com/CaoMeiYouRen/momei/commit/9edf57c))
* **theme:** 添加主题模式管理功能 ([5070a9e](https://github.com/CaoMeiYouRen/momei/commit/5070a9e))
* **translation:** 增强翻译功能的集群支持 ([f194255](https://github.com/CaoMeiYouRen/momei/commit/f194255))
* **translation:** 增强翻译工作流功能 ([8488d71](https://github.com/CaoMeiYouRen/momei/commit/8488d71))
* **translation:** 增强翻译工作流功能 ([c72608d](https://github.com/CaoMeiYouRen/momei/commit/c72608d))
* **travellings:** 添加“开往”全站集成功能 ([eb65ff5](https://github.com/CaoMeiYouRen/momei/commit/eb65ff5))
* **upload:** 增强上传功能以支持帖子 ID ([e7a18eb](https://github.com/CaoMeiYouRen/momei/commit/e7a18eb))
* **upload:** 实现直接上传功能和代理上传策略 ([e617e41](https://github.com/CaoMeiYouRen/momei/commit/e617e41))
* 增强请求反馈机制与样式复用 ([8f6af14](https://github.com/CaoMeiYouRen/momei/commit/8f6af14))
* 重构安装向导逻辑 ([028fcd7](https://github.com/CaoMeiYouRen/momei/commit/028fcd7))


### 🐛 Bug 修复

* **admin-ai-page:** 重构任务删除逻辑 ([6920b82](https://github.com/CaoMeiYouRen/momei/commit/6920b82))
* **ai:** 修复货币格式化精度问题 ([0cb9cb9](https://github.com/CaoMeiYouRen/momei/commit/0cb9cb9))
* **app-header:** 添加友链申请链接 ([0fa53e1](https://github.com/CaoMeiYouRen/momei/commit/0fa53e1))
* **audit:** 增强审计日志功能 ([9cdd6ff](https://github.com/CaoMeiYouRen/momei/commit/9cdd6ff))
* **cli:** 优化确认模式逻辑以提高可读性 ([e38e186](https://github.com/CaoMeiYouRen/momei/commit/e38e186))
* **components:** 优化链接样式和结构 ([9556a7a](https://github.com/CaoMeiYouRen/momei/commit/9556a7a))
* **direct-upload:** 修复上传文件时缺少内容长度问题 ([18863e3](https://github.com/CaoMeiYouRen/momei/commit/18863e3))
* **direct-upload:** 修复签名校验中的文件大小问题 ([151c8ca](https://github.com/CaoMeiYouRen/momei/commit/151c8ca))
* **friend-links:** 添加友链可用性巡检功能及相关提示信息 ([ed40114](https://github.com/CaoMeiYouRen/momei/commit/ed40114))
* **friend-links:** 添加友链页面及相关功能 ([41baea4](https://github.com/CaoMeiYouRen/momei/commit/41baea4))
* **friend-links:** 移除图片上传组件的只读属性 ([7c01ad5](https://github.com/CaoMeiYouRen/momei/commit/7c01ad5))
* **friend-links:** 自动填充用户姓名和邮箱 ([4d6e122](https://github.com/CaoMeiYouRen/momei/commit/4d6e122))
* **i18n:** 增加深度合并消息功能并防止原型污染 ([06feb8b](https://github.com/CaoMeiYouRen/momei/commit/06feb8b))
* **i18n:** 增强国际化模块加载功能 ([eafa622](https://github.com/CaoMeiYouRen/momei/commit/eafa622))
* **i18n:** 更新 AI 额度治理相关文本和新增基础编辑器功能 ([1879ab3](https://github.com/CaoMeiYouRen/momei/commit/1879ab3))
* **locale:** 统一语言标识规范与认证边界适配 ([d04279b](https://github.com/CaoMeiYouRen/momei/commit/d04279b))
* **notifications:** 更新 Web Push 通知设置界面和逻辑 ([85f3bed](https://github.com/CaoMeiYouRen/momei/commit/85f3bed))
* **notifications:** 添加通知管理页面及相关功能 ([57b9aa5](https://github.com/CaoMeiYouRen/momei/commit/57b9aa5))
* **post-distribution:** 增加远程 ID 字段以支持分发状态 ([582a9e9](https://github.com/CaoMeiYouRen/momei/commit/582a9e9))
* **post-editor:** 增加音频相关字段到文章编辑器数据结构 ([a8f16f6](https://github.com/CaoMeiYouRen/momei/commit/a8f16f6))
* **posts:** 添加热门文章数据支持及更新测试用例 ([3b61aed](https://github.com/CaoMeiYouRen/momei/commit/3b61aed))
* **posts:** 添加默认分页大小和选项 ([29bc59f](https://github.com/CaoMeiYouRen/momei/commit/29bc59f))
* **post:** 修复错误信息格式化逻辑与增加测试用例 ([75dab4c](https://github.com/CaoMeiYouRen/momei/commit/75dab4c))
* **post:** 添加文章置顶功能及限制 ([0a0efb8](https://github.com/CaoMeiYouRen/momei/commit/0a0efb8))
* **roadmap:** 添加编辑器兼容性与渐进替换评估章节 ([dedbe73](https://github.com/CaoMeiYouRen/momei/commit/dedbe73))
* **settings:** 增强设置表单字段的测试覆盖与功能 ([9a138eb](https://github.com/CaoMeiYouRen/momei/commit/9a138eb))
* **settings:** 更新设置源的验证逻辑 ([8dbcfd6](https://github.com/CaoMeiYouRen/momei/commit/8dbcfd6))
* **setting:** 修复 AI 成本因素中的汇率值 ([dc3aa1c](https://github.com/CaoMeiYouRen/momei/commit/dc3aa1c))
* **test:** 修复测试用例中的版权信息验证 ([8f259f7](https://github.com/CaoMeiYouRen/momei/commit/8f259f7))
* **translation:** 重构音频状态管理逻辑 ([8f959a6](https://github.com/CaoMeiYouRen/momei/commit/8f959a6))
* **upload:** 增加上传类型支持与环境变量处理 ([46ffc92](https://github.com/CaoMeiYouRen/momei/commit/46ffc92))
* **upload:** 增强上传文件名生成逻辑 ([284865c](https://github.com/CaoMeiYouRen/momei/commit/284865c))
* **vercel:** 增加多个 Cron 任务调度配置 ([0a45d3f](https://github.com/CaoMeiYouRen/momei/commit/0a45d3f))
* 添加安全热修复任务及依赖更新 ([4a0851b](https://github.com/CaoMeiYouRen/momei/commit/4a0851b))


### 📦 代码重构

* **admin:** 拆分配额策略与告警阈值编辑区以恢复 ESLint max-lines 合规 ([03fb3b9](https://github.com/CaoMeiYouRen/momei/commit/03fb3b9))
* **ai:** 优化任务结果处理逻辑 ([7ceffec](https://github.com/CaoMeiYouRen/momei/commit/7ceffec))
* **composables:** 收紧请求层的类型定义与返回结构 ([01f1a4c](https://github.com/CaoMeiYouRen/momei/commit/01f1a4c))
* **notifications:** 重构通知链接解析逻辑 ([5f6d663](https://github.com/CaoMeiYouRen/momei/commit/5f6d663))
* **settings:** 重构设置表单字段组件 ([4bdcacd](https://github.com/CaoMeiYouRen/momei/commit/4bdcacd))
* **upload:** 优化上传请求处理逻辑 ([d95517e](https://github.com/CaoMeiYouRen/momei/commit/d95517e))
* **utils:** 重构类型转换和 JSON 解析函数 ([6e683eb](https://github.com/CaoMeiYouRen/momei/commit/6e683eb))
* 替换 toast 为 showErrorToast 和 showSuccessToast ([9439c14](https://github.com/CaoMeiYouRen/momei/commit/9439c14))

# [1.8.0](https://github.com/CaoMeiYouRen/momei/compare/v1.7.0...v1.8.0) (2026-03-07)


### ⚡ 性能优化

* **serverless:** 将定时任务间隔从 5 分钟调整为 15 分钟 ([805c8a4](https://github.com/CaoMeiYouRen/momei/commit/805c8a4))


### ✨ 新功能

* **ai-image-generator:** 添加图像生成选项和多图像预览功能 ([6b02411](https://github.com/CaoMeiYouRen/momei/commit/6b02411))
* **asr:** 增强前端直连鉴权机制 ([11482d5](https://github.com/CaoMeiYouRen/momei/commit/11482d5))
* **asr:** 完成 ASR 异步任务支持 (Phase 3) ([1eb7bdc](https://github.com/CaoMeiYouRen/momei/commit/1eb7bdc))
* **asr:** 实现 ASR 性能极限优化 - Phase 1 & 2 ([7bc9f23](https://github.com/CaoMeiYouRen/momei/commit/7bc9f23))
* **asr:** 集成直连模式到语音编辑器 (Phase 4) ([41c0015](https://github.com/CaoMeiYouRen/momei/commit/41c0015))
* **config:** 添加 Google Adsense 账户支持 ([9191c7b](https://github.com/CaoMeiYouRen/momei/commit/9191c7b))
* **federation:** 实现 ActivityPub 基础协议 (Phase 1-4) ([4de536f](https://github.com/CaoMeiYouRen/momei/commit/4de536f))
* **serverless:** 实现 Serverless 生态深度适配 ([4cf08a4](https://github.com/CaoMeiYouRen/momei/commit/4cf08a4))
* 增加图像分辨率与宽高比处理逻辑，支持 1K、2K、4K 映射 ([45b2a38](https://github.com/CaoMeiYouRen/momei/commit/45b2a38))
* 实现国产广告联盟适配器 (Phase 3) ([49c6a89](https://github.com/CaoMeiYouRen/momei/commit/49c6a89))
* 实现外链管理系统 (Phase 4) ([37a3748](https://github.com/CaoMeiYouRen/momei/commit/37a3748))
* 实现广告联盟内容注入 (Phase 2) ([1a133f6](https://github.com/CaoMeiYouRen/momei/commit/1a133f6))
* 实现广告联盟管理后台 UI (Phase 5) ([52f8e52](https://github.com/CaoMeiYouRen/momei/commit/52f8e52))
* 实现广告联盟集成基础架构 (Phase 1) ([b963db1](https://github.com/CaoMeiYouRen/momei/commit/b963db1))
* 更新图像生成配置，支持 2K 分辨率和 Gemini 3.1 模型 ([9083119](https://github.com/CaoMeiYouRen/momei/commit/9083119))
* 添加 AI 重任务超时配置，扩展 tts_voice 字段长度以支持更长音色 ID ([b273ccf](https://github.com/CaoMeiYouRen/momei/commit/b273ccf))
* 添加管理员权限验证，增强安全性并优化外链和广告位的创建与更新逻辑 ([713f155](https://github.com/CaoMeiYouRen/momei/commit/713f155))


### 🐛 Bug 修复

* **ad:** 修复广告管理页面 PrimeVue 样式兼容问题 ([9f4f0bf](https://github.com/CaoMeiYouRen/momei/commit/9f4f0bf))
* **asr:** 修复 ASR 直连相关代码的 Lint 问题 ([30ecf23](https://github.com/CaoMeiYouRen/momei/commit/30ecf23))
* **asr:** 修复代码审计发现的安全问题 ([4fb361c](https://github.com/CaoMeiYouRen/momei/commit/4fb361c))
* **asr:** 修复代码审计发现的问题 ([40d7997](https://github.com/CaoMeiYouRen/momei/commit/40d7997))
* **asr:** 增加对音频流初始化状态的管理 ([4a463a2](https://github.com/CaoMeiYouRen/momei/commit/4a463a2))
* **database:** 移除 ASR 配额相关表和逻辑 ([b13d4c9](https://github.com/CaoMeiYouRen/momei/commit/b13d4c9))
* **federation:** 修复代码审计发现的 Minor 问题 ([1ebcc6b](https://github.com/CaoMeiYouRen/momei/commit/1ebcc6b))
* **federation:** 修复代码审计发现的安全问题 ([9359a8f](https://github.com/CaoMeiYouRen/momei/commit/9359a8f))
* **gemini-provider:** 添加图像生成候选数量和响应处理优化 ([8063253](https://github.com/CaoMeiYouRen/momei/commit/8063253))
* **goto:** 添加重定向页面的错误处理和数据渲染逻辑 ([984599e](https://github.com/CaoMeiYouRen/momei/commit/984599e))
* **i18n:** 更新多语言文件，移除冗余内容并添加必要字段 ([178b091](https://github.com/CaoMeiYouRen/momei/commit/178b091))
* **i18n:** 添加多语言支持和错误提示信息 ([99eaad0](https://github.com/CaoMeiYouRen/momei/commit/99eaad0))
* **live2d-widget:** 添加 Live2D 组件的路由控制和初始化逻辑 ([5cd291c](https://github.com/CaoMeiYouRen/momei/commit/5cd291c))
* **use-post-editor-voice:** 初始化文本变量为默认空字符串 ([ddc7ab2](https://github.com/CaoMeiYouRen/momei/commit/ddc7ab2))
* **validation:** 更新验证错误提示信息的多语言支持 ([f727d69](https://github.com/CaoMeiYouRen/momei/commit/f727d69))
* 优化 publishedAt 字段处理，确保 null 值不被转换为 1970 年 ([53c5d9c](https://github.com/CaoMeiYouRen/momei/commit/53c5d9c))
* 优化广告和外链管理对话框样式，提升用户体验 ([e23fed6](https://github.com/CaoMeiYouRen/momei/commit/e23fed6))
* 优化短代码生成逻辑，增强安全性并修复潜在的 XSS 漏洞 ([de1eaf4](https://github.com/CaoMeiYouRen/momei/commit/de1eaf4))
* 使用 ClientOnly 包裹语音按钮，确保在 SSR 环境下正常渲染 ([69ddf9b](https://github.com/CaoMeiYouRen/momei/commit/69ddf9b))
* 修改直连模式默认值为 false，并添加错误处理以回退到代理模式 ([aa40233](https://github.com/CaoMeiYouRen/momei/commit/aa40233))
* 增加 API 请求频率限制，允许每分钟最多 10 次请求 ([d24c849](https://github.com/CaoMeiYouRen/momei/commit/d24c849))
* 增加图像提供者支持，兼容 OpenAI 和 Gemini 模型 ([0cd421d](https://github.com/CaoMeiYouRen/momei/commit/0cd421d))
* 增加对 OpenAI 图像生成的支持，优化生成请求结构 ([cc2dc04](https://github.com/CaoMeiYouRen/momei/commit/cc2dc04))
* 更新 post 类型为严格类型，支持 markdown 和 HTML 格式内容 ([e19e216](https://github.com/CaoMeiYouRen/momei/commit/e19e216))
* 更新认证配置，支持测试模式下的可信来源和状态保存 ([85e502d](https://github.com/CaoMeiYouRen/momei/commit/85e502d))
* 添加 serialize-javascript 依赖以支持序列化功能 ([f5b497d](https://github.com/CaoMeiYouRen/momei/commit/f5b497d))
* 添加定时任务的 GitHub Actions 工作流示例 ([ef3a76b](https://github.com/CaoMeiYouRen/momei/commit/ef3a76b))
* 添加实时事件推送功能以更新 ASR 任务状态 ([a2718c6](https://github.com/CaoMeiYouRen/momei/commit/a2718c6))
* 添加广告管理和外链管理功能，增强管理员界面 ([c170c8d](https://github.com/CaoMeiYouRen/momei/commit/c170c8d))


### 📦 代码重构

* 优化代码结构，简化条件判断，提升可读性和维护性 ([eee1a01](https://github.com/CaoMeiYouRen/momei/commit/eee1a01))
* 优化查询构建逻辑，使用子查询计算分类和标签的帖子数量 ([fe453d0](https://github.com/CaoMeiYouRen/momei/commit/fe453d0))
* 使用 ms 库优化超时设置，增强代码可读性 ([2a75629](https://github.com/CaoMeiYouRen/momei/commit/2a75629))
* 添加 HTML 清洗和转换功能，增强安全性和文本处理能力 ([27af3b8](https://github.com/CaoMeiYouRen/momei/commit/27af3b8))
* 移除 ZRAM 启用步骤以简化 Docker 工作流 ([7049cb1](https://github.com/CaoMeiYouRen/momei/commit/7049cb1))
* 移除音频相关的过时字段，改用元数据结构管理音频信息 ([870a104](https://github.com/CaoMeiYouRen/momei/commit/870a104))

# [1.7.0](https://github.com/CaoMeiYouRen/momei/compare/v1.6.0...v1.7.0) (2026-02-28)


### ✨ 新功能

* 更新国际化错误信息，优化错误处理逻辑 ([86035f7](https://github.com/CaoMeiYouRen/momei/commit/86035f7))
* 更新环境变量示例和文档，添加 Memos 同步配置支持 ([7dcd01c](https://github.com/CaoMeiYouRen/momei/commit/7dcd01c))
* 更新音频元数据处理逻辑，支持从元数据导出音频信息 ([d55b410](https://github.com/CaoMeiYouRen/momei/commit/d55b410))
* 添加 AudioWorklet 支持以优化音频处理 ([ae7a9d5](https://github.com/CaoMeiYouRen/momei/commit/ae7a9d5))
* 添加 CanvasNest 粒子特效支持，包含配置项和运行时集成 ([e3d3e5e](https://github.com/CaoMeiYouRen/momei/commit/e3d3e5e))
* 添加 MCP 服务器的 Cursor 规则和性能测试脚本 ([507a776](https://github.com/CaoMeiYouRen/momei/commit/507a776))
* 添加 Post 元数据统一化迁移脚本，支持历史数据回填 ([159fb6a](https://github.com/CaoMeiYouRen/momei/commit/159fb6a))
* 添加元数据处理功能，优化文章读取模型和发布意图解析 ([3561926](https://github.com/CaoMeiYouRen/momei/commit/3561926))
* 添加国际化支持，优化错误处理和响应格式 ([b07bc82](https://github.com/CaoMeiYouRen/momei/commit/b07bc82))
* 添加播客模式支持，优化文稿生成逻辑并更新相关提示信息 ([e56a307](https://github.com/CaoMeiYouRen/momei/commit/e56a307))
* 添加文章元数据支持，优化音频和发布意图处理 ([3463542](https://github.com/CaoMeiYouRen/momei/commit/3463542))
* 添加火山引擎 ASR 配置支持并优化 WebSocket 处理逻辑 ([f2bb9f5](https://github.com/CaoMeiYouRen/momei/commit/f2bb9f5))
* 添加火山引擎 TTS 和 ASR 协议支持，优化 WebSocket 处理逻辑 ([0c85561](https://github.com/CaoMeiYouRen/momei/commit/0c85561))
* 添加火山引擎 TTS 提供者的语音模式支持，优化语音获取逻辑 ([ab16cb9](https://github.com/CaoMeiYouRen/momei/commit/ab16cb9))
* 添加看板娘系统支持，包含配置项和运行时集成 ([06f608c](https://github.com/CaoMeiYouRen/momei/commit/06f608c))
* 添加视觉特效配置支持，整合 Live2D 和 CanvasNest 设置 ([b76c9e5](https://github.com/CaoMeiYouRen/momei/commit/b76c9e5))
* 添加评论和订阅相关的验证模式，优化查询参数处理 ([eebc6c6](https://github.com/CaoMeiYouRen/momei/commit/eebc6c6))
* 添加音频生成的重新生成功能并更新相关文本 ([f27e38e](https://github.com/CaoMeiYouRen/momei/commit/f27e38e))
* 统一火山引擎凭据配置，简化 ASR/TTS 设置，更新相关文档 ([29492ee](https://github.com/CaoMeiYouRen/momei/commit/29492ee))
* 统一音频元数据处理，简化音频相关字段的更新逻辑 ([4e58786](https://github.com/CaoMeiYouRen/momei/commit/4e58786))


### 🐛 Bug 修复

* **security:** resolve ajv ReDoS vulnerability using pnpm overrides ([2aba9ae](https://github.com/CaoMeiYouRen/momei/commit/2aba9ae))
* **security:** 修复 tts-cleaner 漏洞并升级 fast-xml-parser 依赖 ([be661ac](https://github.com/CaoMeiYouRen/momei/commit/be661ac))
* 优化效果相关设置的空值处理逻辑 ([1e5e20c](https://github.com/CaoMeiYouRen/momei/commit/1e5e20c))
* 修复 Playwright 配置命令顺序，确保测试服务器正常启动 ([b60f999](https://github.com/CaoMeiYouRen/momei/commit/b60f999))
* 修复 TTS 服务流处理中的超时问题并优化错误日志 ([5b3f881](https://github.com/CaoMeiYouRen/momei/commit/5b3f881))
* 修复语言切换器中菜单模型的类型捕获 ([acdbfad](https://github.com/CaoMeiYouRen/momei/commit/acdbfad))
* 修改关于页面的类名为 about-page 并更新 E2E 测试以提高稳定性 ([cc062ec](https://github.com/CaoMeiYouRen/momei/commit/cc062ec))
* 回滚 html-minifier 相关改动 ([de7c50d](https://github.com/CaoMeiYouRen/momei/commit/de7c50d))
* 在 ApiResponse 接口中添加 locale 字段以支持语言区域 ([daa1fd7](https://github.com/CaoMeiYouRen/momei/commit/daa1fd7))
* 增强云端流处理，添加错误处理和音频流状态管理 ([790439b](https://github.com/CaoMeiYouRen/momei/commit/790439b))
* 将日志输出从 console.log 更改为 console.info 以提高可读性 ([bcc5af6](https://github.com/CaoMeiYouRen/momei/commit/bcc5af6))
* 更新 brace-expansion 依赖版本至 5.0.2，确保兼容性和安全性 ([4d70178](https://github.com/CaoMeiYouRen/momei/commit/4d70178))
* 更新 html-minifier 依赖至 html-minifier-terser@^7.2.0 ([3e0dc91](https://github.com/CaoMeiYouRen/momei/commit/3e0dc91))
* 更新 Live2D 最小加载宽度为 768 像素以支持移动端显示 ([a50c722](https://github.com/CaoMeiYouRen/momei/commit/a50c722))
* 更新 live2d 相关配置示例以支持新格式 ([4aa0734](https://github.com/CaoMeiYouRen/momei/commit/4aa0734))
* 更新 minimatch 依赖版本至 10.2.3 ([0663e72](https://github.com/CaoMeiYouRen/momei/commit/0663e72))
* 更新 rollup 版本 ([54e5df0](https://github.com/CaoMeiYouRen/momei/commit/54e5df0))
* 更新 tar 依赖版本至 7.5.8，添加 minimatch 和 html-minifier-terser 依赖 ([4d3c59e](https://github.com/CaoMeiYouRen/momei/commit/4d3c59e))
* 更新 TTS 选项合并逻辑，支持模式配置 ([9a6058b](https://github.com/CaoMeiYouRen/momei/commit/9a6058b))
* 添加 basic-ftp 依赖项以支持文件传输功能 ([896b4e6](https://github.com/CaoMeiYouRen/momei/commit/896b4e6))
* 添加 externals 配置以支持 mjml 和 html-minifier 相关模块 ([cd6996f](https://github.com/CaoMeiYouRen/momei/commit/cd6996f))
* 添加 lodash 和 lodash-es 到 externals 配置 ([476e8d9](https://github.com/CaoMeiYouRen/momei/commit/476e8d9))
* 添加音频相关字段的弃用提示，建议使用统一元数据结构 ([e3f45e7](https://github.com/CaoMeiYouRen/momei/commit/e3f45e7))
* 移除 TTS 服务调试时保存音频文件的代码 ([a97222a](https://github.com/CaoMeiYouRen/momei/commit/a97222a))


### 📦 代码重构

* 优化 HTML 标签移除逻辑，使用循环防止嵌套绕过 ([00fb793](https://github.com/CaoMeiYouRen/momei/commit/00fb793))
* 优化初始化设置逻辑，延迟主题和配置加载 ([7b027dc](https://github.com/CaoMeiYouRen/momei/commit/7b027dc))
* 优化图像生成和任务轮询逻辑，使用 useIntervalFn 管理定时器 ([ddd7f89](https://github.com/CaoMeiYouRen/momei/commit/ddd7f89))
* 更新导入路径为绝对路径以提高可读性 ([0d96a02](https://github.com/CaoMeiYouRen/momei/commit/0d96a02))
* 替换 MavonEditor 组件为 AdminMavonEditorClient，优化编辑器使用 ([20076df](https://github.com/CaoMeiYouRen/momei/commit/20076df))
* 添加 suggestImagePrompt 方法，支持生成图像提示并记录使用情况 ([08b99a6](https://github.com/CaoMeiYouRen/momei/commit/08b99a6))
* 添加 WebSocket 权限校验，支持管理员和作者角色 ([c4ea238](https://github.com/CaoMeiYouRen/momei/commit/c4ea238))
* 添加权限校验，优化相关 API 处理逻辑 ([936e7fc](https://github.com/CaoMeiYouRen/momei/commit/936e7fc))
* 重新组织数据库表结构，调整表顺序并添加新表 ([caf8132](https://github.com/CaoMeiYouRen/momei/commit/caf8132))

# [1.6.0](https://github.com/CaoMeiYouRen/momei/compare/v1.5.0...v1.6.0) (2026-02-21)


### ✨ 新功能

* 优化 TTS 配置界面，调整样式与标签顺序，增强用户体验 ([c0d1d35](https://github.com/CaoMeiYouRen/momei/commit/c0d1d35))
* 合并 TTS 任务与 AI 任务，重构相关实体与数据库设计 ([fd36dd3](https://github.com/CaoMeiYouRen/momei/commit/fd36dd3))
* 在任务详情中添加音频时长、音频大小、文本长度和识别语言信息 ([7322de3](https://github.com/CaoMeiYouRen/momei/commit/7322de3))
* 完成 AI 音频生成和 AI 语音识别功能的接入 ([#151](https://github.com/CaoMeiYouRen/momei/issues/151)) ([eacd911](https://github.com/CaoMeiYouRen/momei/commit/eacd911))
* 将 AIService 更改为 TextService 和 ImageService，重构图像生成逻辑 ([969e0dd](https://github.com/CaoMeiYouRen/momei/commit/969e0dd))
* 将 Dropdown 组件替换为 Select 组件以增强用户体验 ([730d6ce](https://github.com/CaoMeiYouRen/momei/commit/730d6ce))
* 更新 TTS 提供商支持，添加多个语音合成提供商选项 ([0de6865](https://github.com/CaoMeiYouRen/momei/commit/0de6865))
* 更新语音识别驱动，移除 Local Whisper，优化云端识别配置 ([0cdaa3a](https://github.com/CaoMeiYouRen/momei/commit/0cdaa3a))
* 添加 ASR 配置选项，支持启用状态及相关 API 密钥配置 ([4cef44b](https://github.com/CaoMeiYouRen/momei/commit/4cef44b))
* 添加 Gemini 和 Stable Diffusion 提供者，支持图像生成 ([1afa6a6](https://github.com/CaoMeiYouRen/momei/commit/1afa6a6))
* 添加 TTS 任务处理接口，支持音频生成和错误处理 ([c4a10d6](https://github.com/CaoMeiYouRen/momei/commit/c4a10d6))
* 添加 TTS 任务处理逻辑，支持自动识别模型和资源 ID ([c0d4866](https://github.com/CaoMeiYouRen/momei/commit/c0d4866))
* 添加 TTS 和 ASR 提供商支持，优化音色获取和成本估算功能 ([5678020](https://github.com/CaoMeiYouRen/momei/commit/5678020))
* 添加 TTS 和 ASR 提供商配置，支持 openai 和 siliconflow ([060b07c](https://github.com/CaoMeiYouRen/momei/commit/060b07c))
* 添加云端语音识别支持，包含批处理和流式处理模式 ([3ba4bc5](https://github.com/CaoMeiYouRen/momei/commit/3ba4bc5))
* 添加文章音频化系统，支持 TTS 生成与管理功能 ([c6136cc](https://github.com/CaoMeiYouRen/momei/commit/c6136cc))
* 添加文章音频化系统，支持 TTS 生成与管理功能 ([1f8d749](https://github.com/CaoMeiYouRen/momei/commit/1f8d749))
* 添加测试模式支持并预填充测试数据 ([74aae56](https://github.com/CaoMeiYouRen/momei/commit/74aae56))
* 添加火山引擎 TTS 提供者，支持语音合成与上传功能 ([6e60f19](https://github.com/CaoMeiYouRen/momei/commit/6e60f19))
* 添加火山引擎 TTS 提供者支持，更新相关配置和协议处理 ([0a18160](https://github.com/CaoMeiYouRen/momei/commit/0a18160))
* 添加火山引擎支持，更新相关配置和国际化文本 ([673320b](https://github.com/CaoMeiYouRen/momei/commit/673320b))
* 添加音频文稿优化功能，支持用户自定义朗读稿 ([c54d1ed](https://github.com/CaoMeiYouRen/momei/commit/c54d1ed))
* 重构 AI 基础设施，统一 API 路径，优化权限管理与逻辑分层 ([e2077c9](https://github.com/CaoMeiYouRen/momei/commit/e2077c9))


### 🐛 Bug 修复

* **docs:** 修复 TTS 设计文档与待办事项中的 git 冲突 ([c9b6edb](https://github.com/CaoMeiYouRen/momei/commit/c9b6edb))
* **tts:** resolve merge conflicts in TTS feature ([eefbc0e](https://github.com/CaoMeiYouRen/momei/commit/eefbc0e))
* **tts:** 修复合并冲突与 ESLint 警告 ([d40bbdc](https://github.com/CaoMeiYouRen/momei/commit/d40bbdc))
* 修复自动填充演示账号时的类型检查 ([1cf064c](https://github.com/CaoMeiYouRen/momei/commit/1cf064c))
* 更新 AI 任务错误处理逻辑，支持清除旧错误信息 ([438ce0d](https://github.com/CaoMeiYouRen/momei/commit/438ce0d))
* 更新 API 路径以使用 ASR 相关接口 ([9e529f5](https://github.com/CaoMeiYouRen/momei/commit/9e529f5))
* 更新 translateName 和 suggestSlugFromName 方法以支持用户 ID 记录 ([cafce3a](https://github.com/CaoMeiYouRen/momei/commit/cafce3a))
* 更新 TTS 提供商支持的选项，添加 volcengine 作为可选提供商 ([0ba9506](https://github.com/CaoMeiYouRen/momei/commit/0ba9506))
* 更新 TTS 服务，增加超时处理和进度更新逻辑 ([6318840](https://github.com/CaoMeiYouRen/momei/commit/6318840))
* 更新火山引擎 TTS 提供者，切换至 V3 HTTP 接口并优化音频生成逻辑 ([c1230b3](https://github.com/CaoMeiYouRen/momei/commit/c1230b3))
* 更新火山引擎 TTS 提供者，增加错误处理信息和 WebSocket 连接管理 ([286aa4b](https://github.com/CaoMeiYouRen/momei/commit/286aa4b))
* 添加 AI 模型就绪提示信息 ([b0cfc9f](https://github.com/CaoMeiYouRen/momei/commit/b0cfc9f))
* 添加 ASR 和 TTS 服务商配置，支持相关设置和描述 ([6f42f75](https://github.com/CaoMeiYouRen/momei/commit/6f42f75))
* 添加 TTS 估算 API，支持动态计算音频生成成本 ([5b9e377](https://github.com/CaoMeiYouRen/momei/commit/5b9e377))
* 添加 TTS 配置 API，支持动态获取可用提供商 ([7b50b2b](https://github.com/CaoMeiYouRen/momei/commit/7b50b2b))


### 📦 代码重构

* **ai:** 统一 AI 模块结构，修复服务迁移后的类型错误与路径引用 ([e590b93](https://github.com/CaoMeiYouRen/momei/commit/e590b93))
* 优化代码格式，调整错误处理逻辑和参数使用 ([0a28afd](https://github.com/CaoMeiYouRen/momei/commit/0a28afd))
* 整合 ASR 使用记录至 AITask，优化任务追踪与日志记录 ([e040764](https://github.com/CaoMeiYouRen/momei/commit/e040764))

# [1.5.0](https://github.com/CaoMeiYouRen/momei/compare/v1.4.0...v1.5.0) (2026-02-14)


### ✨ 新功能

* **admin:** 优化文章编辑器布局，支持侧边栏精简模式并修复头部遮挡问题 ([cc6c5b0](https://github.com/CaoMeiYouRen/momei/commit/cc6c5b0))
* **editor:** 使用 Transformers.js 实现高精度本地语音转录 ([c745138](https://github.com/CaoMeiYouRen/momei/commit/c745138))
* **export:** 支持全量文章导出，优化文件名包含语言后缀 ([a56c949](https://github.com/CaoMeiYouRen/momei/commit/a56c949))
* **notifications:** 实现基于 SSE 的实时通知系统及降级轮询机制 ([582254f](https://github.com/CaoMeiYouRen/momei/commit/582254f))
* **notification:** 实现基于 MJML 模板系统的营销推送逻辑并完善文章元数据 ([5682070](https://github.com/CaoMeiYouRen/momei/commit/5682070))
* **reader-controls:** 优化沉浸模式面板的切换逻辑和样式 ([b7a5af2](https://github.com/CaoMeiYouRen/momei/commit/b7a5af2))
* **voice:** 增强语音创作功能，支持模型加载确认及多种模式选择 ([5a46ba3](https://github.com/CaoMeiYouRen/momei/commit/5a46ba3))
* 优化移动端文章详情页的排版与样式，提升阅读体验 ([c6a3b13](https://github.com/CaoMeiYouRen/momei/commit/c6a3b13))
* 优化语音编辑器，添加语音覆盖组件的显示和隐藏功能 ([e371086](https://github.com/CaoMeiYouRen/momei/commit/e371086))
* 在历史版本面板中添加当前内容支持，便于版本比较 ([930e424](https://github.com/CaoMeiYouRen/momei/commit/930e424))
* 实现文章编辑器自动保存功能，支持本地草稿恢复与清除 ([4ad9089](https://github.com/CaoMeiYouRen/momei/commit/4ad9089))
* 实现沉浸式阅读模式，支持自定义字号、页宽、行高及预设主题 ([12fe455](https://github.com/CaoMeiYouRen/momei/commit/12fe455))
* 实现沉浸式阅读模式，支持自定义字号、页宽、行高及预设主题 ([77a07b3](https://github.com/CaoMeiYouRen/momei/commit/77a07b3))
* 更新社交和捐赠平台按钮样式，优化二维码提示信息 ([2cb817b](https://github.com/CaoMeiYouRen/momei/commit/2cb817b))
* 添加 AI 任务管理模块，支持任务统计和记录功能 ([5643424](https://github.com/CaoMeiYouRen/momei/commit/5643424))
* 添加 AI 图像生成模块，支持封面图生成和智能提示功能 ([45ff838](https://github.com/CaoMeiYouRen/momei/commit/45ff838))
* 添加 Discord 社交平台支持至本地化文件 ([c5c14c4](https://github.com/CaoMeiYouRen/momei/commit/c5c14c4))
* 添加 MCP 支持，支持帖子管理 API，包括获取、删除、更新和发布功能 ([95e64ab](https://github.com/CaoMeiYouRen/momei/commit/95e64ab))
* 添加 Memos 同步功能，支持在发布时自动创建摘要笔记 ([97d0a99](https://github.com/CaoMeiYouRen/momei/commit/97d0a99))
* 添加 WechatSync 多平台同步功能，优化用户体验和界面交互 ([f30bbaf](https://github.com/CaoMeiYouRen/momei/commit/f30bbaf))
* 添加主题过滤逻辑以支持亮色模式下隐藏深色主题 ([bb6a09f](https://github.com/CaoMeiYouRen/momei/commit/bb6a09f))
* 添加图像生成选项，支持宽高比和语言设置 ([2983cd8](https://github.com/CaoMeiYouRen/momei/commit/2983cd8))
* 添加图像预览功能并优化上传组件样式 ([53237a6](https://github.com/CaoMeiYouRen/momei/commit/53237a6))
* 添加定时发布功能，支持文章定时发送与状态管理 ([89b0ece](https://github.com/CaoMeiYouRen/momei/commit/89b0ece))
* 添加定时发布功能，支持未来时间发布文章并同步到 Memos ([347cf61](https://github.com/CaoMeiYouRen/momei/commit/347cf61))
* 添加定时发布功能，支持未来时间发布文章并持久化发布意图 ([b9c543a](https://github.com/CaoMeiYouRen/momei/commit/b9c543a))
* 添加对未来日期的相对时间支持，并在文章列表中高亮显示 ([898b57b](https://github.com/CaoMeiYouRen/momei/commit/898b57b))
* 添加推送选项和条件，支持按分类和标签匹配订阅者 ([2b50eab](https://github.com/CaoMeiYouRen/momei/commit/2b50eab))
* 添加文章发布时间和同步到 Memos 的选项 ([ad6894d](https://github.com/CaoMeiYouRen/momei/commit/ad6894d))
* 添加文章导出功能，支持导出为 Markdown 和 ZIP 格式 ([0b61917](https://github.com/CaoMeiYouRen/momei/commit/0b61917))
* 添加文章版本管理功能，包括版本创建、查询和删除 ([47e76ac](https://github.com/CaoMeiYouRen/momei/commit/47e76ac))
* 添加生成图像预览功能，优化按钮交互和状态管理 ([56cfe45](https://github.com/CaoMeiYouRen/momei/commit/56cfe45))
* 添加语音识别功能，支持语音输入和文本润色 ([cbacdf3](https://github.com/CaoMeiYouRen/momei/commit/cbacdf3))


### 🐛 Bug 修复

* **cli:** 修复 cli 测试文件中未使用的导入变量 vi ([c1157e6](https://github.com/CaoMeiYouRen/momei/commit/c1157e6))
* **database:** 修复 Postgres ID 字段类型以解决溢出问题并更新关联表结构 ([eb3a598](https://github.com/CaoMeiYouRen/momei/commit/eb3a598))
* **lightbox:** 添加封面图点击放大预览功能，优化用户体验 ([72cd6fa](https://github.com/CaoMeiYouRen/momei/commit/72cd6fa))
* **marketing:** 补全营销推送单条记录的查询、更新与删除接口，修复 404 错误 ([e754290](https://github.com/CaoMeiYouRen/momei/commit/e754290))
* **mcp-server:** exclude config files from tsconfig to fix TS6059 ([d242fd3](https://github.com/CaoMeiYouRen/momei/commit/d242fd3))
* **notification:** 优化营销推送内容提取，使用 html-to-text 转换 HTML 为文本 ([8e304e8](https://github.com/CaoMeiYouRen/momei/commit/8e304e8))
* **ui:** 优化文章详情页布局及响应式宽度，修复工具栏与页脚宽度问题 ([d643886](https://github.com/CaoMeiYouRen/momei/commit/d643886))
* 优化 AI 图像生成器和版本历史面板的样式，提升用户体验 ([619c6e1](https://github.com/CaoMeiYouRen/momei/commit/619c6e1))
* 优化 MomeiApi 的模拟实现方式 ([914c051](https://github.com/CaoMeiYouRen/momei/commit/914c051))
* 优化代码格式，增强可读性 ([542685d](https://github.com/CaoMeiYouRen/momei/commit/542685d))
* 优化按钮样式，增强变换效果以提升用户体验 ([fd339d6](https://github.com/CaoMeiYouRen/momei/commit/fd339d6))
* 修复响应式设计中的媒体查询以适应不同屏幕尺寸 ([194272a](https://github.com/CaoMeiYouRen/momei/commit/194272a))
* 修复营销推送记录中的 scheduledAt 属性定义 ([0325b5a](https://github.com/CaoMeiYouRen/momei/commit/0325b5a))
* 修改上传功能，支持自定义文件名以便于管理 ([6a2f384](https://github.com/CaoMeiYouRen/momei/commit/6a2f384))
* 修正脚本文件路径注释格式 ([1d9f892](https://github.com/CaoMeiYouRen/momei/commit/1d9f892))
* 暴露 visible 属性以便于外部控制对话框可见性 ([ddb55e8](https://github.com/CaoMeiYouRen/momei/commit/ddb55e8))
* 更新 AI 图像 API 密钥和代理端点配置，支持默认值复用 ([45d9f6b](https://github.com/CaoMeiYouRen/momei/commit/45d9f6b))
* 更新定时任务调度器以支持无服务器环境下的 Cron 作业禁用 ([0ed0edc](https://github.com/CaoMeiYouRen/momei/commit/0ed0edc))
* 更新系统能力与设置文档，增加极端敏感变量隔离和认证配置解耦内容 ([7726ab3](https://github.com/CaoMeiYouRen/momei/commit/7726ab3))
* 更新链接管理器以支持本地化标签显示并优化样式 ([3e2563d](https://github.com/CaoMeiYouRen/momei/commit/3e2563d))
* 更新阅读模式主题名称为“夜间”以保持一致性 ([4455bf9](https://github.com/CaoMeiYouRen/momei/commit/4455bf9))
* 根据环境变量条件加载测试工具模块并忽略测试文件 ([7184f1f](https://github.com/CaoMeiYouRen/momei/commit/7184f1f))
* 添加 AI 图像生成配置，支持提供商和模型设置 ([cd4ad36](https://github.com/CaoMeiYouRen/momei/commit/cd4ad36))
* 调整降级轮询机制的时间间隔为 120 秒 ([ada4247](https://github.com/CaoMeiYouRen/momei/commit/ada4247))


### 📦 代码重构

* 重构 AI 页面以使用新组件并简化代码 ([ec12da6](https://github.com/CaoMeiYouRen/momei/commit/ec12da6))

# [1.4.0](https://github.com/CaoMeiYouRen/momei/compare/v1.3.0...v1.4.0) (2026-02-07)


### ✨ 新功能

* **translation:** 添加翻译聚合和附加翻译信息的功能以支持多语言 ([af77994](https://github.com/CaoMeiYouRen/momei/commit/af77994))
* 后端配置页添加用户协议和隐私政策管理功能 ([cbb3cb3](https://github.com/CaoMeiYouRen/momei/commit/cbb3cb3))
* 完成邮件模板国际化模块实现 ([962378f](https://github.com/CaoMeiYouRen/momei/commit/962378f))
* 实现 PrimeVue 与 Vue-i18n 的动态同步插件 ([c70d3bd](https://github.com/CaoMeiYouRen/momei/commit/c70d3bd))
* 提取共享组件实现社交链接与打赏配置管理，优化商业设置页面结构，移除冗余代码 ([e0d2c8e](https://github.com/CaoMeiYouRen/momei/commit/e0d2c8e))
* 新增通知设置和营销活动实体，扩展用户通知功能 ([2441cb4](https://github.com/CaoMeiYouRen/momei/commit/2441cb4))
* 更新营销和通知设置组件，支持语言聚合和选中状态管理 ([47726bc](https://github.com/CaoMeiYouRen/momei/commit/47726bc))
* 更新营销页面和组件，优化样式和国际化支持 ([1539cc3](https://github.com/CaoMeiYouRen/momei/commit/1539cc3))
* 添加 PrimeVue 国际化支持，配置 zh_CN 语言 ([9e97f44](https://github.com/CaoMeiYouRen/momei/commit/9e97f44))
* 添加发送测试邮件功能，支持预览营销活动邮件 ([5a13ae5](https://github.com/CaoMeiYouRen/momei/commit/5a13ae5))
* 添加社交链接和打赏链接功能，支持用户自定义配置 ([bc415af](https://github.com/CaoMeiYouRen/momei/commit/bc415af))
* 添加社交链接和捐赠链接的图片支持，优化二维码展示 ([fae76b8](https://github.com/CaoMeiYouRen/momei/commit/fae76b8))
* 添加管理员通知设置页面，支持邮件和浏览器通知配置。支持新用户和新评论的管理员通知 ([d886994](https://github.com/CaoMeiYouRen/momei/commit/d886994))
* 添加营销中心页面及相关组件，支持创建和管理营销推送 ([b30bdf3](https://github.com/CaoMeiYouRen/momei/commit/b30bdf3))
* 添加营销推送类型支持，更新相关表单和国际化配置 ([c6d8427](https://github.com/CaoMeiYouRen/momei/commit/c6d8427))
* 添加营销活动管理 API，包括创建、发送和统计功能 ([a2ab1bc](https://github.com/CaoMeiYouRen/momei/commit/a2ab1bc))
* 添加赞助功能，支持社交链接和打赏链接的展示与管理 ([6412ac5](https://github.com/CaoMeiYouRen/momei/commit/6412ac5))


### 🐛 Bug 修复

* **admin:** 修复系统设置页面的存储配置问题 ([288bf0c](https://github.com/CaoMeiYouRen/momei/commit/288bf0c))
* **cli:** 优化导入功能并重构参数验证与结果显示逻辑 ([e17800e](https://github.com/CaoMeiYouRen/momei/commit/e17800e))
* **cli:** 修复同步工具的 API 接口字段错误 ([9bf7c4d](https://github.com/CaoMeiYouRen/momei/commit/9bf7c4d))
* **cli:** 移除未使用的 verbose 参数修复 TypeScript 类型检查错误 ([6ec88c6](https://github.com/CaoMeiYouRen/momei/commit/6ec88c6))
* **deps:** 降级多个依赖版本以解决兼容性问题 ([b05fa45](https://github.com/CaoMeiYouRen/momei/commit/b05fa45))
* **legal:** 更新法律声明文本以明确开发者责任 ([3dad9ef](https://github.com/CaoMeiYouRen/momei/commit/3dad9ef))
* **test:** 修复 AppHeader 和 AppFooter 的测试失败并优化 i18n 插件初始化 ([224d2cd](https://github.com/CaoMeiYouRen/momei/commit/224d2cd))
* 优化提交成功和失败的提示信息，统一使用通用文本 ([591d441](https://github.com/CaoMeiYouRen/momei/commit/591d441))
* 修复未登录用户访问订阅内容时的权限检查逻辑 ([78bbcd3](https://github.com/CaoMeiYouRen/momei/commit/78bbcd3))
* 增强设置获取功能，处理数据库未初始化和错误情况 ([cd9717c](https://github.com/CaoMeiYouRen/momei/commit/cd9717c))
* 改进 PrimeVue i18n 同步机制，采用深度更新策略 ([ff6d731](https://github.com/CaoMeiYouRen/momei/commit/ff6d731))
* 更新查询条件以支持文章可见性过滤 ([e224e66](https://github.com/CaoMeiYouRen/momei/commit/e224e66))
* 更新管理员通知内容，支持动态应用名称 ([f93b024](https://github.com/CaoMeiYouRen/momei/commit/f93b024))
* 更新输入框类型定义以提高类型安全性 ([b967a68](https://github.com/CaoMeiYouRen/momei/commit/b967a68))
* 添加 locale 和其他常用词汇以增强国际化支持 ([9028f83](https://github.com/CaoMeiYouRen/momei/commit/9028f83))
* 添加 quill 依赖以支持富文本编辑功能 ([3a7ea5e](https://github.com/CaoMeiYouRen/momei/commit/3a7ea5e))
* 简化通知设置模式中的类型和通道定义 ([29661c3](https://github.com/CaoMeiYouRen/momei/commit/29661c3))


### 📦 代码重构

* **captcha:** 添加支持 IP 和 User Agent 的验证码验证功能 ([e313021](https://github.com/CaoMeiYouRen/momei/commit/e313021))
* 优化 PWA 插件加载逻辑以支持条件加载 ([01a58ca](https://github.com/CaoMeiYouRen/momei/commit/01a58ca))
* 优化代码结构，使用可选链和正则表达式简化逻辑 ([4682f5c](https://github.com/CaoMeiYouRen/momei/commit/4682f5c))
* 优化异步函数调用，确保返回 Promise ([ba762fd](https://github.com/CaoMeiYouRen/momei/commit/ba762fd))
* 优化组件样式，使用变量和混入提升可维护性 ([9321ce7](https://github.com/CaoMeiYouRen/momei/commit/9321ce7))
* 使用 ArticleContent 组件替换 HTML 内容渲染以增强可维护性 ([6713663](https://github.com/CaoMeiYouRen/momei/commit/6713663))
* 使用 mavon-editor 替换原有编辑器以增强内容编辑功能 ([ad29593](https://github.com/CaoMeiYouRen/momei/commit/ad29593))
* 引入新的验证模式以简化协议、音频和主题配置的处理 ([7f444fe](https://github.com/CaoMeiYouRen/momei/commit/7f444fe))
* 更新 API 路径以统一订阅和协议获取接口 ([2adae73](https://github.com/CaoMeiYouRen/momei/commit/2adae73))
* 更新用户管理界面，优化国际化支持和字段命名 ([130e699](https://github.com/CaoMeiYouRen/momei/commit/130e699))
* 移除不必要的确认对话框组件，简化代码结构 ([e25a61f](https://github.com/CaoMeiYouRen/momei/commit/e25a61f))
* 移除不必要的类型导出，简化邮件国际化管理器的接口 ([a82177f](https://github.com/CaoMeiYouRen/momei/commit/a82177f))
* 简化协议版本和评论创建逻辑，使用 assignDefined 函数处理可选字段 ([687b8e6](https://github.com/CaoMeiYouRen/momei/commit/687b8e6))
* 简化类别、帖子和标签的查找逻辑，提升代码可读性 ([e8ce91e](https://github.com/CaoMeiYouRen/momei/commit/e8ce91e))
* 重构帖子更新逻辑，简化代码并增强权限检查 ([4957cde](https://github.com/CaoMeiYouRen/momei/commit/4957cde))

# [1.3.0](https://github.com/CaoMeiYouRen/momei/compare/v1.2.0...v1.3.0) (2026-01-31)


### ✨ 新功能

* **snippets:** 实现灵感采集的 PWA 和书签工具 ([bf6d450](https://github.com/CaoMeiYouRen/momei/commit/bf6d450))
* **snippets:** 补全灵感捕捉页面的编辑、AI 聚合转换及图片上传采集功能 ([1677202](https://github.com/CaoMeiYouRen/momei/commit/1677202))
* 优化 用户协议和隐私政策页面，写入系统配置项 ([2a21965](https://github.com/CaoMeiYouRen/momei/commit/2a21965))
* 在提交页面添加表单验证错误提示 ([78191f0](https://github.com/CaoMeiYouRen/momei/commit/78191f0))
* 增加从环境变量同步配置到数据库的功能 ([3ba0f6d](https://github.com/CaoMeiYouRen/momei/commit/3ba0f6d))
* 增加字段错误处理，优化表单验证反馈 ([1ccdeb2](https://github.com/CaoMeiYouRen/momei/commit/1ccdeb2))
* 增加对音频和媒体信息的支持，优化音频时长和大小的处理逻辑 ([5f92f4e](https://github.com/CaoMeiYouRen/momei/commit/5f92f4e))
* 增加用户会话状态处理，优化登录和登出按钮显示逻辑 ([8fc533a](https://github.com/CaoMeiYouRen/momei/commit/8fc533a))
* 增加评论提交成功和失败的 Toast 提示，增强用户反馈体验 ([d496e66](https://github.com/CaoMeiYouRen/momei/commit/d496e66))
* 增强环境变量配置，支持锁定状态和脱敏逻辑 ([9ba8c35](https://github.com/CaoMeiYouRen/momei/commit/9ba8c35))
* 处理作者隐私信息，添加邮箱哈希支持并优化相关逻辑 ([637cb24](https://github.com/CaoMeiYouRen/momei/commit/637cb24))
* 实现安装向导与首运行初始化模块 ([bc9de3d](https://github.com/CaoMeiYouRen/momei/commit/bc9de3d))
* 实现数学公式 ($) 支持 ([3444f54](https://github.com/CaoMeiYouRen/momei/commit/3444f54))
* 引入 SettingKey 枚举以增强设置键名的类型安全 ([2606f0a](https://github.com/CaoMeiYouRen/momei/commit/2606f0a))
* 支持完整 URL 以实现动静分离，优化本地存储配置 ([17c42b4](https://github.com/CaoMeiYouRen/momei/commit/17c42b4))
* 更新样式变量，优化组件在深色模式下的表现 ([b456085](https://github.com/CaoMeiYouRen/momei/commit/b456085))
* 更新设置项，添加新的配置选项并修改现有字段名称 ([deb022d](https://github.com/CaoMeiYouRen/momei/commit/deb022d))
* 添加 AI 扩展和生成大纲的 API 接口 ([be18551](https://github.com/CaoMeiYouRen/momei/commit/be18551))
* 添加 AI 聊天相关类型定义，支持聊天消息和配置选项 ([6aaeee8](https://github.com/CaoMeiYouRen/momei/commit/6aaeee8))
* 添加 Hexo 迁移工具 CLI ([934e914](https://github.com/CaoMeiYouRen/momei/commit/934e914))
* 添加 Lighthouse CI 测试和优化性能、可访问性、最佳实践和 SEO 的评分标准 ([465e320](https://github.com/CaoMeiYouRen/momei/commit/465e320))
* 添加 onboarding 样式文件以支持驱动程序弹出框的样式 ([5f3f05f](https://github.com/CaoMeiYouRen/momei/commit/5f3f05f))
* 添加主题画廊功能，支持预览和保存新主题方案 ([0ebd30c](https://github.com/CaoMeiYouRen/momei/commit/0ebd30c))
* 添加主题配置管理功能，包括增删改查接口和数据模型 ([dae9f13](https://github.com/CaoMeiYouRen/momei/commit/dae9f13))
* 添加主题锁定功能，支持根据环境变量锁定配置项 ([469cec6](https://github.com/CaoMeiYouRen/momei/commit/469cec6))
* 添加主题预览功能，使用 dom-to-image-more 生成主题快照 ([975d558](https://github.com/CaoMeiYouRen/momei/commit/975d558))
* 添加可选功能配置接口并保存配置到数据库 ([1cea8a8](https://github.com/CaoMeiYouRen/momei/commit/1cea8a8))
* 添加头像组件并优化头像处理逻辑 ([c80ba64](https://github.com/CaoMeiYouRen/momei/commit/c80ba64))
* 添加安装向导的主题检查，增强安装状态反馈信息 ([1593055](https://github.com/CaoMeiYouRen/momei/commit/1593055))
* 添加安装向导的多语言支持，更新相关中间件和公共路径 ([6426add](https://github.com/CaoMeiYouRen/momei/commit/6426add))
* 添加密码哈希和验证功能，增强文章保护机制 ([6de4402](https://github.com/CaoMeiYouRen/momei/commit/6de4402))
* 添加播客功能，支持音频元数据探测与 RSS 订阅 ([56d5537](https://github.com/CaoMeiYouRen/momei/commit/56d5537))
* 添加文件上传组件 AppUploader，支持图片和音频文件上传 ([ed80887](https://github.com/CaoMeiYouRen/momei/commit/ed80887))
* 添加文章可见性设置和密码保护功能 ([cb703ed](https://github.com/CaoMeiYouRen/momei/commit/cb703ed))
* 添加灵感收纳箱页面，支持快速记录和管理灵感片段 ([28e0276](https://github.com/CaoMeiYouRen/momei/commit/28e0276))
* 添加灵感碎片管理 API，包括创建、更新、删除和聚合功能 ([70a14a0](https://github.com/CaoMeiYouRen/momei/commit/70a14a0))
* 添加灵感附件功能，支持上传图片作为灵感补充 ([6562a9a](https://github.com/CaoMeiYouRen/momei/commit/6562a9a))
* 添加站点配置选项，增强主题和邮件模板功能 ([637b859](https://github.com/CaoMeiYouRen/momei/commit/637b859))
* 添加系统设置页面及相关功能，支持设置管理和脱敏处理 ([d29b75c](https://github.com/CaoMeiYouRen/momei/commit/d29b75c))
* 添加访客投稿功能，包括提交和审核管理 ([029ee32](https://github.com/CaoMeiYouRen/momei/commit/029ee32))
* 添加音频上传支持，增加上传大小限制和类型校验 ([a1600e3](https://github.com/CaoMeiYouRen/momei/commit/a1600e3))
* 添加音频元数据探测功能，支持音频时长和大小的获取 ([8a2ed72](https://github.com/CaoMeiYouRen/momei/commit/8a2ed72))
* 添加验证码功能，更新表单验证以支持验证码校验 ([bce55df](https://github.com/CaoMeiYouRen/momei/commit/bce55df))


### 🐛 Bug 修复

* **deps:** 修复 fast-xml-parser 的 CVE-2026-25128 安全漏洞 ([c426d2f](https://github.com/CaoMeiYouRen/momei/commit/c426d2f))
* **deps:** 修复 tar 包的安全漏洞 (CVE-2026-24842) ([d2b79d0](https://github.com/CaoMeiYouRen/momei/commit/d2b79d0))
* **feed:** 优先保证音频地址出现在 RSS enclosure 标签中，避免被封面图覆盖 ([febc1c2](https://github.com/CaoMeiYouRen/momei/commit/febc1c2))
* **shared:** 使用 Web Crypto API 使 generateRandomString 支持同构运行 ([58f27d5](https://github.com/CaoMeiYouRen/momei/commit/58f27d5))
* **snippets:** 修复 ESLint v-html 警告及 Zod API 弃用问题 ([131b09d](https://github.com/CaoMeiYouRen/momei/commit/131b09d))
* **snippets:** 隐藏文件输入框的显示样式，移除不必要的按钮 ([8a1c491](https://github.com/CaoMeiYouRen/momei/commit/8a1c491))
* 优化灵感查询接口，支持分页、排序和状态筛选 ([8a8b338](https://github.com/CaoMeiYouRen/momei/commit/8a8b338))
* 优化订阅者检查逻辑，简化用户身份验证处理 ([a666349](https://github.com/CaoMeiYouRen/momei/commit/a666349))
* 优化音频元数据输入布局，新增音频大小字段 ([3a4295e](https://github.com/CaoMeiYouRen/momei/commit/3a4295e))
* 修复 lint-staged 配置以支持 CSS 和 SCSS 文件的 lint ([7a995d7](https://github.com/CaoMeiYouRen/momei/commit/7a995d7))
* 修复不安全的随机数生成器安全漏洞 (CWE-338) ([bead3d9](https://github.com/CaoMeiYouRen/momei/commit/bead3d9)), closes [#12](https://github.com/CaoMeiYouRen/momei/issues/12)
* 修改内容处理工具以支持自定义分块大小，优化翻译性能 ([9872c9a](https://github.com/CaoMeiYouRen/momei/commit/9872c9a))
* 修改开发环境下的 AUTH_SECRET 生成方式，使用随机字符串替代 ([1fb0bcc](https://github.com/CaoMeiYouRen/momei/commit/1fb0bcc))
* 修正 applyPostVisibilityFilter 中密码文章的可见性逻辑 ([532df39](https://github.com/CaoMeiYouRen/momei/commit/532df39))
* 处理 sqlite 和 postgres 中 mediumtext 和 longtext 类型的兼容性问题 ([30d3910](https://github.com/CaoMeiYouRen/momei/commit/30d3910))
* 将用户资料更新 API 方法从 PATCH 改为 PUT ([d9966a0](https://github.com/CaoMeiYouRen/momei/commit/d9966a0))
* 扩展文章接口，增加音频相关字段和统计信息 ([c6b3d88](https://github.com/CaoMeiYouRen/momei/commit/c6b3d88))
* 更改按钮图标为闪电，提升音频元数据探测功能的视觉效果 ([a814f47](https://github.com/CaoMeiYouRen/momei/commit/a814f47))
* 更新密码和身份验证相关的状态常量，优化用户体验 ([867efbc](https://github.com/CaoMeiYouRen/momei/commit/867efbc))
* 更新文章状态提示和访问控制信息，优化用户体验 ([903673a](https://github.com/CaoMeiYouRen/momei/commit/903673a))
* 更新部署指南和快速开始文档，修改存储类型默认值为 local ([a89130f](https://github.com/CaoMeiYouRen/momei/commit/a89130f))
* 添加上传功能的国际化支持，更新英文和中文语言包 ([25671e6](https://github.com/CaoMeiYouRen/momei/commit/25671e6))
* 添加作者 ID 和关联文章 ID 字段到 Snippet 实体 ([fef2545](https://github.com/CaoMeiYouRen/momei/commit/fef2545))
* 添加内容处理工具以支持长文章的拆分和翻译优化 ([a5d3d21](https://github.com/CaoMeiYouRen/momei/commit/a5d3d21))
* 添加安全配置和上传限制，优化外部资源 URL 白名单获取方式 ([49e811f](https://github.com/CaoMeiYouRen/momei/commit/49e811f))
* 添加安装状态检查，已安装时重定向到首页 ([9921e90](https://github.com/CaoMeiYouRen/momei/commit/9921e90))
* 添加播客列的国际化支持 ([be7c131](https://github.com/CaoMeiYouRen/momei/commit/be7c131))
* 添加播客标签支持并更新国际化文本 ([356f5af](https://github.com/CaoMeiYouRen/momei/commit/356f5af))
* 添加音频处理支持，更新创建和编辑文章接口以包含音频相关字段 ([64dd137](https://github.com/CaoMeiYouRen/momei/commit/64dd137))


### 📦 代码重构

* **utils:** 优化 ContentProcessor 拆分逻辑并补充测试用例 ([785c1da](https://github.com/CaoMeiYouRen/momei/commit/785c1da))
* 优化 API 逻辑，简化字段更新，新增 assignDefined 工具函数 ([86deadf](https://github.com/CaoMeiYouRen/momei/commit/86deadf))
* 优化主题画廊样式，提升可读性和用户体验 ([130656a](https://github.com/CaoMeiYouRen/momei/commit/130656a))
* 优化代码以安全访问用户会话信息，避免潜在的空值错误 ([a62cac8](https://github.com/CaoMeiYouRen/momei/commit/a62cac8))
* 优化环境变量配置，支持智能推断与零配置启动 ([3c5b8fa](https://github.com/CaoMeiYouRen/momei/commit/3c5b8fa))
* 优化身份验证逻辑，使用上下文挂载用户信息 ([81af5e7](https://github.com/CaoMeiYouRen/momei/commit/81af5e7))
* 增加音频和封面图的预览功能，优化用户体验 ([b088624](https://github.com/CaoMeiYouRen/momei/commit/b088624))
* 增强数据库配置支持，自动推断 SQLite 和文件路径 ([21464dd](https://github.com/CaoMeiYouRen/momei/commit/21464dd))
* 应用统一的文章可见性过滤逻辑，优化查询处理 ([75f50b4](https://github.com/CaoMeiYouRen/momei/commit/75f50b4))
* 引入权限校验工具 requireAdmin 和 requireAdminOrAuthor ([6c370d2](https://github.com/CaoMeiYouRen/momei/commit/6c370d2))
* 提取 Scrypt 哈希和验证逻辑到独立模块，简化密码和 API 密钥处理 ([f18e5d4](https://github.com/CaoMeiYouRen/momei/commit/f18e5d4))
* 添加 emailHash 支持以优化头像处理逻辑并增强隐私保护 ([e141559](https://github.com/CaoMeiYouRen/momei/commit/e141559))
* 添加本地存储配置选项，增强 S3 存储支持，更新国际化文本 ([38b08b2](https://github.com/CaoMeiYouRen/momei/commit/38b08b2))
* 添加身份验证中间件并记录请求与响应信息 ([45863b2](https://github.com/CaoMeiYouRen/momei/commit/45863b2))
* 添加身份验证和权限中间件，更新页面元数据以使用新中间件 ([d01c4fd](https://github.com/CaoMeiYouRen/momei/commit/d01c4fd))
* 添加错误页面和国际化支持，优化错误处理体验 ([8666bc4](https://github.com/CaoMeiYouRen/momei/commit/8666bc4))
* 移除访客角色，更新权限校验逻辑 ([97f6781](https://github.com/CaoMeiYouRen/momei/commit/97f6781))
* 重构主题设置页面，拆分为多个组件以提高可维护性 ([1fd06de](https://github.com/CaoMeiYouRen/momei/commit/1fd06de))
* 重构安装向导组件以提高可维护性和可读性 ([916cc78](https://github.com/CaoMeiYouRen/momei/commit/916cc78))

# [1.2.0](https://github.com/CaoMeiYouRen/momei/compare/v1.1.0...v1.2.0) (2026-01-24)


### ⚡ 性能优化

* 优化 Lighthouse 跑分，修复 SEO、无障碍及 CLS 问题 ([6d5a760](https://github.com/CaoMeiYouRen/momei/commit/6d5a760))


### ✨ 新功能

* 为图片添加懒加载支持，提升页面性能 ([6eac3e9](https://github.com/CaoMeiYouRen/momei/commit/6eac3e9))
* 优化提示信息，统一使用国际化文本，增强用户体验 ([04c85b4](https://github.com/CaoMeiYouRen/momei/commit/04c85b4))
* 优化评论获取逻辑，移除邮箱查询，支持游客评论身份凭证 ([8070c4f](https://github.com/CaoMeiYouRen/momei/commit/8070c4f))
* 创建 Markdown 渲染器并优化图片懒加载支持 ([db9ecc7](https://github.com/CaoMeiYouRen/momei/commit/db9ecc7))
* 在 AI 服务中添加用户 ID 支持，优化日志记录和功能调用 ([46e64a6](https://github.com/CaoMeiYouRen/momei/commit/46e64a6))
* 在 AI 服务中添加用户 ID 支持，优化日志记录和功能调用 ([28c9844](https://github.com/CaoMeiYouRen/momei/commit/28c9844))
* 增加主题设置中的深色模式支持，扩展颜色配置选项 ([ab43129](https://github.com/CaoMeiYouRen/momei/commit/ab43129))
* 增加主题设置中的自定义 CSS 支持，允许用户注入样式 ([f9eee90](https://github.com/CaoMeiYouRen/momei/commit/f9eee90))
* 增强 Markdown 渲染能力，支持图片 Lightbox 预览和代码组功能 ([3dcf86c](https://github.com/CaoMeiYouRen/momei/commit/3dcf86c))
* 增强富媒体与交互渲染能力并优化文档编号 ([3cf752a](https://github.com/CaoMeiYouRen/momei/commit/3cf752a))
* 实现备案信息展示功能 ([9e97a14](https://github.com/CaoMeiYouRen/momei/commit/9e97a14))
* 实现评论系统前端 UI 与文章访问限制界面 ([eb2f49d](https://github.com/CaoMeiYouRen/momei/commit/eb2f49d))
* 支持根据用户邮箱筛选评论，优化评论获取逻辑 ([f4daac8](https://github.com/CaoMeiYouRen/momei/commit/f4daac8))
* 更新主题配色方案，添加新主题和颜色变量，优化颜色处理逻辑 ([0f81d47](https://github.com/CaoMeiYouRen/momei/commit/0f81d47))
* 更新主题预设为“极客紫”，添加自定义主题支持及相关提示信息 ([170d7e0](https://github.com/CaoMeiYouRen/momei/commit/170d7e0))
* 更新数据库结构，添加用户、文章、评论和系统设置表字段 ([76f2e34](https://github.com/CaoMeiYouRen/momei/commit/76f2e34))
* 添加 gray-matter 依赖以支持 Markdown 文件解析 ([b54ee5b](https://github.com/CaoMeiYouRen/momei/commit/b54ee5b))
* 添加 highlight.js 支持代码高亮，优化 Markdown 渲染体验 ([ff20884](https://github.com/CaoMeiYouRen/momei/commit/ff20884))
* 添加 Markdown 格式化功能，集成 @lint-md/core 进行内容美化 ([826273d](https://github.com/CaoMeiYouRen/momei/commit/826273d))
* 添加 PV 缓存系统，优化阅读量统计与数据库写入性能 ([14b8cfd](https://github.com/CaoMeiYouRen/momei/commit/14b8cfd))
* 添加主题与定制化系统，支持主题设置的获取与更新 ([a7d512e](https://github.com/CaoMeiYouRen/momei/commit/a7d512e))
* 添加主题设置中的点缀色支持，更新相关接口和语言文件 ([2e30334](https://github.com/CaoMeiYouRen/momei/commit/2e30334))
* 添加主题设置页面，支持主题定制和实时预览功能 ([93e2f22](https://github.com/CaoMeiYouRen/momei/commit/93e2f22))
* 添加外部资源 URL 域名白名单配置，增强系统安全性 ([5b9f801](https://github.com/CaoMeiYouRen/momei/commit/5b9f801))
* 添加数据库同步配置和邮件验证选项，优化短信和内容处理设置 ([af50267](https://github.com/CaoMeiYouRen/momei/commit/af50267))
* 添加文章可见性策略，支持公开、私密、密码保护等选项 ([056a124](https://github.com/CaoMeiYouRen/momei/commit/056a124))
* 添加本地存储适配器，支持文件上传及环境检测逻辑 ([34397f4](https://github.com/CaoMeiYouRen/momei/commit/34397f4))
* 添加流式翻译功能，优化内容翻译过程和错误处理 ([2d1a557](https://github.com/CaoMeiYouRen/momei/commit/2d1a557))
* 添加流式翻译功能，支持长文章分段处理和错误处理 ([268760d](https://github.com/CaoMeiYouRen/momei/commit/268760d))
* 添加演示模式功能，集成引导和模拟 AI 服务，优化用户体验 ([a7dc826](https://github.com/CaoMeiYouRen/momei/commit/a7dc826))
* 添加演示模式引导功能，优化用户导航体验和多语言支持 ([14c4213](https://github.com/CaoMeiYouRen/momei/commit/14c4213))
* 添加演示模式进度文本支持，优化用户引导体验 ([5c36eb9](https://github.com/CaoMeiYouRen/momei/commit/5c36eb9))
* 添加用户协议和隐私政策页面，更新注册和登录流程中的法律提示 ([333f96e](https://github.com/CaoMeiYouRen/momei/commit/333f96e))
* 添加站点地图链接到页脚，增强用户导航体验 ([cc36255](https://github.com/CaoMeiYouRen/momei/commit/cc36255))
* 添加管理员账号配置，首位注册用户自动获得管理员角色 ([ea571df](https://github.com/CaoMeiYouRen/momei/commit/ea571df))
* 添加管理员选项以设置创建时间和浏览量 ([df202eb](https://github.com/CaoMeiYouRen/momei/commit/df202eb))
* 添加自定义 URL 验证，确保主题和帖子中的链接符合安全白名单 ([8c67ed3](https://github.com/CaoMeiYouRen/momei/commit/8c67ed3))
* 添加评论功能，支持评论表结构及相关逻辑 ([5abbfcb](https://github.com/CaoMeiYouRen/momei/commit/5abbfcb))
* 添加评论管理功能，支持评论的创建、删除和访问控制 ([ffbd1cf](https://github.com/CaoMeiYouRen/momei/commit/ffbd1cf))
* 添加评论管理后台，支持评论筛选和批量操作功能 ([a0d51ae](https://github.com/CaoMeiYouRen/momei/commit/a0d51ae))
* 添加高亮样式支持，优化代码块和评论区的显示效果 ([6f961b6](https://github.com/CaoMeiYouRen/momei/commit/6f961b6))
* 集成验证码系统，支持多种提供者并更新相关配置 ([f28d420](https://github.com/CaoMeiYouRen/momei/commit/f28d420))


### 🐛 Bug 修复

* **security:** 修复 devalue, tar 和 h3 的高危安全漏洞 ([4746694](https://github.com/CaoMeiYouRen/momei/commit/4746694))
* 优化 Demo 模式支持，更新相关环境变量配置 ([1c03e45](https://github.com/CaoMeiYouRen/momei/commit/1c03e45))
* 优化响应式样式，调整媒体查询条件以改善布局 ([db51ad8](https://github.com/CaoMeiYouRen/momei/commit/db51ad8))
* 优化深色模式下的颜色覆盖逻辑，确保主色回退到预设值 ([35c8bda](https://github.com/CaoMeiYouRen/momei/commit/35c8bda))
* 优化评论列表加载状态的样式，增强用户体验 ([d6482d6](https://github.com/CaoMeiYouRen/momei/commit/d6482d6))
* 使用 js-yaml 替代 gray-matter 解析 Markdown 文件的前置内容 ([2f08dac](https://github.com/CaoMeiYouRen/momei/commit/2f08dac))
* 修复 TypeORM 实体元数据丢失和 Postgres 字段重复定义问题 ([89be718](https://github.com/CaoMeiYouRen/momei/commit/89be718))
* 修复样式问题，调整背景颜色和媒体查询条件 ([b0df55f](https://github.com/CaoMeiYouRen/momei/commit/b0df55f))
* 修复游客信息读取逻辑以支持浏览器环境 ([731de84](https://github.com/CaoMeiYouRen/momei/commit/731de84))
* 修复管理员菜单项的类型定义和点击事件处理 ([d02b069](https://github.com/CaoMeiYouRen/momei/commit/d02b069))
* 修复评论内容未在界面展示的问题 ([93c0bf5](https://github.com/CaoMeiYouRen/momei/commit/93c0bf5))
* 更新 lintMarkdown 配置，禁用多个空代码和标点检查 ([2ea2a82](https://github.com/CaoMeiYouRen/momei/commit/2ea2a82))
* 更新 Markdown 导入路径，确保正确引用共享模块 ([f8e275f](https://github.com/CaoMeiYouRen/momei/commit/f8e275f))
* 更新 tar 依赖版本至 7.5.4，修复潜在的安全问题 ([a7ea289](https://github.com/CaoMeiYouRen/momei/commit/a7ea289))
* 更新主题设置中的背景颜色占位符，确保与当前预设值一致 ([8981a31](https://github.com/CaoMeiYouRen/momei/commit/8981a31))
* 更新依赖项 seroval 至 1.4.2 以解决兼容性问题 ([8fd406b](https://github.com/CaoMeiYouRen/momei/commit/8fd406b))
* 更新公共路径，允许访问类别、标签和归档页面 ([5f4c807](https://github.com/CaoMeiYouRen/momei/commit/5f4c807))
* 更新样式导入路径，优化媒体查询条件 ([af64381](https://github.com/CaoMeiYouRen/momei/commit/af64381))
* 更新演示模式下的请求拦截逻辑，确保路径处理一致性 ([841bec0](https://github.com/CaoMeiYouRen/momei/commit/841bec0))
* 添加 sitemap 配置以支持搜索引擎优化 ([96ee8a5](https://github.com/CaoMeiYouRen/momei/commit/96ee8a5))
* 添加备案信息国际化支持，更新相关文案 ([33d24bf](https://github.com/CaoMeiYouRen/momei/commit/33d24bf))
* 调整评论组件结构以修复 Nuxt 自动导入失效问题 ([05fd6e0](https://github.com/CaoMeiYouRen/momei/commit/05fd6e0))
* 调整鉴权中间件以允许匿名用户发表评论和解锁文章 ([baa1082](https://github.com/CaoMeiYouRen/momei/commit/baa1082))


### 📦 代码重构

* 优化 Markdown 警告样式，移除不必要的 SVG 图标前缀 ([0102fa6](https://github.com/CaoMeiYouRen/momei/commit/0102fa6))
* 优化 PV 缓存系统，支持 Redis 缓存并增强内存缓存逻辑 ([914b58f](https://github.com/CaoMeiYouRen/momei/commit/914b58f))
* 优化第三方登录的显示方式 ([0611058](https://github.com/CaoMeiYouRen/momei/commit/0611058))
* 优化翻译功能，支持标题和摘要的并行翻译 ([2564a09](https://github.com/CaoMeiYouRen/momei/commit/2564a09))
* 更新 Markdown 格式化函数为异步，确保动态导入 lintMarkdown ([2bc8f2e](https://github.com/CaoMeiYouRen/momei/commit/2bc8f2e))
* 更新 Markdown 格式化规则以禁用标点符号处理，避免关键字转换问题 ([e615e96](https://github.com/CaoMeiYouRen/momei/commit/e615e96))
* 更新 zhlint 规则以优化 Markdown 内容检查 ([2606415](https://github.com/CaoMeiYouRen/momei/commit/2606415))
* 添加无服务器环境检测功能并优化日志模块 ([7a3a213](https://github.com/CaoMeiYouRen/momei/commit/7a3a213))
* 添加演示模式拦截逻辑，增强数据安全性和用户体验 ([706a21d](https://github.com/CaoMeiYouRen/momei/commit/706a21d))
* 移除主题设置中的自定义 CSS 字段及提示信息 ([7ba7f7f](https://github.com/CaoMeiYouRen/momei/commit/7ba7f7f))
* 移除数据库初始化中的演示数据预填充逻辑，优化代码结构; 添加演示模式下的假数据预填充插件 ([cd8dc8b](https://github.com/CaoMeiYouRen/momei/commit/cd8dc8b))
* 统一主题设置接口字段命名，使用驼峰命名法 ([75d6636](https://github.com/CaoMeiYouRen/momei/commit/75d6636))
* 迁移字数统计和阅读时间估算功能 ([d53b75e](https://github.com/CaoMeiYouRen/momei/commit/d53b75e))

# [1.1.0](https://github.com/CaoMeiYouRen/momei/compare/v1.0.0...v1.1.0) (2026-01-17)


### ✨ 新功能

* **admin:** 实现了管理后台语言标识与纯英文实体的多语言智能同步 ([cf7b40e](https://github.com/CaoMeiYouRen/momei/commit/cf7b40e))
* **i18n:** 实现 (slug, language) 复合唯一索引，更新语言感知 API 并优化搜索逻辑 ([487724f](https://github.com/CaoMeiYouRen/momei/commit/487724f))
* **i18n:** 实现了文章、分类和标签的跨语言智能切换及语言过滤 ([06421d2](https://github.com/CaoMeiYouRen/momei/commit/06421d2))
* **i18n:** 实现多语言列表聚合逻辑与翻译关联支持 ([4f0d55d](https://github.com/CaoMeiYouRen/momei/commit/4f0d55d))
* link subscribers with users and update entity schema ([78986a1](https://github.com/CaoMeiYouRen/momei/commit/78986a1))
* **seo:** 引入 @nuxtjs/sitemap 并添加 Google/Bing Search Console 支持 ([72c0836](https://github.com/CaoMeiYouRen/momei/commit/72c0836))
* **subscription:** 实现 RSS 订阅源与基础邮件订阅功能 ([ff5e8c6](https://github.com/CaoMeiYouRen/momei/commit/ff5e8c6))
* 为 GitHub 和 Google 登录按钮添加样式类以增强可读性 ([c7c128b](https://github.com/CaoMeiYouRen/momei/commit/c7c128b))
* 为分类和标签表添加 translation_id 字段及唯一约束，优化数据结构 ([ba9e39c](https://github.com/CaoMeiYouRen/momei/commit/ba9e39c))
* 优化 sitemap 生成逻辑，支持动态文章、分类和标签路由 ([0c2efd8](https://github.com/CaoMeiYouRen/momei/commit/0c2efd8))
* 优化搜索功能，增加频率限制和数据库索引，提升性能和安全性 ([1bc392a](https://github.com/CaoMeiYouRen/momei/commit/1bc392a))
* 优化权限检查，重构角色验证逻辑，支持多角色校验 ([a13f740](https://github.com/CaoMeiYouRen/momei/commit/a13f740))
* 优化标签页面的 SEO 和动态路由翻译逻辑 ([0a09f4a](https://github.com/CaoMeiYouRen/momei/commit/0a09f4a))
* 优化版权声明系统，支持多种 CC 协议及禁止转载选项 ([a5ac2c8](https://github.com/CaoMeiYouRen/momei/commit/a5ac2c8))
* 优化管理页面样式，调整列宽和过滤器功能 ([7442af2](https://github.com/CaoMeiYouRen/momei/commit/7442af2))
* 优化聚合逻辑，使用语言优先匹配，更新翻译标识生成方式 ([d39e716](https://github.com/CaoMeiYouRen/momei/commit/d39e716))
* 后台内容管理默认显示全部语言 ([9cf6306](https://github.com/CaoMeiYouRen/momei/commit/9cf6306))
* 在文章编辑页添加预览按钮并在详情页显示草稿状态提醒 ([73ae693](https://github.com/CaoMeiYouRen/momei/commit/73ae693))
* 增加 Google 登录支持，更新相关文档和界面 ([778d99a](https://github.com/CaoMeiYouRen/momei/commit/778d99a))
* 增加 Google 账号绑定功能，支持用户链接和解绑 Google 账号 ([988c19f](https://github.com/CaoMeiYouRen/momei/commit/988c19f))
* 增加 RSS 国际化支持，支持按语言参数过滤和自动语言探测 ([e8465c4](https://github.com/CaoMeiYouRen/momei/commit/e8465c4))
* 增加 RSS 订阅功能，支持分类和标签的独立订阅源 ([7b4f1fe](https://github.com/CaoMeiYouRen/momei/commit/7b4f1fe))
* 增加获取语言的功能，优化 RSS 生成逻辑 ([f7383e0](https://github.com/CaoMeiYouRen/momei/commit/f7383e0))
* 实现分类和标签的聚合功能及索引页面 ([b8aba87](https://github.com/CaoMeiYouRen/momei/commit/b8aba87))
* 实现动态 robots.txt 并优化爬虫抓取规则 ([0b5e249](https://github.com/CaoMeiYouRen/momei/commit/0b5e249))
* 实现多语言支持，添加语言切换器并优化相关组件 ([bbfb03b](https://github.com/CaoMeiYouRen/momei/commit/bbfb03b))
* 实现多语言支持的 API 调用，重构相关组件以使用新方法 ([fcb66fe](https://github.com/CaoMeiYouRen/momei/commit/fcb66fe))
* 实现文章字数统计、阅读时长预估及自定义版权声明组件 ([dea3d8a](https://github.com/CaoMeiYouRen/momei/commit/dea3d8a))
* 实现用户个性化偏好设置（语言和时区） ([ef312f1](https://github.com/CaoMeiYouRen/momei/commit/ef312f1))
* 引入文章状态机，优化权限管理并支持多角色检查 ([8a66875](https://github.com/CaoMeiYouRen/momei/commit/8a66875))
* 支持通过环境变量配置默认版权声明协议 ([4edccb0](https://github.com/CaoMeiYouRen/momei/commit/4edccb0))
* 更新 API 查询以支持语言过滤，确保数据与当前语言一致 ([ebe2337](https://github.com/CaoMeiYouRen/momei/commit/ebe2337))
* 更新导航链接以支持国际化路径 ([b7e85a8](https://github.com/CaoMeiYouRen/momei/commit/b7e85a8))
* 更新模板以支持动态主色，增强可定制性 ([25d87f7](https://github.com/CaoMeiYouRen/momei/commit/25d87f7))
* 更新管理后台语言标识显示，使用国际化翻译标签 ([05ed4d0](https://github.com/CaoMeiYouRen/momei/commit/05ed4d0))
* 更新语言标识符为 'zh-CN'，添加订阅者表及相关字段 ([674a52c](https://github.com/CaoMeiYouRen/momei/commit/674a52c))
* 添加 AI 名称翻译和别名生成功能，优化内容创作体验 ([6b1e674](https://github.com/CaoMeiYouRen/momei/commit/6b1e674))
* 添加 AI 名称翻译和别名生成功能，支持多语言同步 ([88864b2](https://github.com/CaoMeiYouRen/momei/commit/88864b2))
* 添加 AI 提供者的健康检查功能，增强服务稳定性 ([2656ed2](https://github.com/CaoMeiYouRen/momei/commit/2656ed2))
* 添加 AI 摘要自动提取、智能标签推荐和 URL Slug 生成支持 ([2e9ac61](https://github.com/CaoMeiYouRen/momei/commit/2e9ac61))
* 添加 AI 标题建议、摘要生成和标签推荐功能，提升内容创作效率 ([6c2065c](https://github.com/CaoMeiYouRen/momei/commit/6c2065c))
* 添加 AI 翻译功能，支持内容翻译和语言选择 ([f859f0d](https://github.com/CaoMeiYouRen/momei/commit/f859f0d))
* 添加 AI 集成模块，支持多种服务提供商和配置选项 ([8bb408b](https://github.com/CaoMeiYouRen/momei/commit/8bb408b))
* 添加 API 密钥管理功能，支持创建和删除 API 密钥 ([66ec7f1](https://github.com/CaoMeiYouRen/momei/commit/66ec7f1))
* 添加 API 密钥过期选项，支持设置密钥有效期 ([490fbaf](https://github.com/CaoMeiYouRen/momei/commit/490fbaf))
* 添加国际化支持，更新 Nuxt 配置以支持基本 URL ([15c1500](https://github.com/CaoMeiYouRen/momei/commit/15c1500))
* 添加多语言支持，优化语言切换和数据获取逻辑 ([9951412](https://github.com/CaoMeiYouRen/momei/commit/9951412))
* 添加多语言支持，更新语言代码为 'zh-CN' 和 'en-US' ([67a9412](https://github.com/CaoMeiYouRen/momei/commit/67a9412))
* 添加搜索功能模块，支持关键词搜索和多维度过滤 ([f462f49](https://github.com/CaoMeiYouRen/momei/commit/f462f49))
* 添加类别支持到文章创建和更新接口，更新相关查询参数 ([e04c5e4](https://github.com/CaoMeiYouRen/momei/commit/e04c5e4))
* 添加翻译功能，支持语言选择和内容翻译 ([d10350f](https://github.com/CaoMeiYouRen/momei/commit/d10350f))
* 添加翻译标识和提示，支持多语言实体关联 ([f50625b](https://github.com/CaoMeiYouRen/momei/commit/f50625b))
* 添加翻译状态显示和聚合功能，优化标签和分类管理 ([7a531aa](https://github.com/CaoMeiYouRen/momei/commit/7a531aa))
* 添加订阅管理功能，支持查看、更新和删除订阅者 ([9b7ba46](https://github.com/CaoMeiYouRen/momei/commit/9b7ba46))
* 添加语言参数支持，优化 AI 标题建议、摘要生成和标签推荐功能 ([811da1b](https://github.com/CaoMeiYouRen/momei/commit/811da1b))
* 添加语言选项支持，增强多语言功能 ([20490ae](https://github.com/CaoMeiYouRen/momei/commit/20490ae))
* 添加邮件订阅表单，支持用户自动填充邮箱并处理订阅请求 ([cb8bfb7](https://github.com/CaoMeiYouRen/momei/commit/cb8bfb7))
* 统一分类和标签的创建与更新逻辑，添加翻译组唯一性校验 ([5c95832](https://github.com/CaoMeiYouRen/momei/commit/5c95832))


### 🐛 Bug 修复

* **admin:** 修正用户管理页面的组件自动导入名称，添加必要的目录前缀 ([fce1af7](https://github.com/CaoMeiYouRen/momei/commit/fce1af7))
* **components:** 将组件文件名和标签从 PascalCase 更改为 kebab-case ([caf99bb](https://github.com/CaoMeiYouRen/momei/commit/caf99bb))
* **i18n:** 修复管理后台语言选择器的国际化显示问题，确保 UI 与内容语言分离 ([d6dc092](https://github.com/CaoMeiYouRen/momei/commit/d6dc092))
* **i18n:** 补全缺失的国际化键值 common.select_parent ([ee6b268](https://github.com/CaoMeiYouRen/momei/commit/ee6b268))
* **pnpm:** 移除重复的 markdown-it 和 markdown-it-anchor 依赖项 ([dc655b1](https://github.com/CaoMeiYouRen/momei/commit/dc655b1))
* **schema:** 修复 Zod merge 弃用警告并优化全量列表排序 ([1b248d1](https://github.com/CaoMeiYouRen/momei/commit/1b248d1))
* **server:** 修复 RSS 订阅内容为 Markdown 的问题，已编译为 HTML ([e1b37cf](https://github.com/CaoMeiYouRen/momei/commit/e1b37cf))
* **server:** 修复分类和标签 API 在 PostgreSQL 上的子查询 SQL 报错 ([55ad84d](https://github.com/CaoMeiYouRen/momei/commit/55ad84d))
* **styles:** 添加 PrimeVue 数据表和分页器的暗模式修复 ([e9b26f8](https://github.com/CaoMeiYouRen/momei/commit/e9b26f8))
* **taxonomy:** 优化分页上限并修正标签云排序 ([2bbdaf4](https://github.com/CaoMeiYouRen/momei/commit/2bbdaf4))
* **taxonomy:** 修复分类/标签页 400 错误并优化 i18n 话术 ([2a2227a](https://github.com/CaoMeiYouRen/momei/commit/2a2227a))
* 优化 API 密钥管理界面样式，增强用户体验 ([78e6f8e](https://github.com/CaoMeiYouRen/momei/commit/78e6f8e))
* 优化保存操作的提示信息，增强错误处理逻辑 ([da770b7](https://github.com/CaoMeiYouRen/momei/commit/da770b7))
* 优化分类和标签的查询逻辑，支持语言过滤以提高数据准确性 ([5543b55](https://github.com/CaoMeiYouRen/momei/commit/5543b55))
* 优化数据库适配器配置，简化用户创建后关联订阅逻辑 ([363ddf3](https://github.com/CaoMeiYouRen/momei/commit/363ddf3))
* 优化文章浏览计数逻辑，确保在客户端执行时正确更新视图 ([42775e8](https://github.com/CaoMeiYouRen/momei/commit/42775e8))
* 优化文章详情页和文章卡片的样式，调整间距和分类标签显示 ([d05c366](https://github.com/CaoMeiYouRen/momei/commit/d05c366))
* 优化管理页面样式，调整过滤器和翻译状态显示 ([1d2241c](https://github.com/CaoMeiYouRen/momei/commit/1d2241c))
* 优化订阅表单样式，增强用户体验并添加动画效果 ([5265509](https://github.com/CaoMeiYouRen/momei/commit/5265509))
* 优化路径处理逻辑，确保中间件正确识别基础路径 ([4706fde](https://github.com/CaoMeiYouRen/momei/commit/4706fde))
* 优化邮件发送失败时的日志记录并简化 RSS 订阅更新逻辑 ([a4976e0](https://github.com/CaoMeiYouRen/momei/commit/a4976e0))
* 修正数据库查询中的字段名以确保正确性 ([d5757b8](https://github.com/CaoMeiYouRen/momei/commit/d5757b8))
* 修正标签和分类名称在不同语言下的唯一性校验并重构标签逻辑 ([bea5184](https://github.com/CaoMeiYouRen/momei/commit/bea5184))
* 在文章表中添加 translation_id 和 copyright 字段 ([6833648](https://github.com/CaoMeiYouRen/momei/commit/6833648))
* 在翻译功能中添加源文章 ID 支持，优化预填充逻辑 ([ffa1183](https://github.com/CaoMeiYouRen/momei/commit/ffa1183))
* 增加 API 密钥验证时的空值检查，确保函数返回正确结果 ([fe9974a](https://github.com/CaoMeiYouRen/momei/commit/fe9974a))
* 增加 GitHub 和 Google 登录的环境变量例子 ([2f52c2b](https://github.com/CaoMeiYouRen/momei/commit/2f52c2b))
* 增加 translationId 字段的长度限制至 255，优化数据验证 ([c564d17](https://github.com/CaoMeiYouRen/momei/commit/c564d17))
* 增加对全局 UI 语言变化的监听，优化语言聚合逻辑 ([cb34f6d](https://github.com/CaoMeiYouRen/momei/commit/cb34f6d))
* 增加标签页面的动态路由支持，生成 RSS 订阅源 ([777d252](https://github.com/CaoMeiYouRen/momei/commit/777d252))
* 增强已链接账户显示，添加账户 ID 信息和样式 ([55c4181](https://github.com/CaoMeiYouRen/momei/commit/55c4181))
* 增强搜索功能，添加自动完成和搜索结果过渡效果 ([8731185](https://github.com/CaoMeiYouRen/momei/commit/8731185))
* 将文章状态提醒组件化并调整样式以提高可读性 ([7cc929c](https://github.com/CaoMeiYouRen/momei/commit/7cc929c))
* 更新 API 请求频率限制，增加订阅接口的频率限制 ([e0ed21a](https://github.com/CaoMeiYouRen/momei/commit/e0ed21a))
* 更新归档接口以支持多语言查询，优化语言处理逻辑 ([92a45b3](https://github.com/CaoMeiYouRen/momei/commit/92a45b3))
* 更新样式以使用新的 RGB 语法，增强代码可读性 ([2e7fb29](https://github.com/CaoMeiYouRen/momei/commit/2e7fb29))
* 更新状态转换逻辑，仅允许管理员进行状态变更 ([1d2e98c](https://github.com/CaoMeiYouRen/momei/commit/1d2e98c))
* 更新确认删除对话框，支持动态标题和删除确认信息 ([db50523](https://github.com/CaoMeiYouRen/momei/commit/db50523))
* 更新站点 URL 为 https://momei.app，确保一致性 ([61cbbf2](https://github.com/CaoMeiYouRen/momei/commit/61cbbf2))
* 更新联系链接至新网站地址 ([655ad68](https://github.com/CaoMeiYouRen/momei/commit/655ad68))
* 添加 translationId 查询参数以支持翻译管理 ([55f80b3](https://github.com/CaoMeiYouRen/momei/commit/55f80b3))
* 添加同步管理员角色功能，确保数据库中管理员角色的正确性 ([aeb7674](https://github.com/CaoMeiYouRen/momei/commit/aeb7674))
* 添加文章状态选项，支持已退回和已隐藏状态 ([d7b50af](https://github.com/CaoMeiYouRen/momei/commit/d7b50af))
* 添加文章的分类和作者信息，优化状态转换校验逻辑 ([6c6145e](https://github.com/CaoMeiYouRen/momei/commit/6c6145e))


### 📦 代码重构

* 优化 AI 标题建议、摘要生成和标签推荐接口，提升内容创作效率 ([f061372](https://github.com/CaoMeiYouRen/momei/commit/f061372))
* 优化摘要生成提示，明确输出格式要求 ([1f82021](https://github.com/CaoMeiYouRen/momei/commit/1f82021))
* 优化模板变量渲染逻辑，增强代码可读性和健壮性 ([c8d0f66](https://github.com/CaoMeiYouRen/momei/commit/c8d0f66))
* 优化管理员用户管理页面结构并修复 lint 错误 ([9d7e7ce](https://github.com/CaoMeiYouRen/momei/commit/9d7e7ce))
* 优化语言处理逻辑，确保返回类型更明确 ([1516e54](https://github.com/CaoMeiYouRen/momei/commit/1516e54))
* 优化语言检测逻辑，支持从查询参数获取用户语言 ([4dedd67](https://github.com/CaoMeiYouRen/momei/commit/4dedd67))
* 优化错误处理，使用 z.treeifyError 格式化错误信息 ([663720d](https://github.com/CaoMeiYouRen/momei/commit/663720d))
* 增加对 en-US 语言的支持，优化语言映射逻辑 ([c197619](https://github.com/CaoMeiYouRen/momei/commit/c197619))
* 提取 AI 服务配置到环境变量，简化 AI 提供商获取逻辑 ([857fd1d](https://github.com/CaoMeiYouRen/momei/commit/857fd1d))
* 更新服务路径，统一服务导入方式 ([d913fc3](https://github.com/CaoMeiYouRen/momei/commit/d913fc3))
* 更新查询构建器类型定义以增强类型安全性 ([3b4e7c7](https://github.com/CaoMeiYouRen/momei/commit/3b4e7c7))
* 替换已弃用的 z.nativeEnum 为 z.enum ([88428d6](https://github.com/CaoMeiYouRen/momei/commit/88428d6))
* 添加文章编辑器设置组件，整合 AI 功能与文件上传处理 ([dd78fba](https://github.com/CaoMeiYouRen/momei/commit/dd78fba))

# 1.0.0 (2026-01-10)


### ✨ 新功能

* **archives:** 添加归档链接和国际化支持，优化归档页面内容 ([35bf067](https://github.com/CaoMeiYouRen/momei/commit/35bf067))
* **archives:** 添加归档页面及相关 API，支持按年/月聚合文章 ([8d34378](https://github.com/CaoMeiYouRen/momei/commit/8d34378))
* 为文章封面图像添加宽高属性和样式，优化显示效果 ([eedf9b0](https://github.com/CaoMeiYouRen/momei/commit/eedf9b0))
* 在页脚添加 GitHub 和文档链接，并更新版权年份 ([130f794](https://github.com/CaoMeiYouRen/momei/commit/130f794))
* 增加文章阅读量统计功能，支持防刷逻辑 ([e5c2128](https://github.com/CaoMeiYouRen/momei/commit/e5c2128))
* 实现文章的 CRUD API，添加文章获取、更新、删除功能，并支持文件上传 ([18a6b70](https://github.com/CaoMeiYouRen/momei/commit/18a6b70))
* 引入日期格式化工具，移除冗余的日期格式化函数，优化代码结构 ([8390031](https://github.com/CaoMeiYouRen/momei/commit/8390031))
* 更新主题切换图标，添加颜色方案配置，优化样式过渡效果 ([1471cc2](https://github.com/CaoMeiYouRen/momei/commit/1471cc2))
* 更新国际化文本，添加文章管理页面相关的翻译项，优化用户界面提示 ([d46c09d](https://github.com/CaoMeiYouRen/momei/commit/d46c09d))
* 更新导航栏和移动端菜单，添加深色/浅色模式切换功能 ([09fb778](https://github.com/CaoMeiYouRen/momei/commit/09fb778))
* 更新应用头部和语言切换器，添加工具提示并优化角色显示 ([55e6806](https://github.com/CaoMeiYouRen/momei/commit/55e6806))
* 更新数据库配置，支持使用 better-sqlite3，添加数据库连接测试 ([6b69698](https://github.com/CaoMeiYouRen/momei/commit/6b69698))
* 更新数据模型，允许 summary、coverImage、categoryId 和 translationId 字段为 null ([ecc9201](https://github.com/CaoMeiYouRen/momei/commit/ecc9201))
* 更新文章管理接口，支持作用域和状态筛选，添加状态更新功能 ([c76a198](https://github.com/CaoMeiYouRen/momei/commit/c76a198))
* 更新文章编辑器文档，调整编辑器路径描述 ([d49aba2](https://github.com/CaoMeiYouRen/momei/commit/d49aba2))
* 更新权限控制，添加文章审核流程，修改文章状态管理逻辑 ([49f1449](https://github.com/CaoMeiYouRen/momei/commit/49f1449))
* 更新用户中心界面，添加头像上传功能及相关提示信息 ([044bb7a](https://github.com/CaoMeiYouRen/momei/commit/044bb7a))
* 更新用户角色与权限逻辑，添加角色枚举；完善认证中间件，增强未授权请求处理 ([38997ba](https://github.com/CaoMeiYouRen/momei/commit/38997ba))
* 更新用户角色字段，增加角色长度限制 ([ba129ff](https://github.com/CaoMeiYouRen/momei/commit/ba129ff))
* 更新认证中间件，启用 cookie 缓存功能；修改 auth 流程测试，增加 token 验证 ([a6d1bf5](https://github.com/CaoMeiYouRen/momei/commit/a6d1bf5))
* 更新首页和关于页面，添加最新文章和关于内容的预览，优化国际化文本 ([f1acc83](https://github.com/CaoMeiYouRen/momei/commit/f1acc83))
* 添加 AdminPageHeader 和 ConfirmDeleteDialog 组件，重构后台页面布局 ([c8d9989](https://github.com/CaoMeiYouRen/momei/commit/c8d9989))
* 添加 API 密钥管理功能，包括创建、删除和验证 API 密钥 ([e68eb17](https://github.com/CaoMeiYouRen/momei/commit/e68eb17))
* 添加 AppFooter 组件并在关于页面中引用，优化页面结构 ([c853d14](https://github.com/CaoMeiYouRen/momei/commit/c853d14))
* 添加 js-yaml 依赖，优化 Markdown 文件前置数据解析逻辑 ([16090c7](https://github.com/CaoMeiYouRen/momei/commit/16090c7))
* 添加 mavon-editor 组件，优化文章编辑体验 ([5940be5](https://github.com/CaoMeiYouRen/momei/commit/5940be5))
* 添加 normalize.css 和 primeicons 依赖，优化样式支持 ([e79abc4](https://github.com/CaoMeiYouRen/momei/commit/e79abc4))
* 添加 S3 和 Vercel Blob 存储支持，重构文件上传逻辑 ([824df43](https://github.com/CaoMeiYouRen/momei/commit/824df43))
* 添加 Slug 支持，更新 API 以支持通过 Slug 获取文章，增加对 Snowflake ID 格式的校验 ([7e4e273](https://github.com/CaoMeiYouRen/momei/commit/7e4e273))
* 添加个人设置页面，支持用户资料和安全设置管理 ([0d60062](https://github.com/CaoMeiYouRen/momei/commit/0d60062))
* 添加全局认证中间件，优化用户登录状态检查逻辑；更新设置页面，过滤无效的关联账户；增强邮件发送功能，添加配置检查和错误处理 ([273c0f5](https://github.com/CaoMeiYouRen/momei/commit/273c0f5))
* 添加具有隐私保护功能的全面日志记录工具 ([98fc65d](https://github.com/CaoMeiYouRen/momei/commit/98fc65d))
* 添加分类和标签的 CRUD API，支持通过 ID 和 Slug 获取、更新和删除分类与标签 ([e3ec2a3](https://github.com/CaoMeiYouRen/momei/commit/e3ec2a3))
* 添加分类和标签管理页面，支持 CRUD 操作和数据表格展示 ([71a2906](https://github.com/CaoMeiYouRen/momei/commit/71a2906))
* 添加加载分类和标签的逻辑，优化数据获取方式 ([df905bd](https://github.com/CaoMeiYouRen/momei/commit/df905bd))
* 添加图片上传功能，更新国际化文本，优化关于页面结构 ([568b26b](https://github.com/CaoMeiYouRen/momei/commit/568b26b))
* 添加多语言支持到页脚，更新英文和中文翻译文本 ([a938467](https://github.com/CaoMeiYouRen/momei/commit/a938467))
* 添加头像上传功能，支持用户更新个人头像 ([98bcd4f](https://github.com/CaoMeiYouRen/momei/commit/98bcd4f))
* 添加应用头部组件和语言切换功能，更新国际化支持 ([6eb4188](https://github.com/CaoMeiYouRen/momei/commit/6eb4188))
* 添加找回密码和重置密码功能，更新相关页面和提示信息；优化设置页面的密码提示 ([56d7b70](https://github.com/CaoMeiYouRen/momei/commit/56d7b70))
* 添加拖放上传功能，支持 Markdown 文件和图片的导入 ([77d676c](https://github.com/CaoMeiYouRen/momei/commit/77d676c))
* 添加数据库初始化脚本，支持 SQLite、MySQL 和 PostgreSQL ([87dac42](https://github.com/CaoMeiYouRen/momei/commit/87dac42))
* 添加数据库实体和装饰器，支持多种数据库类型 ([ad289bf](https://github.com/CaoMeiYouRen/momei/commit/ad289bf))
* 添加文章、分类和标签实体，更新用户实体以支持文章关系 ([d2d41da](https://github.com/CaoMeiYouRen/momei/commit/d2d41da))
* 添加文章卡片、内容和目录组件，支持文章展示与导航 ([384a4d5](https://github.com/CaoMeiYouRen/momei/commit/384a4d5))
* 添加文章卡片的横向布局支持，优化展示效果 ([e8f2fb7](https://github.com/CaoMeiYouRen/momei/commit/e8f2fb7))
* 添加文章管理页面和文章编辑页面，支持文章的创建、编辑和删除功能；优化样式和响应式布局 ([0ce0bf3](https://github.com/CaoMeiYouRen/momei/commit/0ce0bf3))
* 添加文章阅读量统计接口，支持防刷逻辑 ([0b27f29](https://github.com/CaoMeiYouRen/momei/commit/0b27f29))
* 添加注册页面及相关国际化支持，完善用户注册功能 ([dd392de](https://github.com/CaoMeiYouRen/momei/commit/dd392de))
* 添加用户管理页面，支持用户搜索、过滤和角色管理功能 ([b7654b9](https://github.com/CaoMeiYouRen/momei/commit/b7654b9))
* 添加用户认证和邮箱验证功能，支持临时邮箱、用户名和社交登录 ([a10120a](https://github.com/CaoMeiYouRen/momei/commit/a10120a))
* 添加电子邮件模板引擎和各种电子邮件类型的模板 ([9479635](https://github.com/CaoMeiYouRen/momei/commit/9479635))
* 添加登录页面和国际化支持，集成 GitHub 登录功能 ([715370a](https://github.com/CaoMeiYouRen/momei/commit/715370a))
* 添加表单验证逻辑，优化分类和标签的创建与更新流程，新增相关的 Zod 验证模式 ([40fb52b](https://github.com/CaoMeiYouRen/momei/commit/40fb52b))
* 添加认证客户端和相关插件，支持多种身份验证方式 ([2e1fd29](https://github.com/CaoMeiYouRen/momei/commit/2e1fd29))
* 添加请求频率限制和日志记录中间件 ([e2b523a](https://github.com/CaoMeiYouRen/momei/commit/e2b523a))
* 重构首页布局，添加导航栏和功能介绍，提升用户体验 ([196f0ed](https://github.com/CaoMeiYouRen/momei/commit/196f0ed))
* 集成 Google Analytics，添加相关配置和插件支持 ([82ae292](https://github.com/CaoMeiYouRen/momei/commit/82ae292))
* 集成 Microsoft Clarity，添加相关配置和插件支持 ([8fc756c](https://github.com/CaoMeiYouRen/momei/commit/8fc756c))
* 集成 Sentry，添加相关配置和环境变量支持 ([b02c28a](https://github.com/CaoMeiYouRen/momei/commit/b02c28a))
* 集成百度统计，添加相关配置和插件支持 ([bf44b12](https://github.com/CaoMeiYouRen/momei/commit/bf44b12))


### 🐛 Bug 修复

* **api:** 将 HTTP 方法类型强制转换为 any，以解决类型不匹配问题 ([cab1e59](https://github.com/CaoMeiYouRen/momei/commit/cab1e59))
* **index:** 修改关于链接的文本，确保更准确的描述 ([e4e8060](https://github.com/CaoMeiYouRen/momei/commit/e4e8060))
* **middleware:** 允许所有帖子路径在认证中间件中访问 ([9b1c0e3](https://github.com/CaoMeiYouRen/momei/commit/9b1c0e3))
* **styles:** 优化媒体查询语法，修复样式兼容性问题 ([85714c0](https://github.com/CaoMeiYouRen/momei/commit/85714c0))
* **upload:** 修正上传文件的命名格式，确保文件路径正确 ([5f0e4df](https://github.com/CaoMeiYouRen/momei/commit/5f0e4df))
* **validate:** 修正 Snowflake ID 正则表达式，确保只匹配小写字母 ([9aa304d](https://github.com/CaoMeiYouRen/momei/commit/9aa304d))
* 优化 verifyApiKey 函数的存储哈希验证逻辑 ([c667a81](https://github.com/CaoMeiYouRen/momei/commit/c667a81))
* 优化会话管理逻辑，调整 cookie 缓存策略，增强用户认证体验 ([2f107e6](https://github.com/CaoMeiYouRen/momei/commit/2f107e6))
* 优化暗色模式实现，使用 VueUse 库简化代码；更新依赖项以支持新功能 ([d4a5477](https://github.com/CaoMeiYouRen/momei/commit/d4a5477))
* 优化根路径访问处理，确保根路径直接返回成功 ([11a9020](https://github.com/CaoMeiYouRen/momei/commit/11a9020))
* 优化设置页面样式，调整背景色和边框以提升视觉一致性；修复输入框和密码框的暗黑模式样式 ([0c7195d](https://github.com/CaoMeiYouRen/momei/commit/0c7195d))
* 使用 sanitize-html 库优化生成纯文本版本的 HTML 内容处理 ([b79b2d6](https://github.com/CaoMeiYouRen/momei/commit/b79b2d6))
* 使用 scrypt 算法替代 SHA-256 进行 API 密钥哈希处理，增强安全性 ([1f10143](https://github.com/CaoMeiYouRen/momei/commit/1f10143))
* 修复 .dockerignore 文件中的 assets 条目，确保正确忽略相关文件 ([3be3c3a](https://github.com/CaoMeiYouRen/momei/commit/3be3c3a))
* 修复 CustomColumn 返回的装饰器类型，确保正确处理 unique 选项 ([03c9790](https://github.com/CaoMeiYouRen/momei/commit/03c9790))
* 修复 PrimeVue 菜单的暗色模式样式，优化背景色和边框以提升视觉一致性 ([0bfee7e](https://github.com/CaoMeiYouRen/momei/commit/0bfee7e))
* 修复关于页面的样式问题，优化用户体验 ([0de92da](https://github.com/CaoMeiYouRen/momei/commit/0de92da))
* 修复文章卡片组件样式，优化视觉一致性和用户交互体验 ([31c4789](https://github.com/CaoMeiYouRen/momei/commit/31c4789))
* 修复页脚组件样式，优化布局和可读性 ([36c3dc3](https://github.com/CaoMeiYouRen/momei/commit/36c3dc3))
* 修改权限控制逻辑，简化文章发布状态管理 ([9bd4e65](https://github.com/CaoMeiYouRen/momei/commit/9bd4e65))
* 修正请求限制窗口时间单位为秒 ([838016d](https://github.com/CaoMeiYouRen/momei/commit/838016d))
* 将 [@import](https://github.com/import) 替换为 [@use](https://github.com/use)，优化样式文件的模块化 ([940acf8](https://github.com/CaoMeiYouRen/momei/commit/940acf8))
* 暂停文章浏览量递增逻辑，添加 PV 计算逻辑的 TODO 注释 ([6d73180](https://github.com/CaoMeiYouRen/momei/commit/6d73180))
* 更新 API 调用方式，使用 $fetch 替代 useFetch，优化数据获取逻辑 ([24905f7](https://github.com/CaoMeiYouRen/momei/commit/24905f7))
* 更新国际化文本，统一字段命名风格，优化文章管理页面的显示 ([0e20d98](https://github.com/CaoMeiYouRen/momei/commit/0e20d98))
* 更新数据库初始化说明，确保用户手动执行 SQL 脚本以维护数据一致性 ([d2260ba](https://github.com/CaoMeiYouRen/momei/commit/d2260ba))
* 更新文章卡片和文章详情页样式，统一背景色和边框，优化视觉一致性 ([b2fec8d](https://github.com/CaoMeiYouRen/momei/commit/b2fec8d))
* 更新文章详情页日期格式化，优化显示效果；添加 PrimeVue Select 组件的暗黑模式样式 ([792ae44](https://github.com/CaoMeiYouRen/momei/commit/792ae44))
* 更新登录页面悬停效果颜色，使用主色调替代点缀色 ([feae32c](https://github.com/CaoMeiYouRen/momei/commit/feae32c))
* 更新认证客户端配置，使用环境变量设置基础 URL ([fe898e8](https://github.com/CaoMeiYouRen/momei/commit/fe898e8))
* 更新请求限制，允许同一 IP 10 分钟内最多 3 次请求 ([aff955b](https://github.com/CaoMeiYouRen/momei/commit/aff955b))
* 更新页脚和关于页面的 logo 显示方式，使用图片替代文本 ([496d9e7](https://github.com/CaoMeiYouRen/momei/commit/496d9e7))
* 替换 Font Awesome 图标为 PrimeIcons，优化图标显示 ([8aac0a7](https://github.com/CaoMeiYouRen/momei/commit/8aac0a7))
* 添加 debug-polyfill 并在 nuxt 配置中设置别名；更新 package.json 以包含 debug 依赖 ([45bda15](https://github.com/CaoMeiYouRen/momei/commit/45bda15))
* 添加 GitHub 账号绑定和解绑功能，优化用户体验；更新相关提示信息 ([a631943](https://github.com/CaoMeiYouRen/momei/commit/a631943))
* 添加关于页面内容，支持多语言展示，包括平台介绍、核心功能和联系方式 ([4674c97](https://github.com/CaoMeiYouRen/momei/commit/4674c97))
* 添加多语言支持，更新首页链接文本，优化样式文件 ([34c9beb](https://github.com/CaoMeiYouRen/momei/commit/34c9beb))
* 添加文件上传限制和配置，支持最大文件大小及每日上传次数限制 ([c74baf5](https://github.com/CaoMeiYouRen/momei/commit/c74baf5))
* 添加文件上传验证，确保上传文件存在 ([a991e82](https://github.com/CaoMeiYouRen/momei/commit/a991e82))
* 添加文件名前缀支持，优化文件上传逻辑以避免文件名冲突 ([61eb254](https://github.com/CaoMeiYouRen/momei/commit/61eb254))
* 添加文章主内容区域的背景色、内边距和边框样式，优化视觉效果 ([3e9043c](https://github.com/CaoMeiYouRen/momei/commit/3e9043c))
* 添加文章详情页侧边栏，集成目录组件以提升导航体验；优化布局和样式 ([d7a1cbd](https://github.com/CaoMeiYouRen/momei/commit/d7a1cbd))
* 添加注释以说明手动转发 cookie 的原因，确保会话信息正确获取 ([3a2b18a](https://github.com/CaoMeiYouRen/momei/commit/3a2b18a))
* 添加表单验证逻辑，使用 zod 进行用户登录、注册和设置页面的输入验证 ([1bbeeac](https://github.com/CaoMeiYouRen/momei/commit/1bbeeac))
* 添加过滤器清理逻辑，优化 API 请求参数；更新状态筛选和排序功能 ([db9a115](https://github.com/CaoMeiYouRen/momei/commit/db9a115))
* 移除 ArticleCard 组件中不必要的空样式规则，优化代码结构；添加 ArticleContent 组件的 eslint 禁用注释 ([c4eab41](https://github.com/CaoMeiYouRen/momei/commit/c4eab41))
* 移除 debug-polyfill 文件并更新 nuxt 配置以调整兼容性日期和转译设置 ([5eefef1](https://github.com/CaoMeiYouRen/momei/commit/5eefef1))
* 移除生成文本版本时的 script 标签，优化 HTML 内容处理 ([9820432](https://github.com/CaoMeiYouRen/momei/commit/9820432))
* 统一样式，优化组件背景色、边框和文本颜色以提升视觉一致性；更新多个页面的样式变量 ([83f19f6](https://github.com/CaoMeiYouRen/momei/commit/83f19f6))
* 调整用户管理操作列的对齐方式，改为左对齐 ([9629d90](https://github.com/CaoMeiYouRen/momei/commit/9629d90))
* 重构文章页面样式，优化加载状态和错误处理展示 ([4b5a12d](https://github.com/CaoMeiYouRen/momei/commit/4b5a12d))


### 📦 代码重构

* 优化 ApiKey 实体的用户关联，移除多余的 JoinColumn 装饰器 ([0a5fa2c](https://github.com/CaoMeiYouRen/momei/commit/0a5fa2c))
* 优化日期格式化逻辑，使用规范化的 locale 处理 ([75c6f25](https://github.com/CaoMeiYouRen/momei/commit/75c6f25))
* 优化组件样式，增强可读性和一致性 ([c8663a0](https://github.com/CaoMeiYouRen/momei/commit/c8663a0))
* 更新 API 返回结构，使用 items 替代 list；优化分页逻辑 ([cdd4e3d](https://github.com/CaoMeiYouRen/momei/commit/cdd4e3d))
