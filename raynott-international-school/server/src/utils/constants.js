export const ALLOWED_CLASSES = [
  'Nursery',
  'LKG',
  'UKG',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11 (Science)',
  'Grade 11 (Commerce)',
  'Grade 11 (Humanities)',
  'Grade 12 (Science)',
  'Grade 12 (Commerce)',
  'Grade 12 (Humanities)',
];

export const CLASS_AGE_BOUNDS = {
  Nursery: [3, 5],
  LKG: [4, 6],
  UKG: [5, 7],
  'Grade 1': [6, 8],
  'Grade 2': [7, 9],
  'Grade 3': [8, 10],
  'Grade 4': [9, 11],
  'Grade 5': [10, 12],
  'Grade 6': [11, 13],
  'Grade 7': [12, 14],
  'Grade 8': [13, 15],
  'Grade 9': [14, 16],
  'Grade 10': [15, 17],
  'Grade 11 (Science)': [16, 18],
  'Grade 11 (Commerce)': [16, 18],
  'Grade 11 (Humanities)': [16, 18],
  'Grade 12 (Science)': [17, 19],
  'Grade 12 (Commerce)': [17, 19],
  'Grade 12 (Humanities)': [17, 19],
};

export const ADMISSION_STATUSES = [
  'Received',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Approved',
  'Waitlisted',
];

export const USER_ROLES = ['admin', 'staff', 'parent', 'student'];

// Public registration is limited to parent and student accounts; staff/admin require admin provisioning.
export const SELF_REGISTRATION_ROLES = ['parent', 'student'];

export const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,72}$/;

export const STRONG_PASSWORD_MESSAGE =
  'Password must be 10–72 characters and include uppercase, lowercase, a number, and a special character';

export const calculateAgeOnJuneFirst = (dobString) => {
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;
  const referenceYear = new Date().getFullYear() + 1;
  const refDate = new Date(referenceYear, 5, 1);
  let age = refDate.getFullYear() - dob.getFullYear();
  const monthDiff = refDate.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && refDate.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
};
