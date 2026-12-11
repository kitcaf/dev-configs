import js from '@eslint/js';
import globals from 'globals';
import type { FlatConfigItem } from '../types.js';

export const javascriptFiles = ['**/*.{js,mjs,cjs,jsx}'];

export function javascript(files: string[]): FlatConfigItem {
  return {
    name: 'kitcaf/javascript/base',
    files,
    languageOptions: {
      ecmaVersion: 'latest',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2025,
      },
    },
    linterOptions: { reportUnusedDisableDirectives: 'warn' },
    rules: {
      ...js.configs.recommended.rules,
      'no-var': 'error',
      'prefer-const': 'error',
      'eqeqeq': ['error', 'always', { null: 'ignore' }],
      'no-unused-vars': ['warn', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      }],
    },
  };
}
