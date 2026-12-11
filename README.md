# dev-configs

使用 TypeScript 和 pnpm workspace 管理供其他项目复用的 npm 配置包。

## 第一个配置包

`@kitcaf/eslint-config` 提供可组合的 ESLint 10 Flat Config。安装方法、默认规则和两种定制方式见[包文档](packages/eslint-config/README.md)。其组合方式参考 [@antfu/eslint-config](https://github.com/antfu/eslint-config)。

## 仓库结构

- `pnpm-workspace.yaml` 将 `packages/` 下的目录纳入 workspace。
- `tsconfig.base.json` 提供仓库内各 TypeScript 包可以继承的基础配置。
- 后续按需在 `packages/` 下增加独立的 TSConfig、Commitlint 等配置包。

## 本地开发

构建工具需要 Node.js 22.18+、24.11+ 或 26+。仓库根目录的 `eslint.config.ts` 通过 workspace 依赖加载本地构建产物。

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
```

`pnpm lint` 会先构建配置包，再检查仓库源码。
