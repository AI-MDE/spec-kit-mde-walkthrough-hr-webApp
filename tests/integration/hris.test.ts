import { beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import { buildApp } from '../../src/server/app';

describe('HRIS web app', () => {
  const app = buildApp();
  let sessionCookie = '';
  let employeeId = 0;
  let skillId = 0;
  let assignmentId = 0;

  beforeAll(async () => {
    const response = await request(app)
      .post('/api/session/login')
      .send({ email: 'admin@hris.local', password: 'changeme123' });

    expect(response.status).toBe(200);
    sessionCookie = response.headers['set-cookie'][0];
  });

  it('supports the employee -> skill -> assignment workflow', async () => {
    const employeeResponse = await request(app)
      .post('/api/employees')
      .set('Cookie', sessionCookie)
      .send({
        employeeCode: 'E-200',
        fullName: 'Taylor Brooks',
        email: 'taylor.brooks@hris.local',
        jobTitle: 'HR Coordinator',
        department: 'People Operations'
      });

    expect(employeeResponse.status).toBe(201);
    employeeId = employeeResponse.body.id;

    const skillResponse = await request(app)
      .post('/api/skills')
      .set('Cookie', sessionCookie)
      .send({
        skillCode: 'SK-200',
        name: 'Onboarding Facilitation',
        category: 'HR',
        description: 'Can run onboarding sessions.'
      });

    expect(skillResponse.status).toBe(201);
    skillId = skillResponse.body.id;

    const employeeSkillResponse = await request(app)
      .post(`/api/employees/${employeeId}/skills`)
      .set('Cookie', sessionCookie)
      .send({
        skillId,
        proficiency: 'advanced',
        verificationStatus: 'verified'
      });

    expect(employeeSkillResponse.status).toBe(204);

    const assignmentResponse = await request(app)
      .post('/api/assignments')
      .set('Cookie', sessionCookie)
      .send({
        assignmentCode: 'AS-200',
        title: 'Orientation Support',
        summary: 'Support a new employee orientation session.'
      });

    expect(assignmentResponse.status).toBe(201);
    assignmentId = assignmentResponse.body.id;

    const requirementResponse = await request(app)
      .post(`/api/assignments/${assignmentId}/requirements`)
      .set('Cookie', sessionCookie)
      .send({
        skillId,
        requiredLevel: 'intermediate'
      });

    expect(requirementResponse.status).toBe(204);

    const staffingResponse = await request(app)
      .post(`/api/assignments/${assignmentId}/staff`)
      .set('Cookie', sessionCookie)
      .send({ employeeId });

    expect(staffingResponse.status).toBe(204);

    const dashboardResponse = await request(app)
      .get('/api/dashboard')
      .set('Cookie', sessionCookie);

    expect(dashboardResponse.status).toBe(200);
    expect(dashboardResponse.body.employees.some((employee: any) => employee.employeeCode === 'E-200')).toBe(true);
    expect(dashboardResponse.body.assignments.some((assignment: any) => assignment.assignmentCode === 'AS-200')).toBe(true);
  });

  it('blocks invalid staffing for inactive employees', async () => {
    const archiveResponse = await request(app)
      .post(`/api/employees/${employeeId}/archive`)
      .set('Cookie', sessionCookie)
      .send();

    expect(archiveResponse.status).toBe(204);

    const invalidStaffingResponse = await request(app)
      .post(`/api/assignments/${assignmentId}/staff`)
      .set('Cookie', sessionCookie)
      .send({ employeeId });

    expect(invalidStaffingResponse.status).toBe(400);
    expect(invalidStaffingResponse.body.error).toContain('Only active employees');
  });
});
