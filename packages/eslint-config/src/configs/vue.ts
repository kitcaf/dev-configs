import tseslint from 'typescript-eslint';
import type { FlatConfigItem } from '../types.js';
import { loadPluginConfigs } from './load-plugin-configs.js';

const files = ['**/*.vue'];

export async function vue(enableTypeScript: boolean): Promise<FlatConfigItem[]> {
  const vueConfigs = await loadPluginConfigs<{ 'flat/recommended': FlatConfigItem[] }>('eslint-plugin-vue');
  const configs = vueConfigs['flat/recommended'].map((config, index) => ({
    ...config,
    name: `kitcaf/${config.name ?? `vue/config-${index}`}`,
    files,
  }));

  if (enableTypeScript) {
    configs.push({
      name: 'kitcaf/vue/typescript',
      files,
      languageOptions: { parserOptions: { parser: { ts: tseslint.parser } } },
    });
  }

  return configs;
}
