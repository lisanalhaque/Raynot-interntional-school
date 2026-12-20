import { Download, LogOut, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { FormField } from '../components/common/FormField';
import { PageHero } from '../components/common/PageHero';
import { StatusAlert } from '../components/common/StatusAlert';
import { Tabs } from '../components/common/Tabs';
import { useAuth } from '../hooks/useAuth';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useForm } from '../hooks/useForm';
import { schoolApi } from '../services/schoolApi';
import { formatDisplayDate } from '../utils/formatters';
import { validateEmail, validateRequired, validateStrongPassword } from '../utils/validation';
import './AdminDashboardPage.css';

const ADMISSION_STATUS_OPTIONS = [
  'Received',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Approved',
  'Waitlisted',
];

const USER_ROLE_OPTIONS = [
  { value: 'staff', label: 'Staff' },
  { value: 'admin', label: 'Admin' },
  { value: 'parent', label: 'Parent' },
  { value: 'student', label: 'Student' },
];

const validateAdminCreateUser = (values) => {
  const errors = {};
  const nameErr = validateRequired(values.name, 'Full name');
  if (nameErr) errors.name = nameErr;
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  if (!values.role) errors.role = 'Role is required';
  const passErr = validateStrongPassword(values.password);
  if (passErr) errors.password = passErr;
  return errors;
};

