import { useForm } from '../../hooks/useForm';
import { schoolApi } from '../../services/schoolApi';
import {
  validateEmail,
  validateFutureDate,
  validatePhone,
  validateRequired,
} from '../../utils/validation';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './CampusVisitForm.css';

const TIME_SLOTS = ['09:30 AM - 11:00 AM', '11:30 AM - 01:00 PM', '02:00 PM - 03:30 PM'];
const PURPOSES = ['Campus Tour', 'Admissions Counselling', 'Principal Appointment'];

const INITIAL_VALUES = {
  visitorName: '',
  phone: '',
  email: '',
  preferredDate: '',
  timeSlot: '',
  purpose: '',
  notes: '',
  website: '',
};

const validateVisit = (values) => {
  const errors = {};
  const nameErr = validateRequired(values.visitorName, 'Visitor name');
  if (nameErr) errors.visitorName = nameErr;
  const phoneErr = validatePhone(values.phone);
  if (phoneErr) errors.phone = phoneErr;
  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;
  const dateErr = validateFutureDate(values.preferredDate, 'Preferred date');
  if (dateErr) errors.preferredDate = dateErr;
  const slotErr = validateRequired(values.timeSlot, 'Time slot');
  if (slotErr) errors.timeSlot = slotErr;
  const purposeErr = validateRequired(values.purpose, 'Purpose of visit');
  if (purposeErr) errors.purpose = purposeErr;
  return errors;
};

export const CampusVisitForm = () => {
  const { values, errors, isSubmitting, submitStatus, handleChange, handleSubmit, resetForm } =
    useForm({
      initialValues: INITIAL_VALUES,
      validate: validateVisit,
      onSubmit: async (formValues) => {
        const res = await schoolApi.scheduleCampusVisit(formValues);
        resetForm();
        return res;
      },
    });

  return (
    <form className="campus-visit-form" onSubmit={handleSubmit} noValidate>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="visit-website">Website</label>
        <input
          id="visit-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="campus-visit-form__grid">
        <FormField
          id="visit-name"
          name="visitorName"
          label="Parent / Visitor Name"
          value={values.visitorName}
          onChange={handleChange}
          error={errors.visitorName}
          required
          maxLength={100}
        />
        <FormField
          id="visit-phone"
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
          id="visit-email"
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
          id="visit-date"
          name="preferredDate"
          label="Preferred Date"
          type="date"
          value={values.preferredDate}
          onChange={handleChange}
          error={errors.preferredDate}
          required
        />
        <FormField
          id="visit-slot"
          name="timeSlot"
          label="Preferred Time Slot"
          type="select"
          options={TIME_SLOTS}
          value={values.timeSlot}
          onChange={handleChange}
          error={errors.timeSlot}
          required
        />
        <FormField
          id="visit-purpose"
          name="purpose"
          label="Appointment Purpose"
          type="select"
          options={PURPOSES}
          value={values.purpose}
          onChange={handleChange}
          error={errors.purpose}
          required
        />
      </div>

      <FormField
        id="visit-notes"
        name="notes"
        label="Additional Notes"
        type="textarea"
        rows={2}
        value={values.notes}
        onChange={handleChange}
        error={errors.notes}
        maxLength={400}
      />

      <StatusAlert type={submitStatus.type} message={submitStatus.message} />

      <div>
        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          Schedule Campus Visit
        </Button>
      </div>
    </form>
  );
};
