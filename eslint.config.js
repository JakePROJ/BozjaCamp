const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');
const tseslint = require('typescript-eslint');

/** Forbids a layer from importing the layers above it. See CLAUDE.md, "Architecture". */
const layer = (name, forbidden, message) => ({
  files: [`src/${name}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      { patterns: [{ regex: forbidden, message: `${name}: ${message}` }] },
    ],
  },
});

module.exports = defineConfig([
  { ignores: ['node_modules', '.expo', 'dist', 'coverage', 'expo-env.d.ts'] },
  ...expo,
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: __dirname },
    },
    rules: {
      '@typescript-eslint/ban-ts-comment': ['error', { 'ts-expect-error': true }],
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      complexity: ['error', 8],
      'max-depth': ['error', 3],
      'max-params': ['error', 3],
      'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 60, skipBlankLines: true }],
      'no-console': 'error',
      'no-warning-comments': 'error',
      'import/no-cycle': 'error',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/app/**'],
    rules: { 'import/no-default-export': 'error' },
  },
  layer(
    'domain',
    '^(react|expo|@react-native)|^@/|^\\.\\./',
    'pure TypeScript only; import nothing outside src/domain.',
  ),
  layer(
    'data',
    '^react|^@/(app|features|ui)|/(app|features|ui)(/|$)',
    'may import domain only, never screens or components.',
  ),
  layer(
    'ui',
    '^@/(app|features|data)|/(app|features|data)(/|$)',
    'shared components stay unaware of features and storage.',
  ),
  layer('features', '^@/app|/app(/|$)', 'may not import routes.'),
  {
    files: ['src/domain/**/*.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "NewExpression[callee.name='Date'][arguments.length=0]",
          message: 'Domain code must not read the clock. Pass the date in.',
        },
        {
          selector: "MemberExpression[object.name='Date'][property.name='now']",
          message: 'Domain code must not read the clock. Pass the date in.',
        },
      ],
    },
  },
  { files: ['web/**/*.js'], languageOptions: { globals: { __FILES__: 'readonly' } } },
  { files: ['*.config.js'], languageOptions: { globals: { __dirname: 'readonly' } } },
  { files: ['**/*.test.{ts,tsx}'], rules: { 'max-lines-per-function': 'off' } },
  prettier,
]);
