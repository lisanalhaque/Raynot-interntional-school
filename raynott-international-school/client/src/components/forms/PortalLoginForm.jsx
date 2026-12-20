import { ShieldCheck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useForm } from '../../hooks/useForm';
import { validateEmail } from '../../utils/validation';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './PortalLoginForm.css';

const ROLE_REDIRECTS = {
  admin: '/admin/dashboard',
  staff: '/staff-portal',
  parent: '/parent-corner',
  student: '/student-corner',
};

const validateLogin = (values) => {
  const errors = {};
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  if (!values.password) {
    errors.password = 'Password is required';
  }
  return errors;
};

export const PortalLoginForm = ({ role = 'parent', roleLabel, emailPlaceholder }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    values,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleSubmit,
    setFieldValue,
  } = useForm({
    initialValues: { email: '', password: '' },
    validate: validateLogin,
    cooldownMs: 1000,
    onSubmit: async (formValues) => {
      try {
        const user = await login({
          email: formValues.email,
          password: formValues.password,
          expectedRole: role,
        });
        setFieldValue('password', '');
        const redirectTarget =
          location.state?.from?.pathname || ROLE_REDIRECTS[user?.role] || '/';
        navigate(redirectTarget, { replace: true });
        return { message: `Signed in as ${user?.name || roleLabel}.` };
      } catch (err) {
        setFieldValue('password', '');
        throw err;
      }
    },
  });

  return (
    <form className="portal-login-form" onSubmit={handleSubmit} noValidate>
      <div className="portal-login-form__notice">
        <ShieldCheck size={20} aria-hidden="true" />
        <p>
          JWT-Secured {roleLabel} Authentication &mdash; Sign in with your registered email and
          password.
        </p>
      </div>

      <FormField
        id={`login-${role}-email`}
        name="email"
        label="Email Address"
        type="email"
        placeholder={emailPlaceholder}
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        required
        autoComplete="email"
        maxLength={120}
      />

      <FormField
        id={`login-${role}-password`}
        name="password"
        label="Password"
        type="password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        required
        autoComplete="current-password"
        maxLength={72}
      />

      <StatusAlert type={submitStatus.type} message={submitStatus.message} />

      <Button type="submit" variant="secondary" size="lg" isLoading={isSubmitting}>
        Sign In to {roleLabel} Portal
      </Button>

      {(role === 'parent' || role === 'student') && (
        <p className="portal-login-form__register">
          New parent or student? <Link to="/register">Create a Portal Account</Link>
        </p>
      )}
    </form>
  );
};
