import { Lock } from 'lucide-react';
import { ALLOWED_CLASSES } from '../../data/admissionsData';
import { PORTALS_DATA } from '../../data/portalsData';
import { useForm } from '../../hooks/useForm';
import { validateEmail, validatePhone, validateRequired } from '../../utils/validation';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './FeePaymentForm.css';

const INITIAL_VALUES = {
  admissionNumber: '',
  studentName: '',
  className: '',
  feeCategory: '',
  amount: '',
  parentPhone: '',
  receiptEmail: '',
};

const validateFeePayment = (values) => {
  const errors = {};
  const admErr = validateRequired(values.admissionNumber, 'Student Admission / Roll No.');
  if (admErr) errors.admissionNumber = admErr;
  const nameErr = validateRequired(values.studentName, 'Student name');
  if (nameErr) errors.studentName = nameErr;
  const classErr = validateRequired(values.className, 'Class');
  if (classErr) errors.className = classErr;
  const catErr = validateRequired(values.feeCategory, 'Fee category');
  if (catErr) errors.feeCategory = catErr;

  const amt = Number(values.amount);
  if (!values.amount || Number.isNaN(amt) || amt < 500 || amt > 250000) {
    errors.amount = 'Enter a valid fee amount between ₹500 and ₹2,50,000';
  }

  const phoneErr = validatePhone(values.parentPhone);
  if (phoneErr) errors.parentPhone = phoneErr;
  const emailErr = validateEmail(values.receiptEmail);
  if (emailErr) errors.receiptEmail = emailErr;
  return errors;
};

export const FeePaymentForm = () => {
  const { values, errors, isSubmitting, submitStatus, handleChange, handleSubmit } = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateFeePayment,
    cooldownMs: 2000,
    onSubmit: async () => ({
      message:
        'Details verified. Live fee collection and digital receipts are processed securely by the school’s authorized payment gateway and ERP. No card or banking information is collected on this site.',
    }),
  });

  return (
    <form className="fee-form" onSubmit={handleSubmit} noValidate>
      <div className="fee-form__notice">
        <Lock size={18} aria-hidden="true" />
        <p>
          PCI-DSS compliant external payment gateway handoff. Never share card PINs or OTPs.
        </p>
      </div>

      <div className="fee-form__grid">
        <FormField
          id="fee-admissionNumber"
          name="admissionNumber"
          label="Student Admission / Roll Number"
          placeholder="e.g. RIS-2024-1042"
          value={values.admissionNumber}
          onChange={handleChange}
          error={errors.admissionNumber}
          required
          maxLength={30}
        />
        <FormField
          id="fee-studentName"
          name="studentName"
          label="Student Full Name"
          value={values.studentName}
          onChange={handleChange}
          error={errors.studentName}
          required
          maxLength={100}
        />
        <FormField
          id="fee-className"
          name="className"
          label="Class"
          type="select"
          options={ALLOWED_CLASSES}
          value={values.className}
          onChange={handleChange}
          error={errors.className}
          required
        />
        <FormField
          id="fee-category"
          name="feeCategory"
          label="Fee Head"
          type="select"
          options={PORTALS_DATA.feeCategories}
          value={values.feeCategory}
          onChange={handleChange}
          error={errors.feeCategory}
          required
        />
        <FormField
          id="fee-amount"
          name="amount"
          label="Amount (INR)"
          type="number"
          min="500"
          max="250000"
          placeholder="e.g. 22000"
          value={values.amount}
          onChange={handleChange}
          error={errors.amount}
          required
        />
        <FormField
          id="fee-phone"
          name="parentPhone"
          label="Parent Mobile Number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={values.parentPhone}
          onChange={handleChange}
          error={errors.parentPhone}
          required
        />
        <FormField
          id="fee-email"
          name="receiptEmail"
          label="Receipt Email Address"
          type="email"
          value={values.receiptEmail}
          onChange={handleChange}
          error={errors.receiptEmail}
          required
          maxLength={120}
        />
      </div>

      <StatusAlert
        type={submitStatus.type === 'success' ? 'info' : submitStatus.type}
        message={submitStatus.message}
      />

      <div>
        <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
          Proceed to Authorised Fee Gateway
        </Button>
      </div>
    </form>
  );
};
