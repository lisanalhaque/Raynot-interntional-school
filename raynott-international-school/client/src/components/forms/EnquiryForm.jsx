import { ALLOWED_CLASSES } from '../../data/admissionsData';
import { useForm } from '../../hooks/useForm';
import { schoolApi } from '../../services/schoolApi';
import { validateEmail, validatePhone, validateRequired } from '../../utils/validation';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './EnquiryForm.css';

const INITIAL_VALUES = {
  parentName: '',
  studentName: '',
  classApplyingFor: '',
  phone: '',
  email: '',
  message: '',
  website: '',
};

const validateEnquiry = (values) => {
  const errors = {};
  const parentErr = validateRequired(values.parentName, 'Parent name');
  if (parentErr) errors.parentName = parentErr;
  const studentErr = validateRequired(values.studentName, 'Student name');
  if (studentErr) errors.studentName = studentErr;
  const classErr = validateRequired(values.classApplyingFor, 'Class applying for');
  if (classErr) errors.classApplyingFor = classErr;
  const phoneErr = validatePhone(values.phone);
  if (phoneErr) errors.phone = phoneErr;
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  return errors;
};

export const EnquiryForm = () => {
  const { values, errors, isSubmitting, submitStatus, handleChange, handleSubmit, resetForm } =
    useForm({
      initialValues: INITIAL_VALUES,
      validate: validateEnquiry,
      onSubmit: async (formValues) => {
        const res = await schoolApi.submitEnquiry(formValues);
        resetForm();
        return res;
      },
    });

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="enquiry-form__grid">
        <FormField
          id="enquiry-parent-name"
          name="parentName"
          label="Parent / Guardian Name"
          value={values.parentName}
          onChange={handleChange}
          error={errors.parentName}
          required
          autoComplete="name"
          maxLength={100}
        />

        <FormField
          id="enquiry-student-name"
          name="studentName"
          label="Student Name"
          value={values.studentName}
          onChange={handleChange}
          error={errors.studentName}
          required
          maxLength={100}
        />

        <FormField
          id="enquiry-class"
          name="classApplyingFor"
          label="Class Applying For"
          type="select"
          options={ALLOWED_CLASSES}
          value={values.classApplyingFor}
          onChange={handleChange}
          error={errors.classApplyingFor}
          required
        />

        <FormField
          id="enquiry-phone"
          name="phone"
          label="Mobile Number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="10-digit mobile number"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
          required
          autoComplete="tel"
        />

        <FormField
          id="enquiry-email"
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
      </div>

      <FormField
        id="enquiry-message"
        name="message"
        label="Questions or Notes"
        type="textarea"
        rows={3}
        maxLength={600}
        placeholder="Share preferred stream, transport route, or questions..."
        value={values.message}
        onChange={handleChange}
        error={errors.message}
      />

      <StatusAlert type={submitStatus.type} message={submitStatus.message} />

      <div className="enquiry-form__actions">
        <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
          Submit Admission Enquiry
        </Button>
      </div>
    </form>
  );
};
