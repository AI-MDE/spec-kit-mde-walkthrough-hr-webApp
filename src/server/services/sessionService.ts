import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const digest = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${digest}`;
}

export function verifyPassword(password: string, storedHash: string) {
  const [salt, digest] = storedHash.split(':');
  const computed = scryptSync(password, salt, 64);
  const stored = Buffer.from(digest, 'hex');
  return stored.length === computed.length && timingSafeEqual(stored, computed);
}

export function createSessionToken() {
  return randomBytes(32).toString('hex');
}

export function parseCookies(header: string | undefined) {
  if (!header) {
    return {};
  }

  return header.split(';').reduce<Record<string, string>>((accumulator, part) => {
    const [name, ...valueParts] = part.trim().split('=');
    accumulator[name] = decodeURIComponent(valueParts.join('='));
    return accumulator;
  }, {});
}

export function createSessionCookie(token: string) {
  return `hris_session=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=43200`;
}

export function clearSessionCookie() {
  return 'hris_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0';
}
