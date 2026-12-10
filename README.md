# dev-configs

以公开发布为目标的工程配置仓库。使用 TypeScript 和 pnpm workspace 管理供其他项目复用的 npm 配置包。

## 第一个配置包

`packages/eslint-config/` 是首个 workspace 包，npm 名称暂定为 `@kitcaf/eslint-config`。当前已建好包目录和元数据。第一阶段将实现一套可组合、可覆盖的 ESLint Flat Config，覆盖 JavaScript 和 TypeScript，使用方式参考 [@antfu/eslint-config](https://github.com/antfu/eslint-config)。

## 仓库结构

- `pnpm-workspace.yaml` 将 `packages/` 下的目录纳入 workspace。
- `tsconfig.base.json` 提供仓库内各 TypeScript 包可以继承的基础配置。
- 后续按需在 `packages/` 下增加独立的 TSConfig、Commitlint 等配置包。

运行 `pnpm install --frozen-lockfile` 安装 workspace 依赖。
