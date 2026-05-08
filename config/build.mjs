import esbuild from 'esbuild';
import { mkdir } from 'node:fs/promises';

await mkdir('dist/public', { recursive: true });
await mkdir('dist/server', { recursive: true });

await esbuild.build({
  entryPoints: ['src/client/main.tsx'],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  jsx: 'automatic',
  outfile: 'dist/public/app.js',
  sourcemap: true,
  target: ['es2020']
});

await esbuild.build({
  entryPoints: ['src/server/index.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  external: ['express', 'pg'],
  outfile: 'dist/server/index.js',
  sourcemap: true,
  target: ['node20']
});
