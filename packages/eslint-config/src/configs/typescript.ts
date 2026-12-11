import tseslint from 'typescript-eslint';
import type { FlatConfigItem } from '../types.js';

export const typescriptFiles = ['**/*.{ts,mts,cts,tsx}'];

export function typescript(): FlatConfigItem[] {
  return [
    ...tseslint.configs.recommended.map((config, index) => ({
      ...config,
      name: `kitcaf/typescript/${config.name?.replace(/^typescript-eslint\//, '') ?? `recommended-${index}`}`,
      files: typescriptFiles,
    })),
    {
      name: 'kitcaf/typescript/rules',
      files: typescriptFiles,
      rules: {
        '@typescript-eslint/no-unused-vars': ['warn', {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        }],
        '@typescript-eslint/consistent-type-imports': ['error', {
          prefer: 'type-imports',
          fixStyle: 'separate-type-imports',
        }],
        '@typescript-eslint/no-explicit-any': 'warn',
      },
    },
  ];
}
