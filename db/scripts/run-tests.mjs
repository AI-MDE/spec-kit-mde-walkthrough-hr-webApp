import path from 'node:path';
import { spawn } from 'node:child_process';
import { applyMigrations, ensureDatabaseExists, getDatabaseUrl, seedDatabase } from './lib.mjs';

const databaseUrl = process.env.TEST_DATABASE_URL || process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:55432/hris_full_web_app_test';

await ensureDatabaseExists(databaseUrl);
await applyMigrations(databaseUrl);
await seedDatabase(databaseUrl);

const vitestEntry = path.resolve(process.cwd(), 'node_modules/vitest/vitest.mjs');

const child = spawn(
  process.execPath,
  [vitestEntry, 'run'],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      DATABASE_URL: databaseUrl,
      TEST_DATABASE_URL: databaseUrl,
      NODE_ENV: 'test',
      SESSION_SECRET: process.env.SESSION_SECRET || 'test-secret'
    }
  }
);

child.on('exit', (code) => {
  process.exit(code ?? 1);
});
