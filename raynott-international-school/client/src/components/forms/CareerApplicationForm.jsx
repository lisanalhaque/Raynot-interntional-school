import { CAMPUS_DATA } from '../../data/campusData';
import { useForm } from '../../hooks/useForm';
import { schoolApi } from '../../services/schoolApi';
import {
  validateEmail,
  validatePhone,
  validateRequired,
  validateUploadFile,
} from '../../utils/validation';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './CareerApplicationForm.css';

const POSITIONS = CAMPUS_DATA.careerOpenings.map((job) => job.title);

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  position: '',
  qualification: '',
  experienceYears: '',
  coverNote: '',
  resume: null,
  website: '',
};

const validateCareer = (values) => {
  const errors = {};
  const nameErr = validateRequired(values.fullName, 'Full name');
  if (nameErr) errors.fullName = nameErr;
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  const phoneErr = validatePhone(values.phone);
  if (phoneErr) errors.phone = phoneErr;
  const posErr = validateRequired(values.position, 'Position');
  if (posErr) errors.position = posErr;
  const qualErr = validateRequired(values.qualification, 'Highest qualification');
  if (qualErr) errors.qualification = qualErr;

  const exp = Number(values.experienceYears);
  if (values.experienceYears === '' || Number.isNaN(exp) || exp < 0 || exp > 50) {
    errors.experienceYears = 'Enter valid years of experience (0–50)';
  }

  const resumeErr = validateUploadFile(values.resume, { required: false, label: 'Resume' });
  if (resumeErr) errors.resume = resumeErr;
  return errors;
};

export const CareerApplicationForm = () => {
  const { values, errors, isSubmitting, submitStatus, handleChange, handleSubmit, resetForm } =
    useForm({
      initialValues: INITIAL_VALUES,
      validate: validateCareer,
      onSubmit: async (formValues) => {
        const payload = new FormData();
        ['fullName', 'email', 'phone', 'position', 'qualification', 'experienceYears', 'coverNote', 'website'].forEach(
          (key) => payload.append(key, formValues[key] ?? '')
        );
        if (formValues.resume) {
          payload.append('resume', formValues.resume);
        }
        const res = await schoolApi.submitCareerApplication(payload);
        resetForm();
        return res;
      },
    });

  return (
    <form className="career-form" onSubmit={handleSubmit} noValidate>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="career-website">Website</label>
        <input
          id="career-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="career-form__grid">
        <FormField
          id="career-fullName"
          name="fullName"
          label="Full Name"
          value={values.fullName}
          onChange={handleChange}
          error={errors.fullName}
          required
          maxLength={100}
        />
        <FormField
          id="career-email"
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
          id="career-phone"
          name="phone"
          label="Mobile Number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
          required
        />
        <FormField
          id="career-position"
          name="position"
          label="Position Applying For"
          type="select"
          options={POSITIONS}
          value={values.position}
          onChange={handleChange}
          error={errors.position}
          required
        />
        <FormField
          id="career-qualification"
          name="qualification"
          label="Highest Qualification"
          placeholder="e.g. M.Sc., B.Ed."
          value={values.qualification}
          onChange={handleChange}
          error={errors.qualification}
          required
          maxLength={120}
        />
        <FormField
          id="career-experience"
          name="experienceYears"
          label="Teaching / Relevant Experience (Years)"
          type="number"
          min="0"
          max="50"
          value={values.experienceYears}
          onChange={handleChange}
          error={errors.experienceYears}
          required
        />
      </div>

      <FormField
        id="career-resume"
        name="resume"
        label="Upload CV / Resume (Optional)"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        onChange={handleChange}
        error={errors.resume}
        helperText={
          values.resume ? `Selected: ${values.resume.name}` : 'PDF or image up to 2 MB'
        }
      />

      <FormField
        id="career-coverNote"
        name="coverNote"
        label="Brief Statement of Purpose"
        type="textarea"
        rows={3}
        value={values.coverNote}
        onChange={handleChange}
        error={errors.coverNote}
        maxLength={800}
      />

      <StatusAlert type={submitStatus.type} message={submitStatus.message} />

      <div>
        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          Submit Career Application
        </Button>
      </div>
    </form>
  );
};
