import antfu from '@antfu/eslint-config'

export default antfu(
  {
    vue: true,
    unocss: true,
    ignores: [
      '**/public',
      '**/dist*',
      '**/*.md',
      '.vitepress/cache',
      '.vitepress/dist',
    ],
  },
  {
    rules: {
      'e18e/prefer-static-regex': 'off',
      'eslint-comments/no-unlimited-disable': 'off',
      'curly': ['error', 'all'],
      'ts/no-unused-expressions': [
        'error',
        {
          allowShortCircuit: true,
          allowTernary: true,
        },
      ],
    },
  },
  {
    files: [
      '**/*.vue',
    ],
    rules: {
      'vue/block-order': [
        'error',
        {
          order: [
            'route',
            'i18n',
            'script',
            'template',
            'style',
          ],
        },
      ],
    },
  },
  {
    files: [
      'pnpm-workspace.yaml',
    ],
    rules: {
      'pnpm/yaml-enforce-settings': 'off',
    },
  },
)
