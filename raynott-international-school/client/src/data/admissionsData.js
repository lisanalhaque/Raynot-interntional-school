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

export const ADMISSIONS_DATA = {
  heading: "Begin Your Child's Journey with Us!",
  subtext:
    'Give your child the opportunity to learn, grow and achieve excellence at Raynott International School.',
  procedureSteps: [
    {
      year: 'Step 1',
      title: 'Online Enquiry or Campus Visit',
      description: 'Submit an enquiry online or schedule a guided campus tour with our admissions counsellors.',
    },
    {
      year: 'Step 2',
      title: 'Submit Online Admission Form',
      description: 'Complete student, parent, and address details and upload scanned supporting documents.',
    },
    {
      year: 'Step 3',
      title: 'Student Interaction & Readiness Check',
      description: 'Age-appropriate friendly interaction (Pre-Primary) or baseline placement review (Grades 1–11).',
    },
    {
      year: 'Step 4',
      title: 'Confirmation & Enrolment',
      description: 'Receive admission confirmation and complete fee remittance within 7 working days.',
    },
  ],
  eligibilityCriteria: [
    'Admissions are open to all learners regardless of background, subject to seat availability and age norms.',
    'Pre-Primary admissions rely on age readiness and an informal parent-child interaction.',
    'Grades 1 to 9 require successful completion of the previous grade from a recognised school.',
    'Grade 11 stream allocation considers Grade 10 pre-board/board proficiency and student interest.',
  ],
  ageCriteriaColumns: [
    { key: 'wing', label: 'Programme / Class' },
    { key: 'age', label: 'Age on June 1 (2027)' },
    { key: 'intake', label: 'Class Strength Cap' },
  ],
  ageCriteriaRows: [
    { wing: 'Nursery', age: '3 – 4 years', intake: '22 per section' },
    { wing: 'LKG / UKG', age: '4 – 6 years', intake: '25 per section' },
    { wing: 'Primary (Grades 1 – 5)', age: '6 – 11 years', intake: '28 per section' },
    { wing: 'Middle (Grades 6 – 8)', age: '11 – 14 years', intake: '30 per section' },
    { wing: 'Secondary & Senior Secondary (Grades 9 – 12)', age: '14 – 18 years', intake: '32 per section' },
  ],
  requiredDocuments: [
    'Municipal / Hospital Birth Certificate (PDF or clear image)',
    'Previous Academic Year Progress Report / Marks Card (Grades 1 and above)',
    'Transfer Certificate from previous school (upon confirmation)',
    'Recent passport-size photograph of the student',
    'Immunisation / Medical Fitness Summary & Parent ID Proof',
  ],
  feeColumns: [
    { key: 'wing', label: 'School Wing' },
    { key: 'registration', label: 'Admission Fee (One-Time)' },
    { key: 'tuition', label: 'Annual Tuition (3 Terms)' },
    { key: 'labActivity', label: 'Labs, Library & Sports' },
  ],
  feeRows: [
    { wing: 'Pre-Primary (Nursery – UKG)', registration: '₹15,000', tuition: '₹54,000', labActivity: '₹6,000' },
    { wing: 'Primary (Grades 1 – 5)', registration: '₹18,000', tuition: '₹66,000', labActivity: '₹8,500' },
    { wing: 'Middle School (Grades 6 – 8)', registration: '₹20,000', tuition: '₹75,000', labActivity: '₹10,500' },
    { wing: 'Secondary (Grades 9 – 10)', registration: '₹22,000', tuition: '₹84,000', labActivity: '₹12,000' },
    { wing: 'Senior Secondary (Grades 11 – 12)', registration: '₹25,000', tuition: '₹96,000', labActivity: '₹14,500' },
  ],
  faqs: [
    {
      id: 'faq-1',
      title: 'When does the academic session begin?',
      content: 'The regular CBSE academic year begins in the first week of June and runs through March.',
    },
    {
      id: 'faq-2',
      title: 'Is school transport available across Kochi?',
      content:
        'Yes. We operate 24 GPS-enabled, female-attendant-supported buses covering Edappally, Kakkanad, Aluva, Vyttila, Fort Kochi, and Tripunithura.',
    },
    {
      id: 'faq-3',
      title: 'Can parents track admission application status online?',
      content:
        'Yes. Use your generated application number (for example RIS-2027-000001) on the Admission Status Tracking tool on this page.',
    },
    {
      id: 'faq-4',
      title: 'Are scholarships or sibling concessions offered?',
      content:
        'Merit scholarships are available for Grade 11 entrants and national-level sports or academic achievers. Sibling tuition concession of 10% applies from the second child.',
    },
    {
      id: 'faq-5',
      title: 'What documents are needed for the campus visit?',
      content:
        'No documents are needed for a campus tour. Just bring a government photo ID for visitor gate registration.',
    },
  ],
  prospectusText: `RAYNOTT INTERNATIONAL SCHOOL — ADMISSIONS PROSPECTUS (2027–28)
Inspiring Young Minds. Building Global Leaders.

Address: Raynott Knowledge Park, Edappally Bypass Road, Kochi, Kerala 682024
Phone: +91 484 280 4500 | Admissions: +91 98470 12345
Email: admissions@raynottschool.edu.in

1. OVERVIEW
CBSE-affiliated co-educational day school from Nursery to Grade 12 (Science, Commerce, Humanities).
12-acre eco-friendly campus with smart classrooms, Robotics & STEM labs, 18,000-book library, auditorium, swimming pool, and synthetic athletic track.

2. ADMISSION STEPS
- Submit Online Admission Form or Campus Enquiry
- Student Interaction / Baseline Assessment
- Document Verification & Fee Remittance

3. FEE SUMMARY (ANNUAL TUITION)
- Pre-Primary: Rs. 54,000
- Primary: Rs. 66,000
- Middle School: Rs. 75,000
- Secondary: Rs. 84,000
- Senior Secondary: Rs. 96,000
`,
};
