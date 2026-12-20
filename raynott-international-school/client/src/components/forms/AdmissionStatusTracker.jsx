import { useForm } from '../../hooks/useForm';
import { schoolApi } from '../../services/schoolApi';
import { formatDisplayDate } from '../../utils/formatters';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './AdmissionStatusTracker.css';

const APP_NUM_PATTERN = /^RIS-\d{4}-\d{6}$/i;

const validateTracker = (values) => {
  const clean = (values.applicationNumber || '').trim();
  if (!clean) return { applicationNumber: 'Enter your application number' };
  if (!APP_NUM_PATTERN.test(clean)) {
    return { applicationNumber: 'Expected format: RIS-2027-000101' };
  }
  return {};
};

export const AdmissionStatusTracker = () => {
  const { values, errors, isSubmitting, submitStatus, handleChange, handleSubmit } = useForm({
    initialValues: { applicationNumber: '' },
    validate: validateTracker,
    cooldownMs: 1000,
    onSubmit: async (formValues) => {
      return schoolApi.getAdmissionStatus(formValues.applicationNumber);
    },
  });

  return (
    <form className="status-tracker" onSubmit={handleSubmit} noValidate>
      <FormField
        id="tracker-application-number"
        name="applicationNumber"
        label="Application Number"
        placeholder="e.g. RIS-2027-000101"
        value={values.applicationNumber}
        onChange={handleChange}
        error={errors.applicationNumber}
        required
        maxLength={24}
        helperText="For privacy, only the current application stage is displayed."
      />

      <Button type="submit" variant="secondary" isLoading={isSubmitting}>
        Check Status
      </Button>

      <StatusAlert type={submitStatus.type} message={submitStatus.message}>
        {submitStatus.data?.status && (
          <p className="status-tracker__result">
            Application <strong>{submitStatus.data.applicationNumber}</strong> &mdash; Current
            Status: <strong>{submitStatus.data.status}</strong> (Updated{' '}
            {formatDisplayDate(submitStatus.data.updatedAt)})
          </p>
        )}
      </StatusAlert>
    </form>
  );
};
