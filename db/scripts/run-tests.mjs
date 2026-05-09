import path from 'node:path';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { applyMigrations, ensureDatabaseExists, getDatabaseUrl, resetDatabase, seedDatabase } from './lib.mjs';

const databaseUrl = process.env.TEST_DATABASE_URL || process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:55432/hris_full_web_app_test';
const COVERAGE_THRESHOLD = 70;
const COVERAGE_METRICS = ['lines', 'branches', 'functions', 'statements'];

await ensureDatabaseExists(databaseUrl);
await resetDatabase(databaseUrl);
await applyMigrations(databaseUrl);
await seedDatabase(databaseUrl);

const vitestEntry = path.resolve(process.cwd(), 'node_modules/vitest/vitest.mjs');

const child = spawn(
  process.execPath,
  [vitestEntry, 'run', '--coverage'],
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
  if (code === 0) {
    reportCoverage();
  }
  process.exit(code ?? 1);
});

function reportCoverage() {
  const summaryPath = path.resolve(process.cwd(), 'coverage/coverage-summary.json');
  let summary;
  try {
    summary = JSON.parse(readFileSync(summaryPath, 'utf8'));
  } catch (error) {
    console.warn(`\nWARN: coverage report not found at ${summaryPath}; skipping threshold check.`);
    return;
  }

  const totals = summary.total;
  if (!totals) {
    console.warn('\nWARN: coverage summary missing `total` block; skipping threshold check.');
    return;
  }

  const violations = COVERAGE_METRICS
    .map((metric) => ({ metric, pct: totals[metric]?.pct ?? 0 }))
    .filter(({ pct }) => pct < COVERAGE_THRESHOLD);

  if (violations.length === 0) {
    console.log(`\nCoverage: all metrics meet the ${COVERAGE_THRESHOLD}% soft threshold (per DR-018).`);
    return;
  }

  console.warn(`\nWARN: coverage below the ${COVERAGE_THRESHOLD}% soft threshold (per DR-018):`);
  for (const { metric, pct } of violations) {
    console.warn(`  - ${metric}: ${pct.toFixed(2)}% < ${COVERAGE_THRESHOLD}%`);
  }
  console.warn('Soft threshold: warnings only; the test run still succeeded.');
}
