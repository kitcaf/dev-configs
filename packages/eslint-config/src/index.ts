import { composer } from 'eslint-flat-config-utils';
import type { FlatConfigComposer, ResolvableFlatConfig } from 'eslint-flat-config-utils';
import { ignores } from './configs/ignores.js';
import { javascript, javascriptFiles } from './configs/javascript.js';
import { react } from './configs/react.js';
import { stylistic } from './configs/stylistic.js';
import { typescript, typescriptFiles } from './configs/typescript.js';
import { vue } from './configs/vue.js';
import type { ConfigOptions } from './types.js';

export type { ConfigOptions, FlatConfigItem, StylisticOptions } from './types.js';

export function defineConfig(
  options: ConfigOptions = {},
  ...userConfigs: ResolvableFlatConfig[]
): FlatConfigComposer {
  const {
    typescript: enableTypeScript = true,
    stylistic: stylisticOptions = true,
    react: enableReact = false,
    vue: enableVue = false,
    ignores: extraIgnores = [],
  } = options;
  const files = enableTypeScript ? [...javascriptFiles, ...typescriptFiles] : javascriptFiles;

  return composer(
    ignores(extraIgnores),
    javascript(files),
    enableTypeScript && typescript(),
    stylisticOptions && stylistic(files, stylisticOptions === true ? {} : stylisticOptions),
    enableReact && react(files),
    enableVue && vue(enableTypeScript),
    ...userConfigs,
  );
}

export default defineConfig;
