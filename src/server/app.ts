import express from 'express';
import {
  addAssignmentRequirement,
  addAssignmentStaffing,
  addEmployeeSkill,
  archiveEmployee,
  archiveSkill,
  createAssignment,
  createEmployee,
  createSession,
  createSkill,
  deleteSession,
  findStaffUserByEmail,
  getDashboardData,
  getSessionUser,
  updateAssignment,
  updateEmployee,
  updateSkill
} from './repositories/hrisRepository';
import { getPool } from './db';
import {
  clearSessionCookie,
  createSessionCookie,
  createSessionToken,
  parseCookies,
  verifyPassword
} from './services/sessionService';

type RequestWithUser = express.Request & {
  staffUser?: {
    id: number;
    email: string;
    fullName: string;
  };
};

function renderHtml() {
  return `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>HRIS Web App</title>
      <script defer src="/app.js"></script>
    </head>
    <body style="margin:0;background:#f4efe6;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
      <div id="root"></div>
    </body>
  </html>`;
}

function requireAuth() {
  return async (request: RequestWithUser, response: express.Response, next: express.NextFunction) => {
    const cookies = parseCookies(request.headers.cookie);
    const token = cookies.hris_session;
    if (!token) {
      response.status(401).json({ error: 'Authentication required' });
      return;
    }

    const user = await getSessionUser(getPool(), token);
    if (!user) {
      response.setHeader('Set-Cookie', clearSessionCookie());
      response.status(401).json({ error: 'Session expired' });
      return;
    }

    request.staffUser = { id: user.id, email: user.email, fullName: user.fullName };
    next();
  };
}

function validateRequiredFields(fields: Record<string, string | undefined>) {
  for (const [field, value] of Object.entries(fields)) {
    if (!value || !String(value).trim()) {
      throw new Error(`${field} is required`);
    }
  }
}

export function buildApp() {
  const app = express();
  const pool = getPool();

  app.use(express.json());
  app.use(express.static('dist/public'));
  app.use('/docs', express.static('mkdocs/site'));

  app.get('/', (_request, response) => {
    response.type('html').send(renderHtml());
  });

  app.post('/api/session/login', async (request, response) => {
    try {
      validateRequiredFields({ email: request.body.email, password: request.body.password });
      const user = await findStaffUserByEmail(pool, request.body.email.trim().toLowerCase());
      if (!user || !user.isActive || !verifyPassword(request.body.password, user.passwordHash)) {
        response.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      const token = createSessionToken();
      await createSession(pool, user.id, token);
      response.setHeader('Set-Cookie', createSessionCookie(token));
      response.json({ user: { id: user.id, email: user.email, fullName: user.fullName } });
    } catch (error) {
      response.status(400).json({ error: error instanceof Error ? error.message : 'Login failed' });
    }
  });

  app.post('/api/session/logout', async (request, response) => {
    const token = parseCookies(request.headers.cookie).hris_session;
    if (token) {
      await deleteSession(pool, token);
    }
    response.setHeader('Set-Cookie', clearSessionCookie());
    response.status(204).send();
  });

  app.get('/api/dashboard', requireAuth(), async (request: RequestWithUser, response) => {
    const dashboard = await getDashboardData(pool);
    response.json({ ...dashboard, staffUser: request.staffUser });
  });

  app.post('/api/employees', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        employeeCode: request.body.employeeCode,
        fullName: request.body.fullName,
        jobTitle: request.body.jobTitle,
        department: request.body.department
      });
      const id = await createEmployee(pool, request.body);
      response.status(201).json({ id });
    } catch (error: any) {
      const status = error?.code === '23505' ? 409 : 400;
      response.status(status).json({ error: error?.message || 'Failed to create employee' });
    }
  });

  app.put('/api/employees/:id', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        fullName: request.body.fullName,
        jobTitle: request.body.jobTitle,
        department: request.body.department,
        status: request.body.status
      });
      await updateEmployee(pool, Number(request.params.id), request.body);
      response.status(204).send();
    } catch (error: any) {
      response.status(400).json({ error: error?.message || 'Failed to update employee' });
    }
  });

  app.post('/api/employees/:id/archive', requireAuth(), async (request, response) => {
    await archiveEmployee(pool, Number(request.params.id));
    response.status(204).send();
  });

  app.post('/api/employees/:id/skills', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        skillId: String(request.body.skillId || ''),
        proficiency: request.body.proficiency,
        verificationStatus: request.body.verificationStatus
      });
      await addEmployeeSkill(pool, Number(request.params.id), request.body);
      response.status(204).send();
    } catch (error: any) {
      const status = error?.code === '23505' ? 409 : 400;
      response.status(status).json({ error: error?.message || 'Failed to update employee skills' });
    }
  });

  app.post('/api/skills', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        skillCode: request.body.skillCode,
        name: request.body.name,
        category: request.body.category
      });
      const id = await createSkill(pool, request.body);
      response.status(201).json({ id });
    } catch (error: any) {
      const status = error?.code === '23505' ? 409 : 400;
      response.status(status).json({ error: error?.message || 'Failed to create skill' });
    }
  });

  app.put('/api/skills/:id', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        name: request.body.name,
        category: request.body.category,
        status: request.body.status
      });
      await updateSkill(pool, Number(request.params.id), request.body);
      response.status(204).send();
    } catch (error: any) {
      response.status(400).json({ error: error?.message || 'Failed to update skill' });
    }
  });

  app.post('/api/skills/:id/archive', requireAuth(), async (request, response) => {
    await archiveSkill(pool, Number(request.params.id));
    response.status(204).send();
  });

  app.post('/api/assignments', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        assignmentCode: request.body.assignmentCode,
        title: request.body.title,
        summary: request.body.summary
      });
      const id = await createAssignment(pool, request.body);
      response.status(201).json({ id });
    } catch (error: any) {
      const status = error?.code === '23505' ? 409 : 400;
      response.status(status).json({ error: error?.message || 'Failed to create assignment' });
    }
  });

  app.put('/api/assignments/:id', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        title: request.body.title,
        summary: request.body.summary,
        status: request.body.status
      });
      await updateAssignment(pool, Number(request.params.id), request.body);
      response.status(204).send();
    } catch (error: any) {
      response.status(400).json({ error: error?.message || 'Failed to update assignment' });
    }
  });

  app.post('/api/assignments/:id/requirements', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({
        skillId: String(request.body.skillId || ''),
        requiredLevel: request.body.requiredLevel
      });
      await addAssignmentRequirement(pool, Number(request.params.id), request.body);
      response.status(204).send();
    } catch (error: any) {
      const status = error?.code === '23505' ? 409 : 400;
      response.status(status).json({ error: error?.message || 'Failed to update assignment requirements' });
    }
  });

  app.post('/api/assignments/:id/staff', requireAuth(), async (request, response) => {
    try {
      validateRequiredFields({ employeeId: String(request.body.employeeId || '') });
      await addAssignmentStaffing(pool, Number(request.params.id), request.body);
      response.status(204).send();
    } catch (error: any) {
      response.status(400).json({ error: error?.message || 'Failed to assign employee' });
    }
  });

  return app;
}
