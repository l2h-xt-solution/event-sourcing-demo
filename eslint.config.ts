import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import type { Linter } from 'eslint';
import pluginJest from 'eslint-plugin-jest';

const configs: Linter.Config[] = [
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      prettier: eslintPluginPrettier,
      jest: pluginJest,
    },
    rules: {
      'prettier/prettier': ['error'],
      'no-console': ['warn'],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      '@typescript-eslint/default-param-last': ['error'],
      '@typescript-eslint/no-array-delete': ['error'],
      '@typescript-eslint/no-extraneous-class': [
        'error',
        {
          allowConstructorOnly: false,
          allowEmpty: true,
          allowStaticOnly: false,
          allowWithDecorator: true,
        },
      ],
      '@typescript-eslint/no-useless-constructor': 'off',
    },
  },
  {
    ignores: ['node_modules', 'dist'],
  },
];

export default configs;
