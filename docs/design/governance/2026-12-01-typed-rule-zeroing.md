# typed 生产面规则清零进度（2026-12-01）

> 本文承接 [TypeScript ESLint 规则基线报告](./eslint-typescript-baseline.md)（2026-07-21 生成快照），记录基线之后按批次清零的进度与机检入口。
> 基线报告由脚本生成，重跑会覆盖正文，因此进度与结论单列在本文件。

## 口径

- 断言面固定为 `server` / `composables` / `utils` / `middleware` / `plugins`，排除测试文件。
- 规则在主配置大多保持 `[0]`（`no-unsafe-call` 等已清零规则已在生产 TS override 升 `error`），`pnpm lint` 不保证暴露测试 / 脚本面新命中；「0 命中」由独立脚本用 ESLint Node API 临时提级规则求值，任一命中即 exit 1。
- 未覆盖面：`.vue` 不适用 typed 规则（vue-eslint-parser 无 project）；`packages/*` 为非 type-aware 配置；`lib/` 与 `types/` 不在 typed 五目录断言目标内（二者仅在 `restrict-template-expressions` 与 `explicit-module-boundary-types` 的断言面中，后者已含 `lib/`）。

## 进度

| 规则 | typed 五目录 | 清零批次 | 机检入口 | weekly 必过步 |
| :--- | :--- | :--- | :--- | :--- |
| `no-unsafe-member-access` | 0 命中 | 第八十八阶段 88.2.1（五切片，234 → 0） | `pnpm governance:check:unsafe-member-access` | 是 |
| `no-unsafe-assignment` | 0 命中 | 第八十九阶段 89.1.2（74 → 0） | `pnpm governance:check:unsafe-assignment` | 是 |
| `no-unsafe-return` | 0 命中 | 第九十四阶段 94.2.1（6 → 0） | `pnpm governance:check:unsafe-return` | 是 |
| `no-unsafe-call` | 0 命中（2026-12-15 复算） | 第九十八阶段 98.1.1（复算 0 → 生产 TS 升 `error` + 断言脚本） | `pnpm governance:check:unsafe-call` | 是 |
| `no-misused-spread` | 0 命中 / 0 豁免（2026-12-15 复算） | 第九十八阶段 98.1.2（TS 全适用面升 `error`；移除 `use-auth-session.ts` 唯一 disable） | `pnpm governance:check:strict-rule-faces` | 是 |
| `no-unnecessary-type-arguments` | 0 命中（2026-12-15 复算，含 `use-app-fetch.ts` 1 处修正） | 第九十八阶段 98.1.2（TS 全适用面升 `error`） | `pnpm governance:check:strict-rule-faces` | 是 |
| `no-unnecessary-condition` | 0 命中 | 第九十阶段 90.4（328 → 0，19 批） | `pnpm governance:check:unnecessary-condition` | 是 |
| `restrict-template-expressions` | 0 命中 | 第九十一阶段 91.2（显式关闭 `allowAny` / `allowNullish` 后 63 处修复） | `pnpm governance:check:restrict-template-expressions` | 是 |
| `explicit-module-boundary-types` | 断言面 13 目录 0 命中 | 92.2.1（`server/services` + `composables` 约 223 → 0）、93.2（`server/utils` + `utils/shared`）、94.3（服务端五目录 20 → 0、`utils/web` 21 + `lib` 5 → 0）、95.1.1（`i18n/config` 2 + `plugins` 1 → 0，断言面扩到 13 目录） | `pnpm governance:check:explicit-module-boundary-types` | 是 |

> `explicit-module-boundary-types` 的断言面已于 95.1.1 扩到 **13** 个目录（94.3 的 11 个 + `i18n/config`、`plugins`）；`.vue`、`packages/*` 与 `types/` 仍为未覆盖边界。
>
> 第九十九阶段 99.3（2026-12-26）：`unbound-method` 的 `tests/**` 面 50 命中 / 16 文件清零至 0 命中 / 0 豁免，并由 `pnpm governance:check:strict-rule-faces` 新增 `tests/**` 专属断言；生产 TS 维持 `[1]`、同位 `.test.ts` 320 命中 / 59 文件继续登记为未覆盖边界（详见 [ESLint / 类型债与规则收紧治理](./eslint-type-debt-tightening.md) §7.8）。