export default function AdminDashboardPage() {
  useDocumentMeta({
    title: 'Admin Dashboard',
    description: 'Role-protected administration dashboard for Raynott International School.',
    path: '/admin/dashboard',
  });

  const { user, token, logout } = useAuth();
  const [counts, setCounts] = useState(null);
  const [admissions, setAdmissions] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [visits, setVisits] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [careers, setCareers] = useState([]);
  const [users, setUsers] = useState([]);
  const [statusEdits, setStatusEdits] = useState({});
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState({ type: '', message: '' });

  const loadAll = useCallback(async () => {
    setLoading(true);
    setBanner({ type: '', message: '' });
    try {
      const [dashRes, admRes, enqRes, visRes, conRes, carRes, usrRes] = await Promise.all([
        schoolApi.getAdminDashboard(token),
        schoolApi.getAdminAdmissions(token),
        schoolApi.getAdminEnquiries(token),
        schoolApi.getAdminCampusVisits(token),
        schoolApi.getAdminContactMessages(token),
        schoolApi.getAdminCareers(token),
        schoolApi.getAdminUsers(token),
      ]);

      setCounts(dashRes.data?.counts || null);
      const admList = admRes.data || [];
      setAdmissions(admList);
      setStatusEdits(
        Object.fromEntries(admList.map((item) => [item._id, item.status]))
      );
      setEnquiries(enqRes.data || []);
      setVisits(visRes.data || []);
      setContacts(conRes.data || []);
      setCareers(carRes.data || []);
      setUsers(usrRes.data || []);
    } catch (err) {
      setBanner({ type: 'error', message: err.message || 'Unable to load admin records.' });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleStatusUpdate = async (id) => {
    const nextStatus = statusEdits[id];
    if (!nextStatus) return;
    try {
      const res = await schoolApi.updateAdminAdmissionStatus(token, id, nextStatus);
      setAdmissions((prev) =>
        prev.map((item) => (item._id === id ? res.data : item))
      );
      setBanner({ type: 'success', message: `Updated application status to "${nextStatus}".` });
    } catch (err) {
      setBanner({ type: 'error', message: err.message || 'Failed to update status.' });
    }
  };

  const handleDownloadDocument = async (admissionId, docKey, fallbackName) => {
    try {
      const blob = await schoolApi.downloadAdminDocument(token, admissionId, docKey);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fallbackName || `${docKey}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setBanner({ type: 'error', message: err.message || 'Document download failed.' });
    }
  };

  const {
    values: userFormValues,
    errors: userFormErrors,
    isSubmitting: creatingUser,
    submitStatus: createUserStatus,
    handleChange: handleUserFormChange,
    handleSubmit: handleCreateUserSubmit,
    resetForm: resetUserForm,
  } = useForm({
    initialValues: { name: '', email: '', role: 'staff', portalId: '', password: '' },
    validate: validateAdminCreateUser,
    cooldownMs: 1000,
    onSubmit: async (formValues) => {
      const res = await schoolApi.createAdminUser(token, formValues);
      resetUserForm();
      await loadAll();
      return res;
    },
  });

  const tabItems = [
    {
      id: 'admissions',
      label: `Admissions (${admissions.length})`,
      content: (
        <div className="admin-list">
          {admissions.length === 0 ? (
            <p className="text-muted">No online admission applications submitted yet.</p>
          ) : (
            admissions.map((item) => (
              <Card key={item._id} variant="accent" className="admin-record">
                <div className="admin-record__top">
                  <div>
                    <span className="badge badge--navy">{item.applicationNumber}</span>
                    <h3 className="admin-record__title">
                      {item.student?.fullName} &mdash; {item.student?.classApplyingFor}
                    </h3>
                    <p className="text-muted admin-record__sub">
                      Submitted {formatDisplayDate(item.createdAt)} | DOB:{' '}
                      {formatDisplayDate(item.student?.dateOfBirth)} | Blood Group:{' '}
                      {item.student?.bloodGroup}
                    </p>
                  </div>

                  <div className="admin-record__status-box">
                    <label htmlFor={`status-${item._id}`} className="sr-only">
                      Status for {item.applicationNumber}
                    </label>
                    <select
                      id={`status-${item._id}`}
                      className="admin-record__select"
                      value={statusEdits[item._id] || item.status}
                      onChange={(e) =>
                        setStatusEdits((prev) => ({ ...prev, [item._id]: e.target.value }))
                      }
                    >
                      {ADMISSION_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <Button
                      type="button"
                      size="sm"
                      variant="primary"
                      onClick={() => handleStatusUpdate(item._id)}
                    >
                      Update
                    </Button>
                  </div>
                </div>

                <div className="grid grid--2 admin-record__details">
                  <div>
                    <p>
                      <strong>Parents:</strong> {item.parent?.fatherName} &amp;{' '}
                      {item.parent?.motherName} ({item.parent?.occupation})
                    </p>
                    <p>
                      <strong>Contact:</strong> {item.parent?.phone} | {item.parent?.email}
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>Address:</strong> {item.address?.fullAddress}, {item.address?.city},{' '}
                      {item.address?.state} – {item.address?.pinCode}
                    </p>
                    <div className="cluster">
                      {['birthCertificate', 'marksCard', 'studentPhoto'].map((docKey) => {
                        const doc = item.documents?.[docKey];
                        if (!doc?.storedName) return null;
                        return (
                          <Button
                            key={docKey}
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleDownloadDocument(item._id, docKey, doc.storedName)
                            }
                          >
                            <Download size={14} aria-hidden="true" /> {docKey}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      ),
    },
    {
      id: 'enquiries',
      label: `Enquiries (${enquiries.length})`,
      content: (
        <div className="admin-list">
          {enquiries.length === 0 ? (
            <p className="text-muted">No admission enquiries received yet.</p>
          ) : (
            enquiries.map((item) => (
              <Card key={item._id} variant="accent" className="admin-record">
                <div className="admin-record__top">
                  <h3 className="admin-record__title">
                    {item.studentName} ({item.classApplyingFor})
                  </h3>
                  <span className="badge">{formatDisplayDate(item.createdAt)}</span>
                </div>
                <p>
                  <strong>Parent:</strong> {item.parentName} | <strong>Phone:</strong> {item.phone}{' '}
                  | <strong>Email:</strong> {item.email}
                </p>
                {item.message && <p className="text-muted">{item.message}</p>}
              </Card>
            ))
          )}
        </div>
      ),
    },
    {
      id: 'visits',
      label: `Campus Visits (${visits.length})`,
      content: (
        <div className="admin-list">
          {visits.length === 0 ? (
            <p className="text-muted">No campus visits scheduled yet.</p>
          ) : (
            visits.map((item) => (
              <Card key={item._id} variant="accent" className="admin-record">
                <div className="admin-record__top">
                  <h3 className="admin-record__title">{item.visitorName}</h3>
                  <span className="badge badge--navy">{item.purpose}</span>
                </div>
                <p>
                  <strong>Date &amp; Slot:</strong> {formatDisplayDate(item.preferredDate)} (
                  {item.timeSlot})
                </p>
                <p>
                  <strong>Contact:</strong> {item.phone} | {item.email}
                </p>
                {item.notes && <p className="text-muted">{item.notes}</p>}
              </Card>
            ))
          )}
        </div>
      ),
    },
    {
      id: 'contacts',
      label: `Contact Messages (${contacts.length})`,
      content: (
        <div className="admin-list">
          {contacts.length === 0 ? (
            <p className="text-muted">No contact messages yet.</p>
          ) : (
            contacts.map((item) => (
              <Card key={item._id} variant="accent" className="admin-record">
                <div className="admin-record__top">
                  <h3 className="admin-record__title">{item.subject}</h3>
                  <span className="badge">{formatDisplayDate(item.createdAt)}</span>
                </div>
                <p>
                  <strong>From:</strong> {item.name} ({item.phone} | {item.email})
                </p>
                <p className="text-muted">{item.message}</p>
              </Card>
            ))
          )}
        </div>
      ),
    },
    {
      id: 'careers',
      label: `Careers (${careers.length})`,
      content: (
        <div className="admin-list">
          {careers.length === 0 ? (
            <p className="text-muted">No career applications submitted yet.</p>
          ) : (
            careers.map((item) => (
              <Card key={item._id} variant="accent" className="admin-record">
                <div className="admin-record__top">
                  <h3 className="admin-record__title">
                    {item.fullName} &mdash; {item.position}
                  </h3>
                  <span className="badge badge--navy">{item.experienceYears} yrs</span>
                </div>
                <p>
                  <strong>Qualification:</strong> {item.qualification} | <strong>Contact:</strong>{' '}
                  {item.phone} | {item.email}
                </p>
                {item.coverNote && <p className="text-muted">{item.coverNote}</p>}
              </Card>
            ))
          )}
        </div>
      ),
    },
    {
      id: 'users',
      label: `Users & Roles (${users.length})`,
      content: (
        <div className="stack-lg">
          <form className="admin-create-user" onSubmit={handleCreateUserSubmit} noValidate>
            <h3>Provision Staff, Admin, Parent, or Student Account</h3>
            <div className="admin-create-user__grid">
              <FormField
                id="admin-usr-name"
                name="name"
                label="Full Name"
                value={userFormValues.name}
                onChange={handleUserFormChange}
                error={userFormErrors.name}
                required
                maxLength={100}
              />
              <FormField
                id="admin-usr-email"
                name="email"
                label="Email Address"
                type="email"
                value={userFormValues.email}
                onChange={handleUserFormChange}
                error={userFormErrors.email}
                required
                maxLength={120}
              />
              <FormField
                id="admin-usr-role"
                name="role"
                label="Role"
                type="select"
                options={USER_ROLE_OPTIONS}
                value={userFormValues.role}
                onChange={handleUserFormChange}
                error={userFormErrors.role}
                required
              />
              <FormField
                id="admin-usr-portalId"
                name="portalId"
                label="Employee / Portal ID (Optional)"
                value={userFormValues.portalId}
                onChange={handleUserFormChange}
                error={userFormErrors.portalId}
                maxLength={30}
              />
              <FormField
                id="admin-usr-password"
                name="password"
                label="Strong Password"
                type="password"
                value={userFormValues.password}
                onChange={handleUserFormChange}
                error={userFormErrors.password}
                required
                helperText="10+ chars with uppercase, lowercase, number, and symbol."
                maxLength={72}
              />
            </div>

            <StatusAlert type={createUserStatus.type} message={createUserStatus.message} />

            <div>
              <Button type="submit" variant="primary" isLoading={creatingUser}>
                Create User Account
              </Button>
            </div>
          </form>

          <div className="grid grid--3">
            {users.map((u) => (
              <Card key={u._id} variant="accent">
                <div className="admin-record__top">
                  <span className="badge badge--navy">{u.role}</span>
                  <span className="text-muted">{u.isActive ? 'Active' : 'Inactive'}</span>
                </div>
                <h4 className="admin-user-name">{u.name}</h4>
                <p className="text-muted admin-record__sub">{u.email}</p>
              </Card>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="admin-dashboard-page">
      <PageHero
        eyebrow="Administration & RBAC"
        title="School Admin Dashboard"
        subtitle={`Signed in as ${user?.name || 'Administrator'} (${user?.email || ''}). View and manage all admissions, enquiries, campus visits, messages, and user roles.`}
      >
        <Button type="button" variant="primary" onClick={loadAll} disabled={loading}>
          <RefreshCw size={16} aria-hidden="true" /> Refresh Records
        </Button>
        <Button type="button" variant="outline-light" onClick={logout}>
          <LogOut size={16} aria-hidden="true" /> Sign Out
        </Button>
      </PageHero>

      <section className="section">
        <div className="container stack-lg">
          <StatusAlert type={banner.type} message={banner.message} />

          {counts && (
            <div className="admin-stats-grid">
              <Card variant="navy">
                <p className="admin-stat__num">{counts.admissions}</p>
                <p className="admin-stat__label">Admissions</p>
              </Card>
              <Card variant="accent">
                <p className="admin-stat__num">{counts.enquiries}</p>
                <p className="admin-stat__label">Enquiries</p>
              </Card>
              <Card variant="accent">
                <p className="admin-stat__num">{counts.campusVisits}</p>
                <p className="admin-stat__label">Campus Visits</p>
              </Card>
              <Card variant="accent">
                <p className="admin-stat__num">{counts.contactMessages}</p>
                <p className="admin-stat__label">Messages</p>
              </Card>
              <Card variant="accent">
                <p className="admin-stat__num">{counts.careerApplications}</p>
                <p className="admin-stat__label">Career Apps</p>
              </Card>
            </div>
          )}

          {loading ? (
            <p className="text-muted" aria-live="polite">
              Loading submitted records...
            </p>
          ) : (
            <Tabs items={tabItems} initialId="admissions" />
          )}
        </div>
      </section>
    </div>
  );
}
