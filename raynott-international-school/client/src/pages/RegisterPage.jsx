import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { FormField } from '../components/common/FormField';
import { PageHero } from '../components/common/PageHero';
import { StatusAlert } from '../components/common/StatusAlert';
import { useAuth } from '../hooks/useAuth';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useForm } from '../hooks/useForm';
import { validateEmail, validateRequired, validateStrongPassword } from '../utils/validation';
import './RegisterPage.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  role: 'parent',
  portalId: '',
  password: '',
  confirmPassword: '',
  website: '',
};

const validateRegister = (values) => {
  const errors = {};
  const nameErr = validateRequired(values.name, 'Full name');
  if (nameErr) errors.name = nameErr;
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  if (!['parent', 'student'].includes(values.role)) {
    errors.role = 'Choose Parent or Student';
  }
  const passErr = validateStrongPassword(values.password);
  if (passErr) errors.password = passErr;
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match';
  }
  return errors;
};

export default function RegisterPage() {
  useDocumentMeta({
    title: 'Create Portal Account',
    description: 'Register a Parent or Student portal account for Raynott International School.',
    path: '/register',
  });

  const { register } = useAuth();
  const navigate = useNavigate();

  const { values, errors, isSubmitting, submitStatus, handleChange, handleSubmit, setFieldValue } =
    useForm({
      initialValues: INITIAL_VALUES,
      validate: validateRegister,
      cooldownMs: 1500,
      onSubmit: async (formValues) => {
        try {
          const user = await register({
            name: formValues.name,
            email: formValues.email,
            role: formValues.role,
            portalId: formValues.portalId,
            password: formValues.password,
            website: formValues.website,
          });
          setFieldValue('password', '');
          setFieldValue('confirmPassword', '');
          navigate(user?.role === 'student' ? '/student-corner' : '/parent-corner', {
            replace: true,
          });
          return { message: 'Account created and signed in.' };
        } catch (err) {
          setFieldValue('password', '');
          setFieldValue('confirmPassword', '');
          throw err;
        }
      },
    });

  return (
    <div className="register-page">
      <PageHero
        eyebrow="School ERP Portal"
        title="Create Parent or Student Account"
        subtitle="Self-registration is available for Parents and Students. Staff and Admin accounts are provisioned by the School Administrator."
      />

      <section className="section">
        <div className="container">
          <form className="register-form" onSubmit={handleSubmit} noValidate>
            <div className="honeypot-field" aria-hidden="true">
              <label htmlFor="register-website">Website</label>
              <input
                id="register-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={handleChange}
              />
            </div>

            <div className="register-form__grid">
              <FormField
                id="reg-name"
                name="name"
                label="Full Name"
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                required
                maxLength={100}
              />
              <FormField
                id="reg-email"
                name="email"
                label="Email Address"
                type="email"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                required
                maxLength={120}
              />
              <FormField
                id="reg-role"
                name="role"
                label="Account Role"
                type="select"
                options={[
                  { value: 'parent', label: 'Parent' },
                  { value: 'student', label: 'Student' },
                ]}
                value={values.role}
                onChange={handleChange}
                error={errors.role}
                required
              />
              <FormField
                id="reg-portalId"
                name="portalId"
                label="Admission / Family ID (Optional)"
                placeholder="e.g. PAR-2026-1024"
                value={values.portalId}
                onChange={handleChange}
                error={errors.portalId}
                maxLength={30}
              />
              <FormField
                id="reg-password"
                name="password"
                label="Password"
                type="password"
                value={values.password}
                onChange={handleChange}
                error={errors.password}
                required
                autoComplete="new-password"
                helperText="10+ chars with uppercase, lowercase, number, and special symbol."
                maxLength={72}
              />
              <FormField
                id="reg-confirm"
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                value={values.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                required
                autoComplete="new-password"
                maxLength={72}
              />
            </div>

            <StatusAlert type={submitStatus.type} message={submitStatus.message} />

            <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
              Register Account
            </Button>

            <p className="register-form__login-link">
              Already registered? <Link to="/login/parent">Parent Login</Link> or{' '}
              <Link to="/login/student">Student Login</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
