import stylisticPlugin from '@stylistic/eslint-plugin';
import type { FlatConfigItem, StylisticOptions } from '../types.js';

export function stylistic(files: string[], options: StylisticOptions): FlatConfigItem[] {
  const { indent = 2, quotes = 'single', semi = true } = options;
  const base = stylisticPlugin.configs.customize({
    indent,
    quotes,
    semi,
    commaDangle: 'always-multiline',
    braceStyle: '1tbs',
    arrowParens: true,
    quoteProps: 'consistent-as-needed',
  });

  return [
    {
      ...base,
      name: 'kitcaf/stylistic/base',
      files,
      rules: {
        ...base.rules,
        '@stylistic/quotes': ['error', quotes, { avoidEscape: true, allowTemplateLiterals: 'always' }],
      },
    },
    {
      name: 'kitcaf/stylistic/newlines',
      files,
      rules: {
        '@stylistic/list-style': ['error', {
          empty: 'never',
          overrides: {
            '{}': { singleLine: { spacing: 'always', maxItems: 3 } },
            'IfStatement': 'off',
          },
        }],
        '@stylistic/newline-per-chained-call': ['error', { ignoreChainWithDepth: 3 }],
        '@stylistic/operator-linebreak': ['error', 'before', { overrides: { '=': 'after' } }],
        '@stylistic/padding-line-between-statements': [
          'error',
          { blankLine: 'always', prev: 'import', next: '*' },
          { blankLine: 'any', prev: 'import', next: 'import' },
          { blankLine: 'always', prev: 'multiline-block-like', next: 'export' },
        ],
      },
    },
  ];
}
