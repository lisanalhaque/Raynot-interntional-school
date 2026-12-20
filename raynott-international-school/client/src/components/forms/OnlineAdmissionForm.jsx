import { useState } from 'react';
import { ALLOWED_CLASSES } from '../../data/admissionsData';
import { useForm } from '../../hooks/useForm';
import { schoolApi } from '../../services/schoolApi';
import {
  validateDobForClass,
  validateEmail,
  validatePhone,
  validatePinCode,
  validateRequired,
  validateUploadFile,
} from '../../utils/validation';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { StatusAlert } from '../common/StatusAlert';
import './OnlineAdmissionForm.css';

const STEPS = ['Student Details', 'Parent / Guardian', 'Address', 'Documents', 'Review & Submit'];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const GENDERS = ['Female', 'Male', 'Other'];

const INITIAL_VALUES = {
  fullName: '',
  dateOfBirth: '',
  gender: '',
  classApplyingFor: '',
  previousSchool: '',
  bloodGroup: '',
  fatherName: '',
  motherName: '',
  occupation: '',
  phone: '',
  email: '',
  fullAddress: '',
  city: '',
  state: '',
  pinCode: '',
  birthCertificate: null,
  marksCard: null,
  studentPhoto: null,
  website: '',
};

const STEP_FIELDS = [
  ['fullName', 'dateOfBirth', 'gender', 'classApplyingFor', 'bloodGroup'],
  ['fatherName', 'motherName', 'occupation', 'phone', 'email'],
  ['fullAddress', 'city', 'state', 'pinCode'],
  ['birthCertificate', 'marksCard', 'studentPhoto'],
];

const validateAdmissionForm = (values) => {
  const errors = {};
  const nameErr = validateRequired(values.fullName, 'Student full name');
  if (nameErr) errors.fullName = nameErr;

  const classErr = validateRequired(values.classApplyingFor, 'Class applying for');
  if (classErr) errors.classApplyingFor = classErr;

  const dobErr = validateDobForClass(values.dateOfBirth, values.classApplyingFor);
  if (dobErr) errors.dateOfBirth = dobErr;

  const genderErr = validateRequired(values.gender, 'Gender');
  if (genderErr) errors.gender = genderErr;

  const bloodErr = validateRequired(values.bloodGroup, 'Blood group');
  if (bloodErr) errors.bloodGroup = bloodErr;

  const fatherErr = validateRequired(values.fatherName, "Father's name");
  if (fatherErr) errors.fatherName = fatherErr;

  const motherErr = validateRequired(values.motherName, "Mother's name");
  if (motherErr) errors.motherName = motherErr;

  const occErr = validateRequired(values.occupation, 'Parent occupation');
  if (occErr) errors.occupation = occErr;

  const phoneErr = validatePhone(values.phone);
  if (phoneErr) errors.phone = phoneErr;

  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;

  const addrErr = validateRequired(values.fullAddress, 'Full address');
  if (addrErr) errors.fullAddress = addrErr;

  const cityErr = validateRequired(values.city, 'City');
  if (cityErr) errors.city = cityErr;

  const stateErr = validateRequired(values.state, 'State');
  if (stateErr) errors.state = stateErr;

  const pinErr = validatePinCode(values.pinCode);
  if (pinErr) errors.pinCode = pinErr;

  const birthCertErr = validateUploadFile(values.birthCertificate, {
    required: true,
    label: 'Birth certificate',
  });
  if (birthCertErr) errors.birthCertificate = birthCertErr;

  const marksErr = validateUploadFile(values.marksCard, {
    required: false,
    label: 'Previous marks card',
  });
  if (marksErr) errors.marksCard = marksErr;

  const photoErr = validateUploadFile(values.studentPhoto, {
    required: true,
    label: 'Student photograph',
  });
  if (photoErr) errors.studentPhoto = photoErr;

  return errors;
};