## 清零口径（`no-unsafe-assignment`）

- API 层：`readBody` 的泛型只影响 `InferEventInput` 默认值，实际仍解析为 `any`；统一改为 `const body: unknown = await readBody(event)`，消费面继续由 Zod 校验。
- 日志层：`createSafeLogData` 返回值按入参键收窄为标量联合；敏感字段只接受标量，结构化值直接 `[REDACTED]`，非敏感字段的非标量降级为 JSON 字符串。
- 外部数据入口：`JSON.parse` / `response.json()` / `Object.entries` 的值先落到 `unknown`，再经类型守卫或已知形状锚定。
- 数据库：`better-sqlite3` / `pg` 无类型声明（error-typed），先收窄为 `unknown` 再交给 TypeORM 的 `driver?: any` 槽位；仓储查询结果经 `asRecordOrNull` 收窄为对象映射。

## 清零口径（`no-unsafe-return`）

- 实际 6 命中 / 6 文件（inventory 2026-12-03 快照记 4 / 4；差额为快照后新增 2，2026-12-08 复算），全部属「返回表达式类型缺失」而非直接返回 `any`：`TranscribeResponse` / `ActivityPubCollection` / `ActivityPubObject` 等类型未在模块内显式导入，typed 规则所在的 ESLint 程序把它们解析成 `any` / `error`，而 Nuxt 侧类型检查因自动导入仍能通过。
- `JSON.parse` 结果统一先落 `as unknown`，再按「普通对象」收窄；好友链缓存数组用 `isFeedItem` 形状守卫过滤后再消费。
- `Array.isArray` 会把 `readonly T[]` 窄化成 `any[]`，改用显式判型 `isLinkArray<T>` 保留运行时保护。
- 未使用 `any` / `ts-ignore` / `eslint-disable`。

## 断言面外余量（2026-12-09 95.1.2 复算）

| 规则 | 断言面内（五目录） | 断言面外 `lib/` + `types/` |
| :--- | :--- | :--- |
| `no-unsafe-return` | 0 | 0 |
| `no-unsafe-assignment` | 0 | 2 / 1 文件（`lib/auth-client.ts` 的 better-auth `$store` 内部；测试文件另 3 处不计入口径） |
| `no-unsafe-member-access` | 0 | 1 / 1 文件（同上） |

- 95.1.2 处置：`lib/auth-client.ts` 的 `window.__NUXT__.publicRuntimeConfig.authBaseUrl` 改为「客户端分支内」显式窗口类型切片后再消费（SSR 分支不触碰 `window`，避免构建期静态替换后解引用 undefined）；`lib/auth.ts` 的 `sendChangeEmailVerification` 回调参数补显式形状并把三处 `as string` 换成 `?? ''`。合计清零 **6** 处（3 assignment / 3 member-access），`lib` + `types` 由 assignment 8 / member 4（含测试 3 / 0）降至 assignment 5 / member 1。
- 残留 3 处（2 assignment / 1 member-access）位于 `lib/auth-client.ts` 对 better-auth `authClient.$store.atoms.session` 的访问：`$store` 本身有公开类型（`{ notify, listen, atoms: Record<string, WritableAtom<any>> }`），但 atom 的 **payload 泛型为 `any`** 且未参数化；要清零只能对未文档化的 payload 结构做二次断言，等于以类型声明掩盖真实形状。故按「先收窄再消费」口径登记为未覆盖边界，不纳入 weekly 必过步。
- 判据：允许对有文档形状的全局做类型切片（如 `window.__NUXT__`，字段由 Nuxt 约定、可直接核对）；禁止对 payload 未参数化的第三方内部状态做断言（如 better-auth store 的 atom payload），后者只能靠猜测形状，会让类型检查失去判别力。
- 测试文件命中由 `summarizeHits` 口径排除（测试面不计入债），与既有口径一致。

