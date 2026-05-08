import { ensureDatabaseExists, getDatabaseUrl, runCommand } from './lib.mjs';

await runCommand('db:create', async () => {
  await ensureDatabaseExists(getDatabaseUrl());
});
