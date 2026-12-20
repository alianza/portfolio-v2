import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'public/styles/**',
    'next-env.d.ts',
    'next.config.js',
    'scripts/build-cms-config.js',
    'tailwind.config.js',
  ]),
]);
