import globals from 'globals'
import vuePlugin from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'
import tseslint from 'typescript-eslint'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import importPlugin from 'eslint-plugin-import'

const vueRecommendedConfig = vuePlugin.configs['flat/recommended']
const vueRecommendedItems = Array.isArray(vueRecommendedConfig)
  ? vueRecommendedConfig
  : [vueRecommendedConfig]

export default [
  {
    ignores: [
      'node_modules',
      'dist',
      'coverage',
      '.vscode',
      '*.log',

      // сборочные/кешовые папки (если появляются)
      '.cache',
      '.temp',
    ],
  },

  ...vueRecommendedItems,

  // Линтим приложение (src)
  {
    files: ['src/**/*.{js,ts,vue,d.ts}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2021,

        // Vue <script setup> macros
        defineProps: 'readonly',
        defineEmits: 'readonly',
        defineExpose: 'readonly',
        withDefaults: 'readonly',
      },

      // Для .vue нужен vue-eslint-parser, а TS/JS внутри — typescript-eslint parser
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        project: './tsconfig.json',
        tsconfigRootDir: process.cwd(),
        extraFileExtensions: ['.vue'],
      },
    },
    plugins: {
      vue: vuePlugin,
      '@typescript-eslint': tsPlugin,
      import: importPlugin,
    },
    settings: {
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,

      '@typescript-eslint/no-empty-object-type': 'off',
      'prefer-const': 'warn',

      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',

      'import/no-unresolved': 'error',
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          ts: 'never',
          vue: 'never',
        },
      ],

      'vue/multi-word-component-names': 'off',
    },
  },

  // Линтим конфиги/скрипты (node-окружение)
  // ВАЖНО: здесь не используем parserOptions.project, чтобы не требовать tsconfig.node.json
  {
    files: [
      'webpack.config.{js,mjs,cjs,ts}',
      'config/**/*.{js,mjs,cjs,ts}',
      'scripts/**/*.{js,mjs,cjs,ts}',
    ],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
      parser: tseslint.parser,
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      import: importPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,

      '@typescript-eslint/no-empty-object-type': 'off',
      'prefer-const': 'warn',

      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',

      'import/no-unresolved': 'error',
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          ts: 'never',
        },
      ],
    },
  },
]
