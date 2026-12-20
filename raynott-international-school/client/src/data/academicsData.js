export const ACADEMICS_DATA = {
  heading: 'Academic Excellence for Every Learner',
  intro:
    'Aligned with the National Education Policy (NEP 2020) and CBSE framework, our curriculum builds deep conceptual clarity, fluent communication, analytical thinking, and joy in discovery.',
  programmes: [
    {
      id: 'pre-primary',
      name: 'Pre-Primary',
      grades: 'Nursery, LKG & UKG (Ages 3–6)',
      summary:
        'Play-based, Montessori-inspired foundational years nurturing language readiness, sensory exploration, motor skills, and social warmth.',
      curriculum:
        'Phonics-driven English readiness, storytelling, numeracy manipulatives, sensory art, nature walks, and music & movement.',
      syllabusFocus: [
        'Pre-reading phonics & picture vocabulary',
        'Number sense & pattern recognition',
        'Fine and gross motor coordination',
        'Social-emotional habits & sharing',
      ],
      pedagogy: 'Activity-based education, puppetry, tactile learning corners, and zero-exam joyful observation.',
    },
    {
      id: 'primary',
      name: 'Primary',
      grades: 'Grades 1 to 5',
      summary:
        'Strong literacy, numeracy, environmental awareness, and creative expression built through structured inquiry and reading programmes.',
      curriculum:
        'English, Second Language (Malayalam/Hindi), Mathematics, Environmental Studies, Computing, Visual Arts, and Physical Education.',
      syllabusFocus: [
        'Daily guided reading and structured writing workshops',
        'Mental maths & visual problem solving',
        'Hands-on science observation logs',
        'Digital citizenship and block coding',
      ],
      pedagogy: 'Experiential learning, thematic projects, continuous formative rubrics, and individualised reading support.',
    },
    {
      id: 'middle-school',
      name: 'Middle School',
      grades: 'Grades 6 to 8',
      summary:
        'Transition to analytical reasoning, laboratory sciences, multilingual fluency, coding, and collaborative project-based inquiry.',
      curriculum:
        'English, Two Additional Languages, Mathematics, Integrated Science, Social Sciences, Robotics & Python Coding, Design Thinking.',
      syllabusFocus: [
        'Laboratory investigations in Physics, Chemistry, and Biology',
        'Algebraic thinking and geometric proofs',
        'Civic literacy, history research, and geography mapping',
        'Public speaking, debate, and maker projects',
      ],
      pedagogy: 'Project-based learning, inquiry seminars, remedial bridge clinics, and Olympiad enrichment clubs.',
    },
    {
      id: 'secondary',
      name: 'Secondary',
      grades: 'Grades 9 to 10',
      summary:
        'Rigorous CBSE board preparation integrated with competency-based problem solving, career exploration, and disciplined study habits.',
      curriculum:
        'English Language & Literature, Second Language, Mathematics (Standard/Basic), Science, Social Science, and AI / Information Technology.',
      syllabusFocus: [
        'Concept mastery and competency-based question banks',
        'Practical lab portfolios and internal research assignments',
        'Structured mock examinations with diagnostic review',
        'Academic mentoring and stress-free exam readiness',
      ],
      pedagogy: 'Small-group mentoring, individual academic progress tracking, and targeted remedial & advanced tracks.',
    },
    {
      id: 'senior-secondary',
      name: 'Senior Secondary',
      grades: 'Grades 11 to 12',
      summary:
        'Specialised Science, Commerce, and Humanities streams preparing students for top universities, JEE/NEET/CUET/CLAT pathways, and global careers.',
      curriculum:
        'Science (PCM/PCB + Computer Science/Psychology), Commerce (Accountancy, Business Studies, Economics, Applied/Core Maths), Humanities (Political Science, History, Economics, Sociology, Psychology).',
      syllabusFocus: [
        'In-depth board + competitive exam foundation modules',
        'University portfolio and career counselling cell',
        'Extended research projects and seminar presentations',
        'Weekly subject clinics and personalised feedback',
      ],
      pedagogy: 'Seminar-style instruction, high-density faculty interaction, and mock test analytics.',
    },
  ],
  features: [
    { title: 'Curriculum & Class-wise Syllabus', detail: 'Transparent term-wise syllabus shared at the start of every academic year.' },
    { title: 'Subject-wise Mastery', detail: 'Specialised faculty teams for Languages, STEM, Humanities, and Performing Arts.' },
    { title: 'Assessment Methodology', detail: 'Balanced mix of formative portfolios, lab practicals, oral presentations, and term exams.' },
    { title: 'Purposeful Homework', detail: 'Age-appropriate consolidation tasks designed to reinforce curiosity without overload.' },
    { title: 'Digital & Smart Learning', detail: 'Interactive classroom displays, simulations, and curated safe digital repositories.' },
    { title: 'Activity & Project-Based Learning', detail: 'Cross-curricular term expos where students build working models and solutions.' },
    { title: 'Experiential Field Studies', detail: 'Museum visits, botanical audits, industry tours, and heritage walks.' },
    { title: 'Individual Attention & Remedial Support', detail: 'Diagnostic tracking triggers timely bridge sessions and peer tutoring.' },
    { title: 'Advanced & Competitive Prep', detail: 'Optional Olympiad, NTSE, JEE, NEET, and CUET foundation mentoring.' },
    { title: 'Language, Reading & Writing', detail: 'Drop-Everything-And-Read hours, creative writing journals, and trilingual fluency.' },
    { title: 'Academic Progress Tracking', detail: 'Termly analytics and one-on-one teacher-parent-student goal reviews.' },
    { title: 'Teacher-Student Interaction', detail: 'Open-door faculty hours encouraging questions, mentorship, and mutual respect.' },
  ],
  calendarColumns: [
    { key: 'month', label: 'Month / Period' },
    { key: 'event', label: 'Academic Milestone' },
    { key: 'wings', label: 'Applicable Wings' },
  ],
  calendarRows: [
    { month: 'June 2027', event: 'Academic Year Reopens & Orientation Week', wings: 'All Wings' },
    { month: 'August 2027', event: 'Periodic Assessment I & Science Expo', wings: 'Grades 1 – 12' },
    { month: 'September 2027', event: 'Half-Yearly Examinations & Term 1 PTM', wings: 'Grades 1 – 12' },
    { month: 'November 2027', event: 'Annual Sports Meet & Cultural Confluence', wings: 'All Wings' },
    { month: 'January 2028', event: 'Pre-Board Examinations & Periodic Assessment II', wings: 'Grades 1 – 12' },
    { month: 'March 2028', event: 'Annual Examinations & Portfolio Showcase', wings: 'All Wings' },
  ],
  timetableColumns: [
    { key: 'slot', label: 'Time Slot' },
    { key: 'activity', label: 'Daily Schedule' },
  ],
  timetableRows: [
    { slot: '08:25 AM – 08:45 AM', activity: 'Morning Assembly, Mindfulness & Reading Circle' },
    { slot: '08:45 AM – 10:45 AM', activity: 'Core Academic Blocks (Periods 1 – 3)' },
    { slot: '10:45 AM – 11:05 AM', activity: 'Healthy Mid-Morning Break' },
    { slot: '11:05 AM – 01:05 PM', activity: 'Labs, Languages & Inquiry Studios (Periods 4 – 6)' },
    { slot: '01:05 PM – 01:45 PM', activity: 'Lunch & Supervised Recreation' },
    { slot: '01:45 PM – 03:15 PM', activity: 'Clubs, Sports, Arts & Remedial Clinics (Periods 7 – 8)' },
  ],
};
