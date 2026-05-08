import type { Pool } from 'pg';

type StaffUser = {
  id: number;
  email: string;
  fullName: string;
  passwordHash: string;
  isActive: boolean;
};

type EmployeeSkillLink = {
  id: number;
  skillId: number;
  skillCode: string;
  skillName: string;
  proficiency: string;
  verificationStatus: string;
  lastVerifiedAt: string | null;
};

type Employee = {
  id: number;
  employeeCode: string;
  fullName: string;
  email: string | null;
  jobTitle: string;
  department: string;
  status: string;
  notes: string;
  skills: EmployeeSkillLink[];
};

type Skill = {
  id: number;
  skillCode: string;
  name: string;
  category: string;
  status: string;
  description: string;
  assignedEmployees: number;
};

type AssignmentRequirement = {
  id: number;
  skillId: number;
  skillName: string;
  requiredLevel: string;
};

type AssignmentStaffing = {
  id: number;
  employeeId: number;
  employeeCode: string;
  employeeName: string;
  staffingStatus: string;
  assignedAt: string;
};

type Assignment = {
  id: number;
  assignmentCode: string;
  title: string;
  summary: string;
  status: string;
  startDate: string | null;
  endDate: string | null;
  notes: string;
  requirements: AssignmentRequirement[];
  staffing: AssignmentStaffing[];
};

function mapStaffUser(row: any): StaffUser {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    passwordHash: row.password_hash,
    isActive: row.is_active
  };
}

export async function findStaffUserByEmail(pool: Pool, email: string) {
  const result = await pool.query('SELECT * FROM staff_users WHERE email = $1', [email]);
  return result.rows[0] ? mapStaffUser(result.rows[0]) : null;
}

export async function createSession(pool: Pool, userId: number, token: string) {
  const expiresAt = new Date(Date.now() + 12 * 60 * 60 * 1000);
  await pool.query(
    'INSERT INTO sessions (token, user_id, expires_at) VALUES ($1, $2, $3)',
    [token, userId, expiresAt]
  );
}

export async function deleteSession(pool: Pool, token: string) {
  await pool.query('DELETE FROM sessions WHERE token = $1', [token]);
}

export async function getSessionUser(pool: Pool, token: string) {
  const result = await pool.query(
    `
    SELECT s.token, s.expires_at, u.*
    FROM sessions s
    JOIN staff_users u ON u.id = s.user_id
    WHERE s.token = $1 AND s.expires_at > now()
    `,
    [token]
  );
  return result.rows[0] ? mapStaffUser(result.rows[0]) : null;
}

export async function listEmployees(pool: Pool): Promise<Employee[]> {
  const employees = await pool.query(
    `
    SELECT id, employee_code, full_name, email, job_title, department, status, notes
    FROM employees
    ORDER BY full_name
    `
  );
  const skillLinks = await pool.query(
    `
    SELECT es.id, es.employee_id, es.skill_id, es.proficiency, es.verification_status, es.last_verified_at,
           s.skill_code, s.name
    FROM employee_skills es
    JOIN skills s ON s.id = es.skill_id
    ORDER BY es.employee_id, s.name
    `
  );

  const byEmployee = new Map<number, EmployeeSkillLink[]>();
  for (const row of skillLinks.rows) {
    const links = byEmployee.get(row.employee_id) || [];
    links.push({
      id: row.id,
      skillId: row.skill_id,
      skillCode: row.skill_code,
      skillName: row.name,
      proficiency: row.proficiency,
      verificationStatus: row.verification_status,
      lastVerifiedAt: row.last_verified_at
    });
    byEmployee.set(row.employee_id, links);
  }

  return employees.rows.map((row) => ({
    id: row.id,
    employeeCode: row.employee_code,
    fullName: row.full_name,
    email: row.email,
    jobTitle: row.job_title,
    department: row.department,
    status: row.status,
    notes: row.notes,
    skills: byEmployee.get(row.id) || []
  }));
}

