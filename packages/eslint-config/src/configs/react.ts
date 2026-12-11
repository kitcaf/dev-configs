import type { FlatConfigItem } from '../types.js';
import { loadPluginConfigs } from './load-plugin-configs.js';

export async function react(files: string[]): Promise<FlatConfigItem[]> {
  const [reactConfigs, hooksConfigs] = await Promise.all([
    loadPluginConfigs<{ 'recommended-typescript': FlatConfigItem }>('@eslint-react/eslint-plugin'),
    loadPluginConfigs<{ flat: { recommended: FlatConfigItem } }>('eslint-plugin-react-hooks'),
  ]);

  return [
    {
      ...reactConfigs['recommended-typescript'],
      name: 'kitcaf/react/base',
      files,
    },
    {
      ...hooksConfigs.flat.recommended,
      name: 'kitcaf/react/hooks',
      files,
    },
  ];
}
