import playwright from 'playwright';
const { chromium } = playwright;
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const appPort = process.env.PORT || '3001';
const baseUrl = process.env.SCREENSHOT_BASE_URL || `http://127.0.0.1:${appPort}`;
const outputDir = 'docs/usage/screenshots';
const credentials = {
  email: process.env.SEED_ADMIN_EMAIL || 'admin@hris.local',
  password: process.env.SEED_ADMIN_PASSWORD || 'changeme123'
};

async function snap(page, name) {
  const file = `${outputDir}/${name}.png`;
  await mkdir(dirname(file), { recursive: true });
  await page.screenshot({ path: file, fullPage: true });
  console.log(`captured ${file}`);
}

const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForSelector('text=Launch the full web app');
  await snap(page, 'login');

  await page.fill('input[placeholder="Email"]', credentials.email);
  await page.fill('input[placeholder="Password"]', credentials.password);
  await page.click('button:has-text("Sign in")');
  await page.waitForSelector('text=HRIS Workforce Control Panel');
  await page.waitForLoadState('networkidle');

  await page.click('button:has-text("employees")');
  await page.waitForSelector('text=Alex Carter');
  await snap(page, 'dashboard-employees');

  await page.click('button:has-text("skills")');
  await page.waitForSelector('text=Employee Relations');
  await snap(page, 'dashboard-skills');

  await page.click('button:has-text("assignments")');
  await page.waitForSelector('text=New Hire Orientation');
  await snap(page, 'dashboard-assignments');
} finally {
  await browser.close();
}
