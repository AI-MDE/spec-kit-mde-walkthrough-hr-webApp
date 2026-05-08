import { applyMigrations, ensureDatabaseExists, getDatabaseUrl, runCommand } from './lib.mjs';

await runCommand('db:migrate', async () => {
  const databaseUrl = getDatabaseUrl();
  await ensureDatabaseExists(databaseUrl);
  await applyMigrations(databaseUrl);
});
