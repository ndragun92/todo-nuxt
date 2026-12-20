import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

export default createConfigForNuxt({
  features: { stylistic: { commaDangle: 'never', braceStyle: '1tbs' } }
}).append({
  rules: {
    '@stylistic/space-before-function-paren': ['error', 'always'],
    'vue/max-attributes-per-line': 'off',
    'vue/singleline-html-element-content-newline': 'off'
  }
})