export const OnlineAdmissionForm = () => {
  const [step, setStep] = useState(0);

  const {
    values,
    errors,
    isSubmitting,
    submitStatus,
    setSubmitStatus,
    handleChange,
    validateFields,
    handleSubmit,
    resetForm,
  } = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateAdmissionForm,
    onSubmit: async (formValues) => {
      const payload = new FormData();
      const textFields = [
        'fullName',
        'dateOfBirth',
        'gender',
        'classApplyingFor',
        'previousSchool',
        'bloodGroup',
        'fatherName',
        'motherName',
        'occupation',
        'phone',
        'email',
        'fullAddress',
        'city',
        'state',
        'pinCode',
        'website',
      ];
      textFields.forEach((key) => payload.append(key, formValues[key] || ''));
      if (formValues.birthCertificate) {
        payload.append('birthCertificate', formValues.birthCertificate);
      }
      if (formValues.marksCard) {
        payload.append('marksCard', formValues.marksCard);
      }
      if (formValues.studentPhoto) {
        payload.append('studentPhoto', formValues.studentPhoto);
      }

      const res = await schoolApi.submitAdmission(payload);
      resetForm();
      setStep(0);
      return res;
    },
  });

  const handleNext = () => {
    setSubmitStatus({ type: '', message: '', data: null });
    const fieldsForStep = STEP_FIELDS[step];
    if (validateFields(fieldsForStep)) {
      setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const progressPercent = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <div className="admission-wizard">
      <div className="admission-wizard__progress">
        <div className="admission-wizard__progress-header">
          <span>
            Step {step + 1} of {STEPS.length}: {STEPS[step]}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <progress
          className="admission-wizard__progress-bar"
          value={step + 1}
          max={STEPS.length}
          aria-label="Admission form progress"
        />
        <ol className="admission-wizard__steps">
          {STEPS.map((label, idx) => (
            <li
              key={label}
              className={`admission-wizard__step ${
                idx === step
                  ? 'admission-wizard__step--active'
                  : idx < step
                    ? 'admission-wizard__step--done'
                    : ''
              }`}
            >
              {idx + 1}. {label}
            </li>
          ))}
        </ol>
      </div>

      <form className="admission-wizard__form" onSubmit={handleSubmit} noValidate>
        <div className="honeypot-field" aria-hidden="true">
          <label htmlFor="admission-website">Website</label>
          <input
            id="admission-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange}
          />
        </div>

        {step === 0 && (
          <div className="admission-wizard__grid">
            <FormField
              id="adm-fullName"
              name="fullName"
              label="Student Full Name"
              value={values.fullName}
              onChange={handleChange}
              error={errors.fullName}
              required
              maxLength={100}
            />
            <FormField
              id="adm-classApplyingFor"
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
              id="adm-dateOfBirth"
              name="dateOfBirth"
              label="Date of Birth"
              type="date"
              value={values.dateOfBirth}
              onChange={handleChange}
              error={errors.dateOfBirth}
              required
              helperText="Age is checked against June 1 eligibility criteria for the selected class."
            />
            <FormField
              id="adm-gender"
              name="gender"
              label="Gender"
              type="select"
              options={GENDERS}
              value={values.gender}
              onChange={handleChange}
              error={errors.gender}
              required
            />
            <FormField
              id="adm-bloodGroup"
              name="bloodGroup"
              label="Blood Group"
              type="select"
              options={BLOOD_GROUPS}
              value={values.bloodGroup}
              onChange={handleChange}
              error={errors.bloodGroup}
              required
            />
            <FormField
              id="adm-previousSchool"
              name="previousSchool"
              label="Previous School (if applicable)"
              value={values.previousSchool}
              onChange={handleChange}
              error={errors.previousSchool}
              maxLength={120}
            />
          </div>
        )}

        {step === 1 && (
          <div className="admission-wizard__grid">
            <FormField
              id="adm-fatherName"
              name="fatherName"
              label="Father's Full Name"
              value={values.fatherName}
              onChange={handleChange}
              error={errors.fatherName}
              required
              maxLength={100}
            />
            <FormField
              id="adm-motherName"
              name="motherName"
              label="Mother's Full Name"
              value={values.motherName}
              onChange={handleChange}
              error={errors.motherName}
              required
              maxLength={100}
            />
            <FormField
              id="adm-occupation"
              name="occupation"
              label="Parent / Guardian Occupation"
              value={values.occupation}
              onChange={handleChange}
              error={errors.occupation}
              required
              maxLength={100}
            />
            <FormField
              id="adm-phone"
              name="phone"
              label="Primary Contact Number"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile number"
              value={values.phone}
              onChange={handleChange}
              error={errors.phone}
              required
            />
            <FormField
              id="adm-email"
              name="email"
              label="Email Address"
              type="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              required
              maxLength={120}
            />
          </div>
        )}

        {step === 2 && (
          <div className="admission-wizard__stack">
            <FormField
              id="adm-fullAddress"
              name="fullAddress"
              label="Residential Address"
              type="textarea"
              rows={3}
              value={values.fullAddress}
              onChange={handleChange}
              error={errors.fullAddress}
              required
              maxLength={250}
            />
            <div className="admission-wizard__grid">
              <FormField
                id="adm-city"
                name="city"
                label="City / Town"
                value={values.city}
                onChange={handleChange}
                error={errors.city}
                required
                maxLength={80}
              />
              <FormField
                id="adm-state"
                name="state"
                label="State"
                value={values.state}
                onChange={handleChange}
                error={errors.state}
                required
                maxLength={80}
              />
              <FormField
                id="adm-pinCode"
                name="pinCode"
                label="PIN Code"
                inputMode="numeric"
                maxLength={6}
                placeholder="6-digit PIN code"
                value={values.pinCode}
                onChange={handleChange}
                error={errors.pinCode}
                required
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="admission-wizard__stack">
            <FormField
              id="adm-birthCertificate"
              name="birthCertificate"
              label="Birth Certificate"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={handleChange}
              error={errors.birthCertificate}
              required
              helperText={
                values.birthCertificate
                  ? `Selected: ${values.birthCertificate.name}`
                  : 'PDF, JPG, PNG, or WebP (max 2 MB)'
              }
            />
            <FormField
              id="adm-marksCard"
              name="marksCard"
              label="Previous Marks Card (Optional for Pre-Primary)"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={handleChange}
              error={errors.marksCard}
              helperText={
                values.marksCard
                  ? `Selected: ${values.marksCard.name}`
                  : 'PDF, JPG, PNG, or WebP (max 2 MB)'
              }
            />
            <FormField
              id="adm-studentPhoto"
              name="studentPhoto"
              label="Student Passport Photo"
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={handleChange}
              error={errors.studentPhoto}
              required
              helperText={
                values.studentPhoto
                  ? `Selected: ${values.studentPhoto.name}`
                  : 'JPG, PNG, or WebP (max 2 MB)'
              }
            />
          </div>
        )}

        {step === 4 && (
          <div className="admission-wizard__review">
            <h3>Review Application Summary</h3>
            <dl className="admission-wizard__summary-list">
              <div>
                <dt>Student Name</dt>
                <dd>{values.fullName}</dd>
              </div>
              <div>
                <dt>Class Applying For</dt>
                <dd>{values.classApplyingFor}</dd>
              </div>
              <div>
                <dt>Date of Birth & Gender</dt>
                <dd>
                  {values.dateOfBirth} ({values.gender})
                </dd>
              </div>
              <div>
                <dt>Parents</dt>
                <dd>
                  {values.fatherName} &amp; {values.motherName}
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  {values.phone} | {values.email}
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  {values.fullAddress}, {values.city}, {values.state} – {values.pinCode}
                </dd>
              </div>
              <div>
                <dt>Documents Attached</dt>
                <dd>
                  {[values.birthCertificate?.name, values.marksCard?.name, values.studentPhoto?.name]
                    .filter(Boolean)
                    .join(', ')}
                </dd>
              </div>
            </dl>
          </div>
        )}

        <StatusAlert type={submitStatus.type} message={submitStatus.message}>
          {submitStatus.data?.applicationNumber && (
            <p className="admission-wizard__app-number">
              Generated Application Number:{' '}
              <strong>{submitStatus.data.applicationNumber}</strong> (Status:{' '}
              {submitStatus.data.status})
            </p>
          )}
        </StatusAlert>

        <div className="admission-wizard__nav">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={handleBack}>
              Previous Step
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button type="button" variant="primary" onClick={handleNext}>
              Save &amp; Continue
            </Button>
          ) : (
            <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
              Submit Online Admission
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};
