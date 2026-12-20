import { useForm } from '../../hooks/useForm';
import { schoolApi } from '../../services/schoolApi';
import { validateEmail, validatePhone, validateRequired } from '../../utils/validation';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './ContactForm.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '',
};

const validateContact = (values) => {
  const errors = {};
  const nameErr = validateRequired(values.name, 'Full name');
  if (nameErr) errors.name = nameErr;
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  const phoneErr = validatePhone(values.phone);
  if (phoneErr) errors.phone = phoneErr;
  const subjectErr = validateRequired(values.subject, 'Subject');
  if (subjectErr) errors.subject = subjectErr;
  const msgTrimmed = (values.message || '').trim();
  if (msgTrimmed.length < 10) errors.message = 'Message must be at least 10 characters';
  return errors;
};

export const ContactForm = () => {
  const { values, errors, isSubmitting, submitStatus, handleChange, handleSubmit, resetForm } =
    useForm({
      initialValues: INITIAL_VALUES,
      validate: validateContact,
      onSubmit: async (formValues) => {
        const res = await schoolApi.submitContact(formValues);
        resetForm();
        return res;
      },
    });

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="contact-form__grid">
        <FormField
          id="contact-name"
          name="name"
          label="Your Name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          required
          autoComplete="name"
          maxLength={100}
        />
        <FormField
          id="contact-phone"
          name="phone"
          label="Mobile Number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
          required
          autoComplete="tel"
        />
        <FormField
          id="contact-email"
          name="email"
          label="Email Address"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          required
          autoComplete="email"
          maxLength={120}
        />
        <FormField
          id="contact-subject"
          name="subject"
          label="Subject"
          value={values.subject}
          onChange={handleChange}
          error={errors.subject}
          required
          maxLength={120}
        />
      </div>

      <FormField
        id="contact-message"
        name="message"
        label="Message"
        type="textarea"
        rows={4}
        value={values.message}
        onChange={handleChange}
        error={errors.message}
        required
        maxLength={1000}
      />

      <StatusAlert type={submitStatus.type} message={submitStatus.message} />

      <div>
        <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
          Send Message
        </Button>
      </div>
    </form>
  );
};
