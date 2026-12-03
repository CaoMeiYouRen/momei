# 2026-11-26 workflow pre-check 回归窗口

> 返回：[当前回归窗口](../current.md) · [归档索引](./index.md)

<!-- regression-window:start:workflow-precheck:test:2026-11-26 -->
## 2026-11-26 workflow pre-check（test，自动回填）

- 执行入口: `pnpm run ci:precheck -- --profile=test`
- 证据 artifact: `../../../../artifacts/review-gate/2026-11-26-ci-precheck-test.md` / `../../../../artifacts/review-gate/2026-11-26-ci-precheck-test.json`
- 结果摘要: `Pass`；blocker=0，warning=0。
- 已执行验证: test critical files=PASS，test environment=PASS，security:validate-overrides=PASS，security:audit-deps=PASS，AI governance check=PASS
- Review Gate: `Pass` / `none`；主要问题=无。
- 未覆盖边界: 真实发布凭据链路仍以 GitHub Actions runtime 为准。

<!-- regression-window:end:workflow-precheck:test:2026-11-26 -->
