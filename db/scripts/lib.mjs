import fs from 'node:fs/promises';
import path from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { Client } from 'pg';

export function getDatabaseUrl() {
  return process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:55432/hris_full_web_app';
}

export function deriveAdminDatabaseUrl(databaseUrl) {
  const parsed = new URL(databaseUrl);
  parsed.pathname = '/postgres';
  return parsed.toString();
}

export function deriveDatabaseName(databaseUrl) {
  const parsed = new URL(databaseUrl);
  return parsed.pathname.replace(/^\//, '');
}

export async function withClient(databaseUrl, fn) {
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
}

export async function ensureDatabaseExists(databaseUrl) {
  const databaseName = deriveDatabaseName(databaseUrl);
  const adminUrl = deriveAdminDatabaseUrl(databaseUrl);
  await withClient(adminUrl, async (client) => {
    const existing = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [databaseName]);
    if (existing.rowCount === 0) {
      await client.query(`CREATE DATABASE "${databaseName}"`);
    }
  });
}

export async function applyMigrations(databaseUrl) {
  const migrationDir = path.resolve(process.cwd(), 'migrations');
  const files = (await fs.readdir(migrationDir))
    .filter((file) => file.endsWith('.sql'))
    .sort();

  await withClient(databaseUrl, async (client) => {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version text PRIMARY KEY,
        applied_at timestamptz NOT NULL DEFAULT now()
      )
    `);

    for (const file of files) {
      const alreadyApplied = await client.query(
        'SELECT 1 FROM schema_migrations WHERE version = $1',
        [file]
      );
      if (alreadyApplied.rowCount > 0) {
        continue;
      }

      const sql = await fs.readFile(path.join(migrationDir, file), 'utf8');
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (version) VALUES ($1)', [file]);
        await client.query('COMMIT');
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }
  });
}

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const digest = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${digest}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, digest] = storedHash.split(':');
  const computed = scryptSync(password, salt, 64);
  const stored = Buffer.from(digest, 'hex');
  return stored.length === computed.length && timingSafeEqual(stored, computed);
}

export async function seedDatabase(databaseUrl) {
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@hris.local';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'changeme123';
  const passwordHash = hashPassword(adminPassword);

  await withClient(databaseUrl, async (client) => {
    await client.query('BEGIN');
    try {
      const staffResult = await client.query(
        `
        INSERT INTO staff_users (email, full_name, password_hash, is_active)
        VALUES ($1, $2, $3, true)
        ON CONFLICT (email) DO UPDATE
        SET full_name = EXCLUDED.full_name,
            password_hash = EXCLUDED.password_hash,
            is_active = true
        RETURNING id
        `,
        [adminEmail, 'HRIS Administrator', passwordHash]
      );

      await client.query(
        `
        INSERT INTO employees (employee_code, full_name, email, job_title, department, status, notes)
        VALUES
          ('E-100', 'Alex Carter', 'alex.carter@hris.local', 'HR Partner', 'People Operations', 'active', 'Seeded active employee'),
          ('E-101', 'Jordan Lee', 'jordan.lee@hris.local', 'Project Analyst', 'Operations', 'active', 'Seeded active employee'),
          ('E-102', 'Morgan Silva', 'morgan.silva@hris.local', 'Program Coordinator', 'Operations', 'inactive', 'Seeded inactive employee')
        ON CONFLICT (employee_code) DO NOTHING
        `
      );

      await client.query(
        `
        INSERT INTO skills (skill_code, name, category, status, description)
        VALUES
          ('SK-001', 'Employee Relations', 'HR', 'active', 'Handles employee relations workflows'),
          ('SK-002', 'Staff Scheduling', 'Operations', 'active', 'Coordinates schedules and staffing'),
          ('SK-003', 'Compliance Review', 'HR', 'active', 'Reviews HR compliance tasks')
        ON CONFLICT (skill_code) DO NOTHING
        `
      );

      await client.query(
        `
        INSERT INTO assignments (assignment_code, title, summary, status, start_date, end_date, notes)
        VALUES
          ('AS-100', 'New Hire Orientation', 'Coordinate onboarding sessions for incoming staff', 'open', CURRENT_DATE, CURRENT_DATE + INTERVAL '30 day', 'Seeded assignment'),
          ('AS-101', 'Quarterly Compliance Audit', 'Review employee documentation for audit readiness', 'open', CURRENT_DATE, CURRENT_DATE + INTERVAL '14 day', 'Seeded assignment')
        ON CONFLICT (assignment_code) DO NOTHING
        `
      );

      await client.query(
        `
        INSERT INTO employee_skills (employee_id, skill_id, proficiency, verification_status, last_verified_at)
        SELECT e.id, s.id, x.proficiency, x.verification_status, CURRENT_DATE
        FROM (
          VALUES
            ('E-100', 'SK-001', 'advanced', 'verified'),
            ('E-100', 'SK-003', 'intermediate', 'verified'),
            ('E-101', 'SK-002', 'advanced', 'verified')
        ) AS x(employee_code, skill_code, proficiency, verification_status)
        JOIN employees e ON e.employee_code = x.employee_code
        JOIN skills s ON s.skill_code = x.skill_code
        ON CONFLICT (employee_id, skill_id) DO NOTHING
        `
      );

      await client.query(
        `
        INSERT INTO assignment_requirements (assignment_id, skill_id, required_level)
        SELECT a.id, s.id, x.required_level
        FROM (
          VALUES
            ('AS-100', 'SK-001', 'intermediate'),
            ('AS-101', 'SK-003', 'intermediate')
        ) AS x(assignment_code, skill_code, required_level)
        JOIN assignments a ON a.assignment_code = x.assignment_code
        JOIN skills s ON s.skill_code = x.skill_code
        ON CONFLICT (assignment_id, skill_id) DO NOTHING
        `
      );

      await client.query(
        `
        INSERT INTO assignment_staffing (assignment_id, employee_id, staffing_status)
        SELECT a.id, e.id, 'assigned'
        FROM assignments a
        JOIN employees e ON e.employee_code = 'E-100'
        WHERE a.assignment_code = 'AS-100'
        ON CONFLICT (assignment_id, employee_id) DO NOTHING
        `
      );

      await client.query('COMMIT');
      return staffResult.rows[0].id;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    }
  });
}

export async function resetDatabase(databaseUrl) {
  await withClient(databaseUrl, async (client) => {
    await client.query(`
      DROP TABLE IF EXISTS assignment_staffing;
      DROP TABLE IF EXISTS assignment_requirements;
      DROP TABLE IF EXISTS employee_skills;
      DROP TABLE IF EXISTS sessions;
      DROP TABLE IF EXISTS assignments;
      DROP TABLE IF EXISTS skills;
      DROP TABLE IF EXISTS employees;
      DROP TABLE IF EXISTS staff_users;
      DROP TABLE IF EXISTS schema_migrations;
    `);
  });
}

export async function runCommand(commandName, action) {
  try {
    await action();
    console.log(`${commandName}: ok`);
  } catch (error) {
    console.error(`${commandName}: failed`);
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
