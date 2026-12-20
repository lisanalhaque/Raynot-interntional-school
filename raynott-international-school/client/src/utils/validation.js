import { CLASS_AGE_BOUNDS } from '../data/admissionsData';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\d{10}$/;
const PIN_PATTERN = /^\d{6}$/;
const STRONG_PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,72}$/;
const ALLOWED_FILE_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);
const ALLOWED_FILE_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png', '.webp'];
const MAX_FILE_BYTES = 2 * 1024 * 1024;

export const validateRequired = (value, label = 'This field') => {
  if (typeof value !== 'string' || value.trim().length === 0) {
    return `${label} is required`;
  }
  return '';
};

export const validateEmail = (value) => {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Email address is required';
  if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address';
  return '';
};

export const validatePhone = (value) => {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Phone number is required';
  if (!PHONE_PATTERN.test(trimmed)) return 'Enter a 10-digit mobile number';
  return '';
};

export const validatePinCode = (value) => {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'PIN code is required';
  if (!PIN_PATTERN.test(trimmed)) return 'Enter a 6-digit PIN code';
  return '';
};

export const calculateAgeOnJuneFirst = (dobString) => {
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;
  const targetYear = new Date().getFullYear() + 1;
  const reference = new Date(targetYear, 5, 1);
  let age = reference.getFullYear() - dob.getFullYear();
  const monthDiff = reference.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && reference.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
};

// Ensures the applicant's age on June 1 matches the selected grade's eligibility bounds.
export const validateDobForClass = (dobString, classApplyingFor) => {
  if (!dobString) return 'Date of birth is required';
  const age = calculateAgeOnJuneFirst(dobString);
  if (age === null) return 'Enter a valid date of birth';
  if (!classApplyingFor) return '';
  const bounds = CLASS_AGE_BOUNDS[classApplyingFor];
  if (bounds && (age < bounds[0] || age > bounds[1])) {
    return `Age must be between ${bounds[0]} and ${bounds[1]} years for ${classApplyingFor}`;
  }
  return '';
};

export const validateFutureDate = (dateString, label = 'Preferred date') => {
  if (!dateString) return `${label} is required`;
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return `Enter a valid ${label.toLowerCase()}`;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (parsed.getTime() < today.getTime()) {
    return `${label} cannot be in the past`;
  }
  return '';
};

export const validateUploadFile = (file, { required = false, label = 'File' } = {}) => {
  if (!file) {
    return required ? `${label} is required` : '';
  }
  const lowerName = (file.name || '').toLowerCase();
  const hasAllowedExt = ALLOWED_FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  if (!ALLOWED_FILE_TYPES.has(file.type) || !hasAllowedExt) {
    return 'Only JPG, PNG, WebP images or PDF files are accepted';
  }
  if (file.size > MAX_FILE_BYTES) {
    return 'File size must not exceed 2 MB';
  }
  return '';
};

export const validateStrongPassword = (value) => {
  if (!value) return 'Password is required';
  if (!STRONG_PASSWORD_PATTERN.test(value)) {
    return 'Use 10–72 characters with uppercase, lowercase, a number, and a symbol';
  }
  return '';
};