- 面外余量登记为未覆盖边界，不纳入 weekly 必过步；`.vue` 不适用 typed 规则。
- 同批复算发现断言面内回归：`no-unsafe-assignment` 在 typed 五目录新增 **19** 命中（`server/services/ai` 文本与翻译链路、文章版本、图像提示接口的返回类型引用了未显式导入的类型），已随 94.2.2 一并清零并纳入断言。该回归自 2026-12-04 起未被发现，原因是 weekly 回归此后未再运行。

## 清零口径（`restrict-template-expressions`）

- 规则选项先收敛为 `allowNumber: true` / `allowBoolean: true` / `allowRegExp: true`：这三类值的模板插值与 `String()` 输出一致，不构成对象语义掩盖；主配置仍保持 `[0]`。
- 显式关闭 `allowAny` / `allowNullish` / `allowNever` 后暴露 **63** 处 nullish / any 插值，全部以显式 `String()` 序列化修复，未使用 `any` / `ts-ignore`；`logger` 等处去除多余模板。
- 断言目标包含 `lib/` / `types/`，当前 0 命中；`.vue` 与 `packages/*` 仍为未覆盖边界。

## 清零口径（`explicit-module-boundary-types`）

- 92.2 清 `server/services` + `composables`（约 223 / 546）；93.2 清 `server/utils` + `utils/shared`；94.3 清服务端五目录（`server/api` 3 / `server/database` 7 / `server/middleware` 8 / `server/decorators` 2 / `server/plugins` 0）与 `utils/web` 21 + `lib` 5。
- 不为过规则放宽类型：`getDateType` 收窄为 `'datetime' | 'timestamp with time zone'`（写成 `string` 会让实体 `ColumnType` 不可赋值）；装饰器工厂抽出 `DecoratorApplication` 显式签名而非 `ReturnType<any>`；`runWechatSyncTask` 用具体结果类型而非 `any`。
- 大型返回对象用模块级命名类型：`type UseXReturn = ReturnType<typeof createUseX>` + 非导出工厂，导出函数写 `: UseXReturn`；泛型 composable 定义显式泛型接口（`UseAdminListReturn<T, F>` 等），避免 `ReturnType` 擦除类型参数。
- 未使用 `any` / `ts-ignore` / `eslint-disable`；断言脚本同时把「显式 disable 压制」计为失败。
- 未覆盖边界（2026-12-08 实测，生产口径排除 `tests/**` / `scripts/**` / `*.test` / `*.spec`）：断言面外仍有 **3 命中 / 2 文件**——`i18n/config/locale-runtime-loader.ts` 2、`plugins/auth-session.server.ts` 1；`.vue`、`packages/*`、`types/` 同样不在断言面。其中 `plugins/auth-session.server.ts` 属 roadmap 原 47 清单内的 `plugins` 1，`i18n/config` 的 2 处为清单外新增，均登记为未覆盖边界。

## 复核

```bash
pnpm governance:check:unsafe-member-access
pnpm governance:check:unsafe-assignment
pnpm governance:check:unsafe-return
pnpm governance:check:unsafe-call
pnpm governance:check:strict-rule-faces
pnpm governance:check:unnecessary-condition
pnpm governance:check:explicit-module-boundary-types
pnpm governance:check:restrict-template-expressions
pnpm exec vitest run tests/scripts/check-unsafe-assignment.test.ts tests/scripts/check-unsafe-member-access.test.ts tests/scripts/check-unsafe-return.test.ts tests/scripts/check-unsafe-call.test.ts tests/scripts/check-strict-rule-faces.test.ts tests/scripts/check-explicit-module-boundary-types.test.ts tests/scripts/check-restrict-template-expressions.test.ts
```
