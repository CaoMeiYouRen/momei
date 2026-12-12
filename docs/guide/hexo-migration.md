# 从 Hexo 迁移 (Hexo Migration)

墨梅在 `packages/cli` 提供迁移 CLI，支持 Hexo、Hugo、Jekyll 与 WordPress 的 Markdown 导入、Front-matter 映射、图片上传、旧链接治理与断点续传。CLI 的完整命令与选项见 [packages/cli/README.md](../../packages/cli/README.md)。

## 1. 准备

1. 在墨梅站点注册账号，进入“个人设置 → API Keys”创建一枚 API Key。
2. 确认站点 `NUXT_PUBLIC_SITE_URL` 已使用最终公开域名（旧链接治理会生成绝对链接）。
3. 在本地准备 Node.js 26.13.1+ 与 PNPM，并克隆完整墨梅仓库；CLI 依赖 workspace 内的 `@momei-blog/api-client`，不能只复制 `packages/cli` 独立安装。

## 2. 构建 CLI

```bash
cd packages/cli
pnpm install
pnpm build
pnpm link --global   # 可选，之后可直接使用 momei 命令
```

不执行全局链接时，用 `pnpm start` 代替 `momei`。

## 3. 先做 dry run

```bash
momei import ./hexo-blog/source/_posts --dry-run --verbose
```

dry run 只解析文件，不写入站点；如果同时提供 `--api-key`，会额外调用路径别名校验接口，提前暴露 Slug 冲突。

## 4. 正式导入

```bash
momei import ./hexo-blog/source/_posts \
  --api-url https://your-blog.com \
  --api-key your-api-key \
  --concurrency 3 \
  --report-file ./artifacts/hexo-import.json
```

最常用的选项是 `--format`、`--upload-images`、`--resume`、`--concurrency`；`--resume` 会跳过已成功且内容哈希未变的文章，只重试失败与待处理项。完整选项、默认值与 429 重试策略以 [CLI README](../../packages/cli/README.md) 为单点。

## 5. Front-matter 映射

- `title` / `date` / `tags` / `categories` 会映射到墨梅的文章字段。
- `date` 会同时写入创建时间与发布时间，并据此推导文章状态。
- `abbrlink`、`description`、`image`、`audio` 等常见别名会被识别；`description` 映射为摘要，`image` / `audio` 映射为封面与音频元数据。
- **Hexo 的 `published` 字段当前不会被读取**：状态由 `date` 推导，带日期但 `published: false` 的文章会被导入为已发布；草稿请先不要导入，或导入后手动改状态。Jekyll 解析器会识别 `published: false`。
- 迁移状态文件记录每篇源文件的路径、内容哈希、状态与 `postId`，用于断点续传。

## 6. 旧链接治理

迁移后旧站 URL 可能失效。`govern-links` 会扫描旧站链接并生成映射：

```bash
momei govern-links ./hexo-blog/source/_posts \
  --api-url https://your-blog.com \
  --api-key your-api-key \
  --domains old-blog.example.com \
  --legacy-origin https://old-blog.example.com \
  --report-file ./artifacts/link-governance.md
```

先以默认 `--mode dry-run` 预检，确认报告后再加 `--mode apply`。完整参数见 [CLI README](../../packages/cli/README.md) 与[迁移链接治理](../design/governance/migration-link-governance.md)。

## 7. 图片与资源

- 使用 `--upload-images` 时，CLI 会调用上传鉴权接口并把本地路径替换为公共 URL。
- Serverless 部署请先把 `STORAGE_TYPE` 切到 `s3` / `r2` 等对象存储，并配置 `ASSET_PUBLIC_BASE_URL`。
- 迁移完成后抽查文章详情页、RSS 与 Sitemap 中的图片地址。

## 8. 验证与回滚

1. 抽查 3-5 篇不同年份、不同分类的文章：标题、时间、分类、标签、封面、代码块与公式。
2. 检查 `govern-links` 生成的 redirect seeds / 报告，在部署层配置 301 后再验证跳转；检查 Sitemap 是否包含新 URL。
3. 导入失败时先看 `--report-file` 报告；内容未变的文章可用 `--resume` 重试。
4. 需要回滚时按状态文件中的 `postId` 删除本次导入的文章；源 Markdown 不受影响。

## 相关文档

- [packages/cli/README.md](../../packages/cli/README.md)
- [写文章与发布](./authoring.md)
- [部署指南](./deploy.md)
- [迁移链接治理](../design/governance/migration-link-governance.md)