export async function listSkills(pool: Pool): Promise<Skill[]> {
  const result = await pool.query(
    `
    SELECT s.id, s.skill_code, s.name, s.category, s.status, s.description,
           COUNT(es.id)::int AS assigned_employees
    FROM skills s
    LEFT JOIN employee_skills es ON es.skill_id = s.id
    GROUP BY s.id
    ORDER BY s.name
    `
  );

  return result.rows.map((row) => ({
    id: row.id,
    skillCode: row.skill_code,
    name: row.name,
    category: row.category,
    status: row.status,
    description: row.description,
    assignedEmployees: row.assigned_employees
  }));
}

export async function listAssignments(pool: Pool): Promise<Assignment[]> {
  const assignments = await pool.query(
    `
    SELECT id, assignment_code, title, summary, status, start_date, end_date, notes
    FROM assignments
    ORDER BY title
    `
  );
  const requirements = await pool.query(
    `
    SELECT ar.id, ar.assignment_id, ar.skill_id, ar.required_level, s.name
    FROM assignment_requirements ar
    JOIN skills s ON s.id = ar.skill_id
    ORDER BY ar.assignment_id, s.name
    `
  );
  const staffing = await pool.query(
    `
    SELECT ast.id, ast.assignment_id, ast.employee_id, ast.staffing_status, ast.assigned_at,
           e.employee_code, e.full_name
    FROM assignment_staffing ast
    JOIN employees e ON e.id = ast.employee_id
    ORDER BY ast.assignment_id, e.full_name
    `
  );

  const requirementsByAssignment = new Map<number, AssignmentRequirement[]>();
  for (const row of requirements.rows) {
    const current = requirementsByAssignment.get(row.assignment_id) || [];
    current.push({
      id: row.id,
      skillId: row.skill_id,
      skillName: row.name,
      requiredLevel: row.required_level
    });
    requirementsByAssignment.set(row.assignment_id, current);
  }

  const staffingByAssignment = new Map<number, AssignmentStaffing[]>();
  for (const row of staffing.rows) {
    const current = staffingByAssignment.get(row.assignment_id) || [];
    current.push({
      id: row.id,
      employeeId: row.employee_id,
      employeeCode: row.employee_code,
      employeeName: row.full_name,
      staffingStatus: row.staffing_status,
      assignedAt: row.assigned_at
    });
    staffingByAssignment.set(row.assignment_id, current);
  }

  return assignments.rows.map((row) => ({
    id: row.id,
    assignmentCode: row.assignment_code,
    title: row.title,
    summary: row.summary,
    status: row.status,
    startDate: row.start_date,
    endDate: row.end_date,
    notes: row.notes,
    requirements: requirementsByAssignment.get(row.id) || [],
    staffing: staffingByAssignment.get(row.id) || []
  }));
}

export async function getDashboardData(pool: Pool) {
  const [employees, skills, assignments] = await Promise.all([
    listEmployees(pool),
    listSkills(pool),
    listAssignments(pool)
  ]);

  return { employees, skills, assignments };
}

export async function createEmployee(pool: Pool, input: any) {
  const result = await pool.query(
    `
    INSERT INTO employees (employee_code, full_name, email, job_title, department, status, notes)
    VALUES ($1, $2, $3, $4, $5, 'active', COALESCE($6, ''))
    RETURNING id
    `,
    [input.employeeCode, input.fullName, input.email || null, input.jobTitle, input.department, input.notes || '']
  );
  return result.rows[0].id;
}

export async function updateEmployee(pool: Pool, id: number, input: any) {
  await pool.query(
    `
    UPDATE employees
    SET full_name = $2,
        email = $3,
        job_title = $4,
        department = $5,
        status = $6,
        notes = COALESCE($7, ''),
        updated_at = now()
    WHERE id = $1
    `,
    [id, input.fullName, input.email || null, input.jobTitle, input.department, input.status, input.notes || '']
  );
}

export async function archiveEmployee(pool: Pool, id: number) {
  await pool.query(
    `UPDATE employees SET status = 'archived', updated_at = now() WHERE id = $1`,
    [id]
  );
}

export async function addEmployeeSkill(pool: Pool, employeeId: number, input: any) {
  await pool.query(
    `
    INSERT INTO employee_skills (employee_id, skill_id, proficiency, verification_status, last_verified_at)
    VALUES ($1, $2, $3, $4, CURRENT_DATE)
    ON CONFLICT (employee_id, skill_id)
    DO UPDATE SET proficiency = EXCLUDED.proficiency,
                  verification_status = EXCLUDED.verification_status,
                  last_verified_at = EXCLUDED.last_verified_at
    `,
    [employeeId, input.skillId, input.proficiency, input.verificationStatus]
  );
}

