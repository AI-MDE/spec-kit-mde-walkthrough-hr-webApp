export const config = {
  port: Number(process.env.PORT || 3000),
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:55432/hris_full_web_app',
  sessionSecret: process.env.SESSION_SECRET || 'change-me'
};
