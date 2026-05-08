import React, { useEffect, useMemo, useState } from 'react';

type Employee = {
  id: number;
  employeeCode: string;
  fullName: string;
  email: string | null;
  jobTitle: string;
  department: string;
  status: string;
  notes: string;
  skills: Array<{
    id: number;
    skillId: number;
    skillCode: string;
    skillName: string;
    proficiency: string;
    verificationStatus: string;
  }>;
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

type Assignment = {
  id: number;
  assignmentCode: string;
  title: string;
  summary: string;
  status: string;
  startDate: string | null;
  endDate: string | null;
  notes: string;
  requirements: Array<{ id: number; skillId: number; skillName: string; requiredLevel: string }>;
  staffing: Array<{ id: number; employeeId: number; employeeCode: string; employeeName: string; staffingStatus: string }>;
};

type DashboardData = {
  staffUser: { fullName: string; email: string };
  employees: Employee[];
  skills: Skill[];
  assignments: Assignment[];
};

const panelStyle: React.CSSProperties = {
  background: '#fffdf8',
  borderRadius: 20,
  boxShadow: '0 20px 60px rgba(56, 44, 22, 0.08)',
  padding: 20
};

async function request(path: string, method = 'GET', body?: unknown) {
  const response = await fetch(path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(payload.error || 'Request failed');
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export function App() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [activeTab, setActiveTab] = useState<'employees' | 'skills' | 'assignments'>('employees');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [login, setLogin] = useState({ email: 'admin@hris.local', password: 'changeme123' });
  const [employeeForm, setEmployeeForm] = useState({ employeeCode: '', fullName: '', email: '', jobTitle: '', department: '', notes: '' });
  const [skillForm, setSkillForm] = useState({ skillCode: '', name: '', category: '', description: '' });
  const [assignmentForm, setAssignmentForm] = useState({ assignmentCode: '', title: '', summary: '', startDate: '', endDate: '', notes: '' });
  const [employeeSkillForm, setEmployeeSkillForm] = useState({ employeeId: '', skillId: '', proficiency: 'intermediate', verificationStatus: 'verified' });
  const [requirementForm, setRequirementForm] = useState({ assignmentId: '', skillId: '', requiredLevel: 'intermediate' });
  const [staffingForm, setStaffingForm] = useState({ assignmentId: '', employeeId: '' });

  async function loadDashboard() {
    try {
      const payload = await request('/api/dashboard');
      setDashboard(payload as DashboardData);
      setError(null);
    } catch (loadError: any) {
      setDashboard(null);
      if (loadError.message !== 'Authentication required' && loadError.message !== 'Session expired') {
        setError(loadError.message);
      }
    }
  }

  useEffect(() => {
    void loadDashboard();
  }, []);

  const filtered = useMemo(() => {
    if (!dashboard) {
      return { employees: [], skills: [], assignments: [] };
    }
    const term = search.trim().toLowerCase();
    if (!term) {
      return dashboard;
    }
    return {
      ...dashboard,
      employees: dashboard.employees.filter((employee) =>
        [employee.employeeCode, employee.fullName, employee.department, employee.jobTitle].join(' ').toLowerCase().includes(term)
      ),
      skills: dashboard.skills.filter((skill) =>
        [skill.skillCode, skill.name, skill.category, skill.description].join(' ').toLowerCase().includes(term)
      ),
      assignments: dashboard.assignments.filter((assignment) =>
        [assignment.assignmentCode, assignment.title, assignment.summary, assignment.status].join(' ').toLowerCase().includes(term)
      )
    };
  }, [dashboard, search]);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    try {
      await request('/api/session/login', 'POST', login);
      setMessage('Signed in successfully.');
      await loadDashboard();
    } catch (loginError: any) {
      setError(loginError.message);
    }
  }

  async function submit(action: () => Promise<unknown>, successMessage: string, reset?: () => void) {
    try {
      await action();
      if (reset) {
        reset();
      }
      setMessage(successMessage);
      setError(null);
      await loadDashboard();
    } catch (submitError: any) {
      setError(submitError.message);
    }
  }

  if (!dashboard) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #d4c8a8, #f5ecdc 60%, #dfe9e3)', padding: 32 }}>
        <div style={{ maxWidth: 460, margin: '60px auto', ...panelStyle }}>
          <div style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8a6f42', marginBottom: 12 }}>
            HRIS internal console
          </div>
          <h1 style={{ margin: '0 0 12px', fontSize: 36, color: '#2d2314' }}>Launch the full web app</h1>
          <p style={{ color: '#5f543f', lineHeight: 1.6 }}>
            Sign in with the seeded staff account to manage employee records, skills, and assignments in a single internal workspace.
          </p>
          <form onSubmit={handleLogin} style={{ display: 'grid', gap: 12, marginTop: 24 }}>
            <input value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} placeholder="Email" style={inputStyle} />
            <input value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} placeholder="Password" type="password" style={inputStyle} />
            <button style={primaryButtonStyle}>Sign in</button>
          </form>
          {error ? <p style={{ color: '#a02727', marginTop: 16 }}>{error}</p> : null}
          <p style={{ marginTop: 20, fontSize: 13, color: '#6d6044' }}>
            New here? Browse the <a href="/docs/" target="_blank" rel="noopener noreferrer" style={{ color: '#1f3a5f', fontWeight: 700 }}>application documentation</a> for an overview of capabilities, requirements, and operations.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #f0e8d6, #fbf8f1 30%, #eef4ef)', padding: 24 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gap: 20 }}>
        <header style={{ ...panelStyle, background: 'linear-gradient(135deg, #1f3a5f, #385f4a)', color: '#fff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.72 }}>001 Full Web App</div>
              <h1 style={{ margin: '8px 0', fontSize: 34 }}>HRIS Workforce Control Panel</h1>
              <p style={{ maxWidth: 680, opacity: 0.88, lineHeight: 1.6 }}>
                Manage workforce records, skill readiness, and assignment staffing from a single internal web application.
              </p>
            </div>
            <div style={{ minWidth: 260 }}>
              <div style={{ fontWeight: 700 }}>{dashboard.staffUser.fullName}</div>
              <div style={{ opacity: 0.8 }}>{dashboard.staffUser.email}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
                <a
                  href="/docs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...secondaryButtonStyle, color: '#fff', borderColor: 'rgba(255,255,255,0.35)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                >
                  Docs
                </a>
                <button
                  onClick={() => submit(() => request('/api/session/logout', 'POST'), 'Signed out successfully.', () => setDashboard(null))}
                  style={{ ...secondaryButtonStyle, color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </header>

        <section style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
          <div style={panelStyle}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {(['employees', 'skills', 'assignments'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      ...secondaryButtonStyle,
                      background: activeTab === tab ? '#1f3a5f' : '#f7f0df',
                      color: activeTab === tab ? '#fff' : '#2d2314',
                      borderColor: activeTab === tab ? '#1f3a5f' : '#e6d8b8'
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search active view" style={{ ...inputStyle, maxWidth: 260 }} />
            </div>
            {message ? <p style={{ color: '#2d6a4f', marginTop: 16 }}>{message}</p> : null}
            {error ? <p style={{ color: '#a02727', marginTop: 16 }}>{error}</p> : null}

            {activeTab === 'employees' ? <EmployeesPanel employees={filtered.employees} /> : null}
            {activeTab === 'skills' ? <SkillsPanel skills={filtered.skills} /> : null}
            {activeTab === 'assignments' ? <AssignmentsPanel assignments={filtered.assignments} /> : null}
          </div>

          <div style={{ display: 'grid', gap: 20 }}>
            <FormCard title="Add employee">
              <SimpleForm
                fields={[
                  { label: 'Employee code', value: employeeForm.employeeCode, onChange: (value) => setEmployeeForm({ ...employeeForm, employeeCode: value }) },
                  { label: 'Full name', value: employeeForm.fullName, onChange: (value) => setEmployeeForm({ ...employeeForm, fullName: value }) },
                  { label: 'Email', value: employeeForm.email, onChange: (value) => setEmployeeForm({ ...employeeForm, email: value }) },
                  { label: 'Job title', value: employeeForm.jobTitle, onChange: (value) => setEmployeeForm({ ...employeeForm, jobTitle: value }) },
                  { label: 'Department', value: employeeForm.department, onChange: (value) => setEmployeeForm({ ...employeeForm, department: value }) }
                ]}
                submitLabel="Create employee"
                onSubmit={() =>
                  submit(
                    () => request('/api/employees', 'POST', employeeForm),
                    'Employee created.',
                    () => setEmployeeForm({ employeeCode: '', fullName: '', email: '', jobTitle: '', department: '', notes: '' })
                  )
                }
              />
            </FormCard>

            <FormCard title="Add skill">
              <SimpleForm
                fields={[
                  { label: 'Skill code', value: skillForm.skillCode, onChange: (value) => setSkillForm({ ...skillForm, skillCode: value }) },
                  { label: 'Skill name', value: skillForm.name, onChange: (value) => setSkillForm({ ...skillForm, name: value }) },
                  { label: 'Category', value: skillForm.category, onChange: (value) => setSkillForm({ ...skillForm, category: value }) },
                  { label: 'Description', value: skillForm.description, onChange: (value) => setSkillForm({ ...skillForm, description: value }) }
                ]}
                submitLabel="Create skill"
                onSubmit={() =>
                  submit(
                    () => request('/api/skills', 'POST', skillForm),
                    'Skill created.',
                    () => setSkillForm({ skillCode: '', name: '', category: '', description: '' })
                  )
                }
              />
            </FormCard>

            <FormCard title="Create assignment">
              <SimpleForm
                fields={[
                  { label: 'Assignment code', value: assignmentForm.assignmentCode, onChange: (value) => setAssignmentForm({ ...assignmentForm, assignmentCode: value }) },
                  { label: 'Title', value: assignmentForm.title, onChange: (value) => setAssignmentForm({ ...assignmentForm, title: value }) },
                  { label: 'Summary', value: assignmentForm.summary, onChange: (value) => setAssignmentForm({ ...assignmentForm, summary: value }) },
                  { label: 'Start date', value: assignmentForm.startDate, onChange: (value) => setAssignmentForm({ ...assignmentForm, startDate: value }), type: 'date' },
                  { label: 'End date', value: assignmentForm.endDate, onChange: (value) => setAssignmentForm({ ...assignmentForm, endDate: value }), type: 'date' }
                ]}
                submitLabel="Create assignment"
                onSubmit={() =>
                  submit(
                    () => request('/api/assignments', 'POST', assignmentForm),
                    'Assignment created.',
                    () => setAssignmentForm({ assignmentCode: '', title: '', summary: '', startDate: '', endDate: '', notes: '' })
                  )
                }
              />
            </FormCard>

            <FormCard title="Link employee skills">
              <SelectForm
                selects={[
                  {
                    label: 'Employee',
                    value: employeeSkillForm.employeeId,
                    onChange: (value) => setEmployeeSkillForm({ ...employeeSkillForm, employeeId: value }),
                    options: dashboard.employees.map((employee) => ({ value: String(employee.id), label: `${employee.employeeCode} · ${employee.fullName}` }))
                  },
                  {
                    label: 'Skill',
                    value: employeeSkillForm.skillId,
                    onChange: (value) => setEmployeeSkillForm({ ...employeeSkillForm, skillId: value }),
                    options: dashboard.skills.filter((skill) => skill.status === 'active').map((skill) => ({ value: String(skill.id), label: `${skill.skillCode} · ${skill.name}` }))
                  },
                  {
                    label: 'Proficiency',
                    value: employeeSkillForm.proficiency,
                    onChange: (value) => setEmployeeSkillForm({ ...employeeSkillForm, proficiency: value }),
                    options: ['basic', 'intermediate', 'advanced', 'expert'].map((value) => ({ value, label: value }))
                  },
                  {
                    label: 'Verification',
                    value: employeeSkillForm.verificationStatus,
                    onChange: (value) => setEmployeeSkillForm({ ...employeeSkillForm, verificationStatus: value }),
                    options: ['verified', 'pending review'].map((value) => ({ value, label: value }))
                  }
                ]}
                submitLabel="Attach skill"
                onSubmit={() => submit(() => request(`/api/employees/${employeeSkillForm.employeeId}/skills`, 'POST', { ...employeeSkillForm, skillId: Number(employeeSkillForm.skillId) }), 'Employee skill updated.')}
              />
            </FormCard>

            <FormCard title="Define assignment requirements">
              <SelectForm
                selects={[
                  {
                    label: 'Assignment',
                    value: requirementForm.assignmentId,
                    onChange: (value) => setRequirementForm({ ...requirementForm, assignmentId: value }),
                    options: dashboard.assignments.map((assignment) => ({ value: String(assignment.id), label: `${assignment.assignmentCode} · ${assignment.title}` }))
                  },
                  {
                    label: 'Skill',
                    value: requirementForm.skillId,
                    onChange: (value) => setRequirementForm({ ...requirementForm, skillId: value }),
                    options: dashboard.skills.filter((skill) => skill.status === 'active').map((skill) => ({ value: String(skill.id), label: `${skill.skillCode} · ${skill.name}` }))
                  },
                  {
                    label: 'Required level',
                    value: requirementForm.requiredLevel,
                    onChange: (value) => setRequirementForm({ ...requirementForm, requiredLevel: value }),
                    options: ['basic', 'intermediate', 'advanced', 'expert'].map((value) => ({ value, label: value }))
                  }
                ]}
                submitLabel="Add requirement"
                onSubmit={() => submit(() => request(`/api/assignments/${requirementForm.assignmentId}/requirements`, 'POST', { skillId: Number(requirementForm.skillId), requiredLevel: requirementForm.requiredLevel }), 'Assignment requirement updated.')}
              />
            </FormCard>

            <FormCard title="Staff assignments">
              <SelectForm
                selects={[
                  {
                    label: 'Assignment',
                    value: staffingForm.assignmentId,
                    onChange: (value) => setStaffingForm({ ...staffingForm, assignmentId: value }),
                    options: dashboard.assignments.map((assignment) => ({ value: String(assignment.id), label: `${assignment.assignmentCode} · ${assignment.title}` }))
                  },
                  {
                    label: 'Employee',
                    value: staffingForm.employeeId,
                    onChange: (value) => setStaffingForm({ ...staffingForm, employeeId: value }),
                    options: dashboard.employees.filter((employee) => employee.status === 'active').map((employee) => ({ value: String(employee.id), label: `${employee.employeeCode} · ${employee.fullName}` }))
                  }
                ]}
                submitLabel="Assign employee"
                onSubmit={() => submit(() => request(`/api/assignments/${staffingForm.assignmentId}/staff`, 'POST', { employeeId: Number(staffingForm.employeeId) }), 'Assignment staffing updated.')}
              />
            </FormCard>
          </div>
        </section>
      </div>
    </div>
  );
}

function EmployeesPanel({ employees }: { employees: Employee[] }) {
  return (
    <div style={{ marginTop: 20, display: 'grid', gap: 16 }}>
      {employees.map((employee) => (
        <article key={employee.id} style={{ border: '1px solid #eadfc9', borderRadius: 16, padding: 16, background: '#fcfaf4' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7c6a45' }}>{employee.employeeCode}</div>
              <h3 style={{ margin: '8px 0 4px', color: '#2d2314' }}>{employee.fullName}</h3>
              <div style={{ color: '#6d6044' }}>{employee.jobTitle} · {employee.department}</div>
            </div>
            <StatusBadge value={employee.status} />
          </div>
          <p style={{ color: '#524733', marginTop: 12 }}>{employee.email || 'No email recorded'}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            {employee.skills.length === 0 ? <span style={{ color: '#8a7f67' }}>No skills yet.</span> : employee.skills.map((skill) => <SkillChip key={skill.id} label={`${skill.skillName} · ${skill.proficiency}`} />)}
          </div>
        </article>
      ))}
    </div>
  );
}

function SkillsPanel({ skills }: { skills: Skill[] }) {
  return (
    <div style={{ marginTop: 20, display: 'grid', gap: 12 }}>
      {skills.map((skill) => (
        <article key={skill.id} style={{ border: '1px solid #eadfc9', borderRadius: 16, padding: 16, background: '#fcfaf4' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7c6a45' }}>{skill.skillCode} · {skill.category}</div>
              <h3 style={{ margin: '8px 0 4px', color: '#2d2314' }}>{skill.name}</h3>
              <p style={{ margin: 0, color: '#524733' }}>{skill.description || 'No description provided.'}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <StatusBadge value={skill.status} />
              <div style={{ marginTop: 8, color: '#6d6044' }}>{skill.assignedEmployees} employees linked</div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function AssignmentsPanel({ assignments }: { assignments: Assignment[] }) {
  return (
    <div style={{ marginTop: 20, display: 'grid', gap: 16 }}>
      {assignments.map((assignment) => (
        <article key={assignment.id} style={{ border: '1px solid #eadfc9', borderRadius: 16, padding: 16, background: '#fcfaf4' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7c6a45' }}>{assignment.assignmentCode}</div>
              <h3 style={{ margin: '8px 0 4px', color: '#2d2314' }}>{assignment.title}</h3>
              <p style={{ margin: 0, color: '#524733' }}>{assignment.summary}</p>
            </div>
            <StatusBadge value={assignment.status} />
          </div>
          <div style={{ marginTop: 12 }}>
            <strong style={{ color: '#2d2314' }}>Required skills</strong>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {assignment.requirements.length === 0 ? <span style={{ color: '#8a7f67' }}>No requirements defined.</span> : assignment.requirements.map((requirement) => <SkillChip key={requirement.id} label={`${requirement.skillName} · ${requirement.requiredLevel}`} />)}
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <strong style={{ color: '#2d2314' }}>Staffing</strong>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {assignment.staffing.length === 0 ? <span style={{ color: '#8a7f67' }}>No employees assigned yet.</span> : assignment.staffing.map((staff) => <SkillChip key={staff.id} label={`${staff.employeeCode} · ${staff.employeeName}`} />)}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function FormCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={panelStyle}>
      <h2 style={{ marginTop: 0, fontSize: 20, color: '#2d2314' }}>{title}</h2>
      {children}
    </section>
  );
}

function SimpleForm({
  fields,
  submitLabel,
  onSubmit
}: {
  fields: Array<{ label: string; value: string; onChange: (value: string) => void; type?: string }>;
  submitLabel: string;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      style={{ display: 'grid', gap: 10 }}
    >
      {fields.map((field) => (
        <label key={field.label} style={{ display: 'grid', gap: 6, color: '#5e533d' }}>
          <span>{field.label}</span>
          <input type={field.type || 'text'} value={field.value} onChange={(event) => field.onChange(event.target.value)} style={inputStyle} />
        </label>
      ))}
      <button style={primaryButtonStyle}>{submitLabel}</button>
    </form>
  );
}

function SelectForm({
  selects,
  submitLabel,
  onSubmit
}: {
  selects: Array<{ label: string; value: string; onChange: (value: string) => void; options: Array<{ value: string; label: string }> }>;
  submitLabel: string;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      style={{ display: 'grid', gap: 10 }}
    >
      {selects.map((select) => (
        <label key={select.label} style={{ display: 'grid', gap: 6, color: '#5e533d' }}>
          <span>{select.label}</span>
          <select value={select.value} onChange={(event) => select.onChange(event.target.value)} style={inputStyle}>
            <option value="">Select {select.label.toLowerCase()}</option>
            {select.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
      ))}
      <button style={primaryButtonStyle}>{submitLabel}</button>
    </form>
  );
}

function StatusBadge({ value }: { value: string }) {
  return (
    <span style={{
      display: 'inline-flex',
      padding: '6px 10px',
      borderRadius: 999,
      background: value === 'active' || value === 'open' ? '#dcefdc' : value === 'archived' || value === 'retired' ? '#e8ded1' : '#e9eef7',
      color: '#36412f',
      textTransform: 'capitalize',
      fontSize: 13,
      fontWeight: 700
    }}>
      {value}
    </span>
  );
}

function SkillChip({ label }: { label: string }) {
  return (
    <span style={{ display: 'inline-flex', padding: '6px 10px', borderRadius: 999, background: '#efe6d1', color: '#5f533a', fontSize: 13 }}>
      {label}
    </span>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  borderRadius: 12,
  border: '1px solid #d8ccb0',
  padding: '12px 14px',
  fontSize: 14,
  boxSizing: 'border-box',
  background: '#fff'
};

const primaryButtonStyle: React.CSSProperties = {
  borderRadius: 14,
  border: 'none',
  background: '#c06e30',
  color: '#fff',
  padding: '12px 16px',
  fontWeight: 700,
  cursor: 'pointer'
};

const secondaryButtonStyle: React.CSSProperties = {
  borderRadius: 999,
  border: '1px solid #d8ccb0',
  background: 'transparent',
  padding: '10px 14px',
  cursor: 'pointer',
  textTransform: 'capitalize'
};