export async function createSkill(pool: Pool, input: any) {
  const result = await pool.query(
    `
    INSERT INTO skills (skill_code, name, category, status, description)
    VALUES ($1, $2, $3, 'active', COALESCE($4, ''))
    RETURNING id
    `,
    [input.skillCode, input.name, input.category, input.description || '']
  );
  return result.rows[0].id;
}

export async function updateSkill(pool: Pool, id: number, input: any) {
  await pool.query(
    `
    UPDATE skills
    SET name = $2,
        category = $3,
        status = $4,
        description = COALESCE($5, ''),
        updated_at = now()
    WHERE id = $1
    `,
    [id, input.name, input.category, input.status, input.description || '']
  );
}

export async function archiveSkill(pool: Pool, id: number) {
  await pool.query(
    `UPDATE skills SET status = 'archived', updated_at = now() WHERE id = $1`,
    [id]
  );
}

export async function createAssignment(pool: Pool, input: any) {
  const result = await pool.query(
    `
    INSERT INTO assignments (assignment_code, title, summary, status, start_date, end_date, notes)
    VALUES ($1, $2, $3, 'open', $4, $5, COALESCE($6, ''))
    RETURNING id
    `,
    [input.assignmentCode, input.title, input.summary, input.startDate || null, input.endDate || null, input.notes || '']
  );
  return result.rows[0].id;
}

export async function updateAssignment(pool: Pool, id: number, input: any) {
  await pool.query(
    `
    UPDATE assignments
    SET title = $2,
        summary = $3,
        status = $4,
        start_date = $5,
        end_date = $6,
        notes = COALESCE($7, ''),
        updated_at = now()
    WHERE id = $1
    `,
    [id, input.title, input.summary, input.status, input.startDate || null, input.endDate || null, input.notes || '']
  );
}

export async function addAssignmentRequirement(pool: Pool, assignmentId: number, input: any) {
  await pool.query(
    `
    INSERT INTO assignment_requirements (assignment_id, skill_id, required_level)
    VALUES ($1, $2, $3)
    ON CONFLICT (assignment_id, skill_id)
    DO UPDATE SET required_level = EXCLUDED.required_level
    `,
    [assignmentId, input.skillId, input.requiredLevel]
  );
}

export async function addAssignmentStaffing(pool: Pool, assignmentId: number, input: any) {
  const employee = await pool.query(
    `SELECT status FROM employees WHERE id = $1`,
    [input.employeeId]
  );
  if (employee.rowCount === 0) {
    throw new Error('Employee not found');
  }
  if (employee.rows[0].status !== 'active') {
    throw new Error('Only active employees can be assigned');
  }

  const retiredSkills = await pool.query(
    `
    SELECT 1
    FROM assignment_requirements ar
    JOIN skills s ON s.id = ar.skill_id
    WHERE ar.assignment_id = $1 AND s.status <> 'active'
    `,
    [assignmentId]
  );
  if (retiredSkills.rowCount > 0) {
    throw new Error('Assignments with retired required skills must be updated before staffing');
  }

  const missingSkills = await pool.query(
    `
    SELECT s.name
    FROM assignment_requirements ar
    JOIN skills s ON s.id = ar.skill_id
    WHERE ar.assignment_id = $1
      AND NOT EXISTS (
        SELECT 1
        FROM employee_skills es
        WHERE es.employee_id = $2
          AND es.skill_id = ar.skill_id
      )
    `,
    [assignmentId, input.employeeId]
  );
  if (missingSkills.rowCount > 0) {
    throw new Error(`Employee is missing required skills: ${missingSkills.rows.map((row) => row.name).join(', ')}`);
  }

  await pool.query(
    `
    INSERT INTO assignment_staffing (assignment_id, employee_id, staffing_status)
    VALUES ($1, $2, 'assigned')
    ON CONFLICT (assignment_id, employee_id)
    DO UPDATE SET staffing_status = EXCLUDED.staffing_status,
                  assigned_at = now()
    `,
    [assignmentId, input.employeeId]
  );
}
