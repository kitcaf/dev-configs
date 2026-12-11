import { globalIgnores } from 'eslint/config';
import type { FlatConfigItem } from '../types.js';

export function ignores(extraIgnores: string[]): FlatConfigItem {
  return globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/build/**',
    '**/coverage/**',
    '**/.cache/**',
    ...extraIgnores,
  ], 'kitcaf/ignores');
}
