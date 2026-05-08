import { ensureDatabaseExists, applyMigrations, getDatabaseUrl, runCommand, seedDatabase } from './lib.mjs';

await runCommand('db:seed', async () => {
  const databaseUrl = getDatabaseUrl();
  await ensureDatabaseExists(databaseUrl);
  await applyMigrations(databaseUrl);
  await seedDatabase(databaseUrl);
});
