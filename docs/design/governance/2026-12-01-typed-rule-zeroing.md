# typed 生产面规则清零进度（2026-12-01）

> 本文承接 [TypeScript ESLint 规则基线报告](./eslint-typescript-baseline.md)（2026-07-21 生成快照），记录基线之后按批次清零的进度与机检入口。
> 基线报告由脚本生成，重跑会覆盖正文，因此进度与结论单列在本文件。

## 口径

- 断言面固定为 `server` / `composables` / `utils` / `middleware` / `plugins`，排除测试文件。
- 规则在主配置保持 `[0]`，`pnpm lint` 不会暴露新命中；「0 命中」由独立脚本用 ESLint Node API 临时提级规则求值，任一命中即 exit 1。
- 未覆盖面：`.vue` 不适用 typed 规则（vue-eslint-parser 无 project）；`packages/*` 为非 type-aware 配置；`lib/` 与 `types/` 不在断言目标目录。

## 进度

| 规则 | typed 五目录 | 清零批次 | 机检入口 | weekly 必过步 |
| :--- | :--- | :--- | :--- | :--- |
| `no-unsafe-member-access` | 0 命中 | 第八十八阶段 88.2.1（五切片，234 → 0） | `pnpm governance:check:unsafe-member-access` | 是 |
| `no-unsafe-assignment` | 0 命中 | 第八十九阶段 89.1.2（74 → 0） | `pnpm governance:check:unsafe-assignment` | 是 |
| `no-unnecessary-condition` | 0 命中 | 第九十阶段 90.4（328 → 0，19 批） | `pnpm governance:check:unnecessary-condition` | 是 |
| `restrict-template-expressions` | 0 命中 | 第九十一阶段 91.2（显式关闭 `allowAny` / `allowNullish` 后 63 处修复） | `pnpm governance:check:restrict-template-expressions` | 是 |

## 清零口径（`no-unsafe-assignment`）

- API 层：`readBody` 的泛型只影响 `InferEventInput` 默认值，实际仍解析为 `any`；统一改为 `const body: unknown = await readBody(event)`，消费面继续由 Zod 校验。
- 日志层：`createSafeLogData` 返回值按入参键收窄为标量联合；敏感字段只接受标量，结构化值直接 `[REDACTED]`，非敏感字段的非标量降级为 JSON 字符串。
- 外部数据入口：`JSON.parse` / `response.json()` / `Object.entries` 的值先落到 `unknown`，再经类型守卫或已知形状锚定。
- 数据库：`better-sqlite3` / `pg` 无类型声明（error-typed），先收窄为 `unknown` 再交给 TypeORM 的 `driver?: any` 槽位；仓储查询结果经 `asRecordOrNull` 收窄为对象映射。

## 清零口径（`restrict-template-expressions`）

- 规则选项先收敛为 `allowNumber: true` / `allowBoolean: true` / `allowRegExp: true`：这三类值的模板插值与 `String()` 输出一致，不构成对象语义掩盖；主配置仍保持 `[0]`。
- 显式关闭 `allowAny` / `allowNullish` / `allowNever` 后暴露 **63** 处 nullish / any 插值，全部以显式 `String()` 序列化修复，未使用 `any` / `ts-ignore`；`logger` 等处去除多余模板。
- 断言目标包含 `lib/` / `types/`，当前 0 命中；`.vue` 与 `packages/*` 仍为未覆盖边界。

## 复核

```bash
pnpm governance:check:unsafe-member-access
pnpm governance:check:unsafe-assignment
pnpm governance:check:unnecessary-condition
pnpm governance:check:restrict-template-expressions
pnpm exec vitest run tests/scripts/check-unsafe-assignment.test.ts tests/scripts/check-restrict-template-expressions.test.ts
```
