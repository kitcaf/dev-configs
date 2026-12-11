# @kitcaf/eslint-config

用于 JavaScript 和 TypeScript 的 ESLint 10 Flat Config，包含代码检查和可自动修复的格式规则。

```bash
pnpm add -D eslint@^10 @kitcaf/eslint-config@^0.1.0
```

在项目根目录创建 `eslint.config.mjs`。

```js
import { defineConfig } from '@kitcaf/eslint-config';

export default defineConfig();
```

默认启用 JavaScript 和 TypeScript 推荐规则，报告无效的 `eslint-disable` 注释，并应用两空格缩进、单引号和分号。字符串可以用另一种引号来避免转义。花括号内的列表从四项开始换行，数组和函数参数没有按项数强制换行的限制。导入块结束后留一个空行，多行代码块后紧跟导出时也留一个空行。

`typescript: false` 可关闭 TypeScript 层，`stylistic: false` 可关闭格式规则，`ignores` 可追加全局忽略路径。

传入的配置按顺序追加，可以按文件覆盖前面的规则。

```js
import { defineConfig } from '@kitcaf/eslint-config';

export default defineConfig(
  { stylistic: { semi: false } },
  { files: ['scripts/**/*.ts'], rules: { 'no-console': 'warn' } },
);
```

也可以用配置名移除整层或覆盖其中的规则。运行 `pnpm exec eslint --inspect-config` 可以查看配置名和生效范围。

```js
import { defineConfig } from '@kitcaf/eslint-config';

export default defineConfig()
  .remove('kitcaf/stylistic/newlines')
  .override('kitcaf/typescript/rules', {
    rules: { '@typescript-eslint/no-explicit-any': 'off' },
  });
```

TypeScript 推荐规则可以直接检查 TS 和 TSX 文件，无需配置类型感知检查。包使用与 ESLint 10 相同的 Node.js 版本范围 `^20.19.0 || ^22.13.0 || >=24`。

## React 和 Vue

两项默认关闭。需要哪项，就在使用配置的项目中安装对应的插件。

| 选项 | 安装命令 | 启用的规则 |
| --- | --- | --- |
| `react: true` | `pnpm add -D @eslint-react/eslint-plugin@^5.30.8 eslint-plugin-react-hooks@^7.1.1` | React 与 Hooks 推荐规则，覆盖配置中已启用的 JS、JSX、TS 和 TSX 文件。 |
| `vue: true` | `pnpm add -D eslint-plugin-vue@^10.13.0 vue-eslint-parser@^10.5.1` | Vue 3 单文件组件推荐规则。TypeScript 选项开启时也支持 `<script lang="ts">`。 |

```js
import { defineConfig } from '@kitcaf/eslint-config';

export default defineConfig({ react: true });
```
