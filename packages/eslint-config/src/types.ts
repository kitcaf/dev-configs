import type { Linter } from 'eslint';

export interface StylisticOptions {
  indent?: number | 'tab';
  quotes?: 'single' | 'double';
  semi?: boolean;
}

export interface ConfigOptions {
  /** Enable TypeScript parsing and rules. Defaults to true. */
  typescript?: boolean;
  /** Enable or customize formatting. Defaults to true. */
  stylistic?: boolean | StylisticOptions;
  /** Enable React and Hooks rules. Defaults to false. */
  react?: boolean;
  /** Enable Vue 3 single-file component rules. Defaults to false. */
  vue?: boolean;
  /** Additional global ignore patterns, relative to the consumer's config. */
  ignores?: string[];
}

export type FlatConfigItem = Linter.Config;
