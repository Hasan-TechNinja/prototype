'use strict';
const $ = id => document.getElementById(id);
const KEY = 'edubd_real_demo_v6';

// All institution types supported across the platform
const types = ['School', 'High School', 'College', 'Madrasah', 'Polytechnic', 'University', 'Training Center'];
const iconFor = {
  School: '🏫',
  'High School': '🏫',
  College: '🎓',
  Madrasah: '🕌',
  Polytechnic: '⚙️',
  University: '🏛️',
  'Training Center': '💻'
};
const categoryDescriptions = {
  School: 'Primary, junior and secondary schools with classes, sections, attendance and board exam preparation.',
  'High School': 'Secondary high schools (Class 6–10 SSC) with Science, Humanities & Business Studies groups.',
  College: 'Higher secondary and degree colleges with Science, Humanities and Business Studies groups.',
  Madrasah: 'Alia, Dakhil, Alim, Fazil, Kamil and Qawmi madrasahs with Quranic and general curriculum workflows.',
  Polytechnic: 'Govt. and private polytechnic & technical institutes with 4-year Diploma-in-Engineering technologies.',
  University: 'Public, private and national universities with faculties, departments, degree programs and credit systems.',
  'Training Center': 'Skill development, IT, language and vocational institutes with online, offline & hybrid batches.'
};

const menu = [
  ['📊', 'Overview'],
  ['🎟️', 'Admissions'],
  ['🎓', 'Students'],
  ['👪', 'Parents'],
  ['👩‍🏫', 'Staff'],
  ['📚', 'Classes & Subjects'],
  ['🗓️', 'Attendance'],
  ['💳', 'Fee Payment'],
  ['🧪', 'Examinations'],
  ['📅', 'Academic Calendar'],
  ['📝', 'Homework & LMS'],
  ['📈', 'Reports'],
  ['💼', 'Finance'],
  ['🏫', 'Institute Settings']
];

const INITIAL_INSTITUTIONS = [
  {
    id: 'INST-101',
    name: 'Green Valley Academy',
    type: 'School',
    location: 'Dhaka',
    address: 'House 14, Road 9, Dhanmondi, Dhaka 1209',
    eiin: '108241',
    established: 2004,
    verified: true,
    rating: 4.9,
    studentsCount: 1248,
    teachersCount: 54,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Dhaka Education Board',
    phone: '+880 1711-001122',
    email: 'admissions@greenvalley.edu.bd',
    website: 'greenvalley.edu.bd',
    tagline: 'Excellence in NCTB & English Version secondary education.',
    about: 'Green Valley Academy is a premier co-educational school in Dhanmondi offering Playgroup to Grade 10 under the National Curriculum (Bangla & English Version) with modern science labs, smart classrooms, and holistic co-curricular clubs.',
    facilities: ['Smart Classrooms', 'Science & ICT Labs', 'Library & Reading Hall', 'School Transport', 'Safe Campus CCTV', 'Sports Ground'],
    programs: [
      { name: 'Primary Wing (Grade 1 – Grade 5)', seats: 60, fee: '৳ 3,500 / month', deadline: '2026-12-20', eligibility: 'Age 6+ and placement assessment' },
      { name: 'Junior Secondary (Grade 6 – Grade 8)', seats: 45, fee: '৳ 4,200 / month', deadline: '2026-12-25', eligibility: 'Previous academic transcript & interview' },
      { name: 'SSC Program (Grade 9 – Grade 10)', seats: 35, fee: '৳ 4,800 / month', deadline: '2026-12-30', eligibility: 'JSC/Grade 8 pass with GPA 4.00+' }
    ],
    teachers: [
      { name: 'Farhana Ahmed', role: 'Senior Mathematics Teacher', dept: 'Mathematics', qualification: 'M.Sc. in Mathematics (DU), B.Ed.', exp: '11 years', bio: 'National Olympiad mentor specializing in secondary geometry and algebra.' },
      { name: 'ashraful Alam', role: 'Head of Science', dept: 'Physics & Chemistry', qualification: 'M.Sc. in Physics (JU)', exp: '14 years', bio: 'Leads practical laboratory curriculum and annual science fair initiatives.' },
      { name: 'Sabrina Chowdhury', role: 'English Literature Coordinator', dept: 'English', qualification: 'M.A. in English (DU)', exp: '8 years', bio: 'Focuses on communicative English, debate coaching and writing skills.' }
    ],
    reviews: [
      { author: 'Khaled Rahman', role: 'Parent (Grade 8)', rating: 5, date: '2026-11-10', comment: 'Attendance notifications, exam result cards, and teacher communication are extraordinarily well organized.' },
      { author: 'Nusrat Jahan', role: 'Student (Grade 7)', rating: 5, date: '2026-10-28', comment: 'Our science labs and digital homework diary make learning super enjoyable.' }
    ]
  },
  {
    id: 'INST-102',
    name: 'Dhaka Imperial College',
    type: 'College',
    location: 'Dhaka',
    address: 'Uttara Sector 7, Dhaka 1230',
    eiin: '108592',
    established: 1998,
    verified: true,
    rating: 4.8,
    studentsCount: 2150,
    teachersCount: 82,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Dhaka Education Board',
    phone: '+880 1712-334455',
    email: 'info@dhakaimperial.edu.bd',
    website: 'dhakaimperial.edu.bd',
    tagline: 'Leading Higher Secondary (HSC) college in Science, Business & Humanities.',
    about: 'Dhaka Imperial College prepares Grade 11 and Grade 12 learners for HSC board examinations and competitive university entrance tests with dedicated faculty mentorship and structured weekly assessments.',
    facilities: ['Physics, Chemistry & Biology Labs', 'Digital Auditorium', 'Central Library', 'Medical Corner', 'Debate & Cultural Club'],
    programs: [
      { name: 'HSC Science Group (Bangla & English Version)', seats: 350, fee: '৳ 5,500 / month', deadline: '2026-12-15', eligibility: 'SSC GPA 5.00 in Science group' },
      { name: 'HSC Business Studies Group', seats: 220, fee: '৳ 4,600 / month', deadline: '2026-12-18', eligibility: 'SSC GPA 4.25+ in any group' },
      { name: 'HSC Humanities Group', seats: 150, fee: '৳ 4,200 / month', deadline: '2026-12-18', eligibility: 'SSC GPA 3.75+ in any group' }
    ],
    teachers: [
      { name: 'Prof. Mahmudul Hasan', role: 'Associate Professor of Chemistry', dept: 'Science', qualification: 'M.Sc. in Organic Chemistry (BUET/DU)', exp: '16 years', bio: 'Author of HSC chemistry guides and medical/engineering admission mentor.' },
      { name: 'Sharmin Sultana', role: 'Senior Lecturer in Accounting', dept: 'Business Studies', qualification: 'MBA in Accounting & Information Systems (DU)', exp: '10 years', bio: 'Specializes in financial accounting and business entrepreneurship.' },
      { name: 'Tanviruzzaman Khan', role: 'Lecturer in ICT', dept: 'Information Technology', qualification: 'B.Sc. in CSE (RUET)', exp: '7 years', bio: 'Teaches C programming, HTML, database systems and digital logic design.' }
    ],
    reviews: [
      { author: 'Samiul Haque', role: 'HSC Science Student', rating: 5, date: '2026-11-05', comment: 'Weekly model tests and lab classes helped me build strong confidence for HSC and BUET prep.' }
    ]
  },
  {
    id: 'INST-103',
    name: 'Al-Noor Model Kamil Madrasah',
    type: 'Madrasah',
    location: 'Chattogram',
    address: 'Nasirabad Housing Society, Chattogram 4000',
    eiin: '104318',
    established: 1995,
    verified: true,
    rating: 4.9,
    studentsCount: 1420,
    teachersCount: 48,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Bangladesh Madrasah Education Board',
    phone: '+880 1819-556677',
    email: 'office@alnoormadrasah.edu.bd',
    website: 'alnoormadrasah.edu.bd',
    tagline: 'Harmonizing authentic Islamic scholarship with modern science and ICT.',
    about: 'Al-Noor Model Kamil Madrasah offers Hifzul Quran, Ibtidaiyah, Dakhil (Science & General), Alim, Fazil and Kamil programs combining Arabic & Quranic mastery with English, Mathematics and Computer Science.',
    facilities: ['Hifz & Tajweed Hall', 'Islamic Research Library', 'Computer & Science Lab', 'Residential Hostel', 'Prayer Complex'],
    programs: [
      { name: 'Ibtidaiyah & Hifzul Quran Foundation', seats: 80, fee: '৳ 2,800 / month', deadline: '2026-12-28', eligibility: 'Age 5–10 with Nazera assessment' },
      { name: 'Dakhil Science & General (Class 6 – 10)', seats: 120, fee: '৳ 3,200 / month', deadline: '2026-12-28', eligibility: 'Ibtidaiyah/Class 5 pass' },
      { name: 'Alim & Fazil Honours Program', seats: 90, fee: '৳ 3,600 / month', deadline: '2026-12-30', eligibility: 'Dakhil / Alim minimum GPA 4.00' }
    ],
    teachers: [
      { name: 'Maulana Mufti Habibur Rahman', role: 'Head Muhaddith & Principal', dept: 'Hadith & Fiqh', qualification: 'Kamil (Hadith), M.A. in Islamic Studies (CU)', exp: '19 years', bio: 'Renowned scholar of Hadith and Islamic jurisprudence.' },
      { name: 'Hafez Qari Abdulllah Al-Mamun', role: 'Director of Hifz & Tajweed', dept: 'Quranic Sciences', qualification: 'International Qira’at Diploma (Al-Azhar)', exp: '12 years', bio: 'Mentored over 250 Huffaz with international recitation awards.' },
      { name: 'Md. Zahirul Islam', role: 'Senior Science & ICT Teacher', dept: 'Dakhil Science', qualification: 'M.Sc. in Mathematics (CU)', exp: '9 years', bio: 'Integrates modern STEM instruction for Dakhil and Alim learners.' }
    ],
    reviews: [
      { author: 'Abdurashid Chowdhury', role: 'Guardian', rating: 5, date: '2026-11-12', comment: 'Balanced excellence in both Quranic adab and Dakhil Science subjects.' }
    ]
  },
  {
    id: 'INST-104',
    name: 'Bengal University of Science & Technology (BUST)',
    type: 'University',
    location: 'Dhaka',
    address: 'Plot 22, Bashundhara R/A, Dhaka 1229',
    eiin: 'UNI-041',
    established: 2008,
    verified: true,
    rating: 4.8,
    studentsCount: 4850,
    teachersCount: 195,
    admissionStatus: 'Admissions Open',
    session: 'Spring 2027',
    board: 'UGC Approved',
    phone: '+880 1713-998877',
    email: 'admissions@bust.ac.bd',
    website: 'bust.ac.bd',
    tagline: 'UGC-approved research university for Engineering, AI, Business & Life Sciences.',
    about: 'Bengal University of Science & Technology (BUST) offers outcome-based undergraduate and postgraduate degree programs across four faculties with credit-based semester systems, industry internships, and funded research labs.',
    facilities: ['AI & Robotics Lab', 'High-Speed Digital Library', 'Innovation Incubator', 'Campus Wi-Fi 6', 'Career Placement Cell', 'Student Transport'],
    programs: [
      { name: 'B.Sc. in Computer Science & Engineering (CSE)', seats: 180, fee: '৳ 62,000 / semester', deadline: '2026-12-22', eligibility: 'HSC Science with GPA 4.50+ & Admission Test' },
      { name: 'B.Sc. in Electrical & Electronic Engineering (EEE)', seats: 120, fee: '৳ 58,000 / semester', deadline: '2026-12-22', eligibility: 'HSC Science with Math & Physics' },
      { name: 'Bachelor of Business Administration (BBA)', seats: 160, fee: '৳ 52,000 / semester', deadline: '2026-12-24', eligibility: 'Combined SSC & HSC GPA 8.00+' },
      { name: 'M.Sc. in Data Science & Artificial Intelligence', seats: 60, fee: '৳ 48,000 / semester', deadline: '2026-12-28', eligibility: '4-year Bachelor degree in STEM / Business' }
    ],
    teachers: [
      { name: 'Dr. Tareq Aziz Chowdhury', role: 'Professor & Chair, Dept. of CSE', dept: 'Computer Science & Engineering', qualification: 'Ph.D. in Machine Learning (NUS)', exp: '15 years', bio: 'Leads the Bangla NLP & Smart Education Research Lab with 45+ peer-reviewed publications.' },
      { name: 'Dr.Naila Karim', role: 'Associate Professor, School of Business', dept: 'Finance & Economics', qualification: 'Ph.D. in FinTech & Economics (Manchester)', exp: '12 years', bio: 'Advises startup founders and teaches corporate finance and econometrics.' },
      { name: 'Engr. Rashedul Bari', role: 'Assistant Professor, Dept. of EEE', dept: 'Electrical Engineering', qualification: 'M.Sc. in Renewable Energy (BUET)', exp: '8 years', bio: 'Researches smart grid systems and embedded IoT hardware.' }
    ],
    reviews: [
      { author: 'Tahmidul Islam', role: 'CSE 6th Semester Student', rating: 5, date: '2026-11-18', comment: 'Semester registration, credit tracking and AI research mentorship at BUST are top-notch.' },
      { author: 'Maliha Tasnim', role: 'BBA Student', rating: 4, date: '2026-10-19', comment: 'Great industry placement support and modern campus facilities.' }
    ]
  },
  {
    id: 'INST-105',
    name: 'NextGen Skills & IT Training Center',
    type: 'Training Center',
    location: 'Sylhet',
    address: 'Zindabazar Point, Sylhet 3100',
    eiin: 'BTEB-52091',
    established: 2017,
    verified: true,
    rating: 4.9,
    studentsCount: 1680,
    teachersCount: 28,
    admissionStatus: 'Year-round Enrollment',
    session: 'Batch 24 (Dec 2026)',
    board: 'BTEB & NSDA Affiliated',
    phone: '+880 1611-223344',
    email: 'enroll@nextgenskills.com.bd',
    website: 'nextgenskills.com.bd',
    tagline: 'Job-ready IT, Freelancing, Language & Vocational bootcamps (Online, Offline & Hybrid).',
    about: 'NextGen Skills & IT Training Center empowers youth and professionals across Bangladesh with hands-on project-based bootcamps in Web Development, UI/UX Design, Digital Marketing, IELTS and Spoken English.',
    facilities: ['High-Spec Mac & PC Labs', 'Live Online LMS Studio', 'Freelancing Co-Working Zone', 'Job Placement Desk', 'BTEB Certification'],
    programs: [
      { name: 'Full-Stack Web Development Bootcamp (MERN)', seats: 40, fee: '৳ 12,000 (Full Course)', deadline: '2026-12-12', eligibility: 'Basic computer literacy & passion for coding' },
      { name: 'UI/UX Product Design Professional Track', seats: 35, fee: '৳ 8,500 (Full Course)', deadline: '2026-12-15', eligibility: 'Open to college/university students & graduates' },
      { name: 'IELTS & Academic English Mastery', seats: 50, fee: '৳ 6,500 (Full Course)', deadline: '2026-12-18', eligibility: 'Placement diagnostic test' }
    ],
    teachers: [
      { name: 'Arafat Hossain', role: 'Lead Full-Stack Instructor', dept: 'Software Engineering', qualification: 'Senior Software Architect (8+ yrs industry)', exp: '8 years', bio: 'Trained 3,000+ junior developers working in local and remote tech companies.' },
      { name: 'Sadia Afrin', role: 'Principal UI/UX Mentor', dept: 'Product Design', qualification: 'Certified UX Specialist', exp: '6 years', bio: 'Product designer specializing in design systems and human-centered interfaces.' }
    ],
    reviews: [
      { author: 'Rayhan Kabir', role: 'MERN Batch 21 Graduate', rating: 5, date: '2026-11-15', comment: 'Hybrid classes allowed me to attend lab sessions in Sylhet and review recordings online!' }
    ]
  },
  {
    id: 'INST-106',
    name: 'Rajshahi Collegiate Model School',
    type: 'School',
    location: 'Rajshahi',
    address: 'Boalia, Saheb Bazar, Rajshahi 6100',
    eiin: '126409',
    established: 1988,
    verified: true,
    rating: 4.7,
    studentsCount: 1590,
    teachersCount: 61,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Rajshahi Education Board',
    phone: '+880 1715-667788',
    email: 'contact@rcms.edu.bd',
    website: 'rcms.edu.bd',
    tagline: 'Heritage of academic discipline and board scholarship distinction in Rajshahi.',
    about: 'Rajshahi Collegiate Model School has consistently achieved 100% pass rates and top board merit scholarships in JSC and SSC examinations while nurturing athletics, coding and debate.',
    facilities: ['Science Labs', 'Auditorium', 'Botanical Garden', 'Computer Club', 'Library'],
    programs: [
      { name: 'Class 3 to Class 8 General Admission', seats: 75, fee: '৳ 2,400 / month', deadline: '2026-12-22', eligibility: 'Admission test & previous report card' },
      { name: 'Class 9 Science & Commerce', seats: 60, fee: '৳ 2,900 / month', deadline: '2026-12-26', eligibility: 'Class 8 pass' }
    ],
    teachers: [
      { name: 'Md. Golam Mostafa', role: 'Headmaster', dept: 'Administration & Mathematics', qualification: 'M.Sc. in Mathematics (RU), M.Ed.', exp: '22 years', bio: 'Dedicated educator focused on student character and analytical thinking.' }
    ],
    reviews: [
      { author: 'Ferdousi Begum', role: 'Parent', rating: 5, date: '2026-11-01', comment: 'Best school environment in Rajshahi with transparent fee and result updates.' }
    ]
  },
  {
    id: 'INST-107',
    name: 'Khulna Polytechnic & Skill Institute',
    type: 'Training Center',
    location: 'Khulna',
    address: 'Khalishpur, Khulna 9000',
    eiin: 'BTEB-35018',
    established: 2012,
    verified: true,
    rating: 4.8,
    studentsCount: 940,
    teachersCount: 32,
    admissionStatus: 'Year-round Enrollment',
    session: 'Winter 2026–2027',
    board: 'BTEB Approved',
    phone: '+880 1911-445566',
    email: 'admission@kpsi.edu.bd',
    website: 'kpsi.edu.bd',
    tagline: 'Hands-on Electrical, AutoCAD, Networking and Industrial Automation training.',
    about: 'Khulna Polytechnic & Skill Institute provides BTEB-accredited short courses and diploma tracks with industrial lab equipment and apprenticeship placements.',
    facilities: ['PLC & Automation Lab', 'AutoCAD Studio', 'Networking Hardware Lab', 'Apprenticeship Cell'],
    programs: [
      { name: 'Industrial Electrical & PLC Automation', seats: 30, fee: '৳ 9,500 (Full Course)', deadline: '2026-12-20', eligibility: 'SSC / Diploma students or technicians' },
      { name: 'Civil AutoCAD & 3D Architectural Modeling', seats: 35, fee: '৳ 7,500 (Full Course)', deadline: '2026-12-22', eligibility: 'Basic computer knowledge' }
    ],
    teachers: [
      { name: 'Engr. Kamrul Ahsan', role: 'Chief Instructor (Electrical)', dept: 'Automation', qualification: 'B.Sc. in EEE (KUET)', exp: '10 years', bio: 'Industrial automation specialist with factory commissioning experience.' }
    ],
    reviews: [
      { author: 'Mehedi Hasan', role: 'Trainee', rating: 5, date: '2026-10-22', comment: 'Practical lab equipment and real PLC practice helped me secure a plant job.' }
    ]
  },
  {
    id: 'INST-108',
    name: 'Chattogram City Women’s Degree College',
    type: 'College',
    location: 'Chattogram',
    address: 'Khulshi, Chattogram 4225',
    eiin: '104890',
    established: 2001,
    verified: true,
    rating: 4.8,
    studentsCount: 1740,
    teachersCount: 64,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Chattogram Board & National University',
    phone: '+880 1814-778899',
    email: 'info@ccwdc.edu.bd',
    website: 'ccwdc.edu.bd',
    tagline: 'Empowering young women through HSC and Honours education in a safe campus.',
    about: 'Offering HSC (Science, Humanities, Business) and National University Honours programs with dedicated female hostel, transport and scholarship programs.',
    facilities: ['Dedicated Transport Fleet', 'Secure Female Hostel', 'Digital Library', 'Science & ICT Labs'],
    programs: [
      { name: 'HSC (Science / Business / Humanities)', seats: 300, fee: '৳ 3,800 / month', deadline: '2026-12-19', eligibility: 'SSC pass with board minimum GPA' },
      { name: 'BBA & B.A. (Honours) in English', seats: 120, fee: '৳ 4,200 / month', deadline: '2026-12-29', eligibility: 'HSC pass under National University rules' }
    ],
    teachers: [
      { name: 'Prof. Rokeya Begum', role: 'Principal', dept: 'English Literature', qualification: 'M.A. in English (CU)', exp: '24 years', bio: 'Champion of women’s higher education and academic leadership in Chattogram.' }
    ],
    reviews: [
      { author: 'Taslima Akter', role: 'HSC 2nd Year Student', rating: 5, date: '2026-11-08', comment: 'Very supportive faculty and safe transport across Chattogram city.' }
    ]
  }
];

const INITIAL_COURSES = [
  {
    id: 'CRS-201',
    title: 'Full-Stack Web Development with JavaScript & React',
    institutionId: 'INST-105',
    institutionName: 'NextGen Skills & IT Training Center',
    instType: 'Training Center',
    category: 'Technology & IT',
    mode: 'Hybrid',
    duration: '16 Weeks (48 Sessions)',
    schedule: 'Sun, Tue, Thu · 7:00 PM – 9:00 PM',
    fee: 12000,
    instructor: 'Arafat Hossain',
    rating: 4.9,
    enrolled: 142,
    seats: 40,
    level: 'Beginner to Intermediate',
    summary: 'Build responsive web applications from HTML/CSS and modern ES6 JavaScript to React components, REST APIs and deployment.',
    modules: ['HTML5, CSS3 & Responsive Flexbox/Grid', 'Modern JavaScript (ES6+, DOM & Async)', 'React UI Architecture & State Management', 'Backend API Integration & Capstone Portfolio']
  },
  {
    id: 'CRS-202',
    title: 'HSC Higher Mathematics & Physics Crash Program',
    institutionId: 'INST-102',
    institutionName: 'Dhaka Imperial College',
    instType: 'College',
    category: 'Board Exam Prep',
    mode: 'Online',
    duration: '10 Weeks (30 Live Classes)',
    schedule: 'Fri & Sat · 4:00 PM – 6:30 PM',
    fee: 4500,
    instructor: 'Prof. Mahmudul Hasan',
    rating: 4.8,
    enrolled: 310,
    seats: 150,
    level: 'HSC Candidates (Grade 11–12)',
    summary: 'Comprehensive board creative question (CQ) and MCQ mastery for HSC Science learners with live doubt solving and digital model tests.',
    modules: ['Calculus & Vector Mechanics Mastery', 'Electricity, Magnetism & Modern Physics', 'Creative Question (CQ) Problem Solving', '10 Full-Length Timed Board Model Exams']
  },
  {
    id: 'CRS-203',
    title: 'Applied Data Science & Machine Learning with Python',
    institutionId: 'INST-104',
    institutionName: 'Bengal University of Science & Technology (BUST)',
    instType: 'University',
    category: 'Science & Engineering',
    mode: 'Offline',
    duration: '14 Weeks (1 Semester Credit Track)',
    schedule: 'Mon & Wed · 11:00 AM – 1:30 PM (Bashundhara Campus)',
    fee: 15500,
    instructor: 'Dr. Tareq Aziz Chowdhury',
    rating: 4.9,
    enrolled: 88,
    seats: 45,
    level: 'Undergraduate / Graduate',
    summary: 'University-certified short semester program covering Python data analysis, Pandas, Scikit-Learn, and practical AI evaluation.',
    modules: ['Python for Data Analysis & Visualization', 'Statistical Modeling & Feature Engineering', 'Supervised & Unsupervised Machine Learning', 'Real-World Dataset Research Project']
  },
  {
    id: 'CRS-204',
    title: 'Quranic Tajweed, Arabic Grammar & Spoken Arabic',
    institutionId: 'INST-103',
    institutionName: 'Al-Noor Model Kamil Madrasah',
    instType: 'Madrasah',
    category: 'Islamic & Arabic Studies',
    mode: 'Online',
    duration: '12 Weeks (36 Classes)',
    schedule: 'Sat, Mon, Wed · 8:30 PM – 9:45 PM',
    fee: 3000,
    instructor: 'Hafez Qari Abdulllah Al-Mamun',
    rating: 5.0,
    enrolled: 265,
    seats: 80,
    level: 'All Ages',
    summary: 'Learn authentic Makharij, Tajweed rules, foundational Nahw/Sarf grammar, and conversational Arabic from certified Qaris and scholars.',
    modules: ['Makharij & Sifat of Arabic Letters', 'Rules of Noon Sakinah, Meem & Madd', 'Foundational Arabic Grammar (Nahw & Sarf)', 'Daily Arabic Vocabulary & Recitation Practice']
  },
  {
    id: 'CRS-205',
    title: 'SSC English & Mathematics Foundation Course',
    institutionId: 'INST-101',
    institutionName: 'Green Valley Academy',
    instType: 'School',
    category: 'Board Exam Prep',
    mode: 'Offline',
    duration: '12 Weeks',
    schedule: 'Sun, Tue, Thu · 3:30 PM – 5:00 PM (Dhanmondi Campus)',
    fee: 5000,
    instructor: 'Farhana Ahmed',
    rating: 4.9,
    enrolled: 195,
    seats: 50,
    level: 'Grade 8 – Grade 10',
    summary: 'Strengthen core algebra, geometry, English grammar and composition skills with small-batch classroom mentoring.',
    modules: ['Algebraic Expressions & Trigonometry', 'Geometric Theorems & Practical Constructions', 'English Grammar, Reading Comprehension & Writing', 'Weekly Progress Quizzes & Guardian Feedback']
  },
  {
    id: 'CRS-206',
    title: 'UI/UX Product Design & Figma Design Systems',
    institutionId: 'INST-105',
    institutionName: 'NextGen Skills & IT Training Center',
    instType: 'Training Center',
    category: 'Technology & IT',
    mode: 'Online',
    duration: '10 Weeks (30 Sessions)',
    schedule: 'Sat, Mon, Wed · 8:00 PM – 10:00 PM',
    fee: 8500,
    instructor: 'Sadia Afrin',
    rating: 4.9,
    enrolled: 164,
    seats: 45,
    level: 'Beginner Friendly',
    summary: 'Master user research, wireframing, interactive prototyping, design tokens and responsive design in Figma.',
    modules: ['User Research, Personas & Journey Mapping', 'Information Architecture & Wireframing', 'Figma Auto-Layout, Components & Tokens', 'Clickable Prototype & Usability Testing']
  },
  {
    id: 'CRS-207',
    title: 'Industrial PLC & Electrical Automation Certificate',
    institutionId: 'INST-107',
    institutionName: 'Khulna Polytechnic & Skill Institute',
    instType: 'Training Center',
    category: 'Science & Engineering',
    mode: 'Offline',
    duration: '8 Weeks (Practical Lab)',
    schedule: 'Fri & Sat · 9:00 AM – 1:00 PM (Khulna Campus)',
    fee: 9500,
    instructor: 'Engr. Kamrul Ahsan',
    rating: 4.8,
    enrolled: 74,
    seats: 30,
    level: 'Diploma / Engineering Learners',
    summary: 'Hands-on ladder logic programming, sensor wiring, VFD motor control and HMI panel design on real industrial trainers.',
    modules: ['Industrial Relay & Contactor Control Circuits', 'PLC Ladder Logic Programming (Siemens & Delta)', 'VFD Motor Drives & Sensor Interfacing', 'HMI Panel Troubleshooting & Safety']
  },
  {
    id: 'CRS-208',
    title: 'Financial Accounting & Business Analytics Fundamentals',
    institutionId: 'INST-104',
    institutionName: 'Bengal University of Science & Technology (BUST)',
    instType: 'University',
    category: 'Business & Finance',
    mode: 'Hybrid',
    duration: '8 Weeks',
    schedule: 'Thu (Campus) & Sat (Online) · 6:30 PM – 8:30 PM',
    fee: 7800,
    instructor: 'Dr. Naila Karim',
    rating: 4.8,
    enrolled: 112,
    seats: 60,
    level: 'College / University / Professionals',
    summary: 'Learn balance sheets, cash-flow forecasting, Excel financial modeling and KPI dashboards for Bangladeshi enterprises.',
    modules: ['Financial Statements & Double-Entry Accounting', 'Cost Analysis & Budgeting', 'Excel Financial Modeling & Forecasting', 'Business KPI Reporting Capstone']
  },
  {
    id: 'CRS-209',
    title: 'Academic IELTS & Communicative English Bootcamp',
    institutionId: 'INST-108',
    institutionName: 'Chattogram City Women’s Degree College',
    instType: 'College',
    category: 'Language & Communication',
    mode: 'Hybrid',
    duration: '8 Weeks (24 Sessions)',
    schedule: 'Sun, Tue, Thu · 4:00 PM – 5:30 PM',
    fee: 5500,
    instructor: 'Prof. Rokeya Begum',
    rating: 4.8,
    enrolled: 128,
    seats: 45,
    level: 'Intermediate',
    summary: 'Boost Speaking, Writing Task 1 & 2, Listening and Reading band scores with full mock tests and 1-on-1 speaking feedback.',
    modules: ['IELTS Reading & Listening Strategies', 'Academic Writing Task 1 & Essay Structure', 'Fluency & Pronunciation Mock Interviews', '4 Full Cambridge-Standard Mock Tests']
  }
];

const INITIAL_OPPORTUNITIES = [
  {
    id: 'OPP-301',
    title: 'National Merit & Need-Based Scholarship 2026–2027',
    type: 'Scholarship',
    institutionId: 'INST-104',
    institutionName: 'Bengal University of Science & Technology (BUST)',
    deadline: '2026-12-20',
    benefit: 'Up to 100% Tuition Waiver',
    eligibility: 'Golden GPA 5.00 in SSC & HSC or top 5% admission test score',
    summary: 'Full and partial tuition fee waivers for incoming undergraduate students in CSE, EEE and BBA for the Spring 2027 semester.'
  },
  {
    id: 'OPP-302',
    title: 'Annual School & Madrasah Admission Drive (Session 2027)',
    type: 'Admission Window',
    institutionId: 'INST-101',
    institutionName: 'Green Valley Academy',
    deadline: '2026-12-25',
    benefit: 'Digital Application & Instant Admit Card',
    eligibility: 'Playgroup to Grade 9 applicants across Dhaka',
    summary: 'Apply online directly through Education.bd without standing in queues. Early applicants receive a 25% admission processing fee discount.'
  },
  {
    id: 'OPP-303',
    title: 'Youth Freelancing & Full-Stack Coding Fellowship',
    type: 'Skill Fellowship',
    institutionId: 'INST-105',
    institutionName: 'NextGen Skills & IT Training Center',
    deadline: '2026-12-15',
    benefit: '50% Funded Seat + Internship Placement',
    eligibility: 'College & university students across Bangladesh (Online or Sylhet Campus)',
    summary: 'Competitive skill fellowship supporting 100 talented learners with subsidized training and guaranteed software agency interview.'
  }
];

const SEED = {
  institute: {
    name: 'Green Valley Academy',
    type: 'School',
    campus: 'Main Campus',
    session: '2026–2027',
    board: 'Dhaka',
    eiin: '108241',
    phone: '+880 1711-001122',
    address: 'House 14, Road 9, Dhanmondi, Dhaka 1209',
    grading: 'GPA 5.00'
  },
  institutions: INITIAL_INSTITUTIONS,
  courses: INITIAL_COURSES,
  opportunities: INITIAL_OPPORTUNITIES,
  courseEnrollments: [],
  opportunityApplications: [],
  joinRequests: [],
  users: [{ name: 'Demo Administrator', email: 'admin@edu.bd', password: 'demo123', role: 'Admin' }],
  students: [
    { id: 'STD-1001', name: 'Ayesha Rahman', class: 'Grade 8', section: 'A', roll: '12', guardian: 'PAR-501', phone: '01711000011', status: 'Active', admissionId: null },
    { id: 'STD-1002', name: 'Tanvir Hasan', class: 'Grade 9', section: 'B', roll: '07', guardian: 'PAR-502', phone: '01711000022', status: 'Active', admissionId: null },
    { id: 'STD-1003', name: 'Nusrat Jahan', class: 'Grade 7', section: 'A', roll: '04', guardian: 'PAR-501', phone: '01711000033', status: 'Active', admissionId: null }
  ],
  parents: [
    { id: 'PAR-501', name: 'Khaled Rahman', phone: '01700000001', relation: 'Father', status: 'Active' },
    { id: 'PAR-502', name: 'Samira Hasan', phone: '01700000002', relation: 'Mother', status: 'Active' }
  ],
  staff: [
    { id: 'EMP-201', name: 'Farhana Ahmed', role: 'Mathematics Teacher', phone: '01700000003', salary: 22000, status: 'Active' },
    { id: 'EMP-202', name: 'Rakib Islam', role: 'Administrator', phone: '01700000004', salary: 28000, status: 'Active' }
  ],
  classes: [
    { id: 'CLS-1', name: 'Grade 7', section: 'A', teacher: 'EMP-201' },
    { id: 'CLS-2', name: 'Grade 8', section: 'A', teacher: 'EMP-201' },
    { id: 'CLS-3', name: 'Grade 9', section: 'B', teacher: 'EMP-202' }
  ],
  subjects: [
    { id: 'SUB-1', name: 'Mathematics', class: 'Grade 8', code: 'MAT-8' },
    { id: 'SUB-2', name: 'English', class: 'Grade 8', code: 'ENG-8' }
  ],
  admissions: [
    { id: 'APP-701', name: 'Mahi Akter', class: 'Grade 6', phone: '01700000005', guardian: 'Habib Akter', status: 'Pending', invoiceId: '', studentId: '', institutionId: 'INST-101', institutionName: 'Green Valley Academy' }
  ],
  attendance: [],
  invoices: [],
  payments: [],
  exams: [{ id: 'EX-1', name: 'Half-yearly examination', class: 'Grade 8', subject: 'Mathematics', max: 100, status: 'Draft' }],
  marks: [],
  events: [{ id: 'EV-1', title: 'Annual sports day', date: '2026-12-10', type: 'Event' }],
  homework: [],
  expenses: [{ id: 'EXP-1', title: 'Stationery supplies', amount: 1500, date: '2026-11-20', category: 'Supplies' }],
  notices: [{ id: 'N-1', title: 'Welcome to Education.bd', body: 'This is a local interactive school-management demonstration.', date: '2026-11-23' }],
  logs: []
};

const clone = x => JSON.parse(JSON.stringify(x));
function load() {
  try {
    let saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.institute && saved.students) {
      // Ensure Step 1 collections exist even if user had an earlier localStorage snapshot
      if (!Array.isArray(saved.institutions) || !saved.institutions.length) saved.institutions = clone(INITIAL_INSTITUTIONS);
      if (!Array.isArray(saved.courses) || !saved.courses.length) saved.courses = clone(INITIAL_COURSES);
      if (!Array.isArray(saved.opportunities) || !saved.opportunities.length) saved.opportunities = clone(INITIAL_OPPORTUNITIES);
      if (!Array.isArray(saved.courseEnrollments)) saved.courseEnrollments = [];
      if (!Array.isArray(saved.opportunityApplications)) saved.opportunityApplications = [];
      if (!Array.isArray(saved.joinRequests)) saved.joinRequests = [];
      return saved;
    }
    return clone(SEED);
  } catch (e) {
    return clone(SEED);
  }
}

let db = load(),
  session = (() => { try { return sessionStorage.getItem('edubd_session_v6') || '' } catch (e) { return '' } })(),
  page = 'home',
  active = 'Overview',
  subtab = '',
  search = '',
  authMode = 'login',
  toastTimer;

// Step 1 UI state variables
let homeInstFilter = 'All';
let homeCourseMode = 'All';
let currentProfileId = 'INST-101';
let currentProfileTab = 'Overview';
let profileCourseMode = 'All';
let profileNoticeCategory = 'All';
let profileNoticeSearch = '';

function getDefaultNoticesForInstitution(inst) {
  const code = (inst.name || 'INST').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 4);
  return [
    {
      id: `${inst.id}-N1`,
      title: `Admission Circular & Seat Availability for Session ${inst.session || '2026–2027'}`,
      category: 'Admission',
      date: '2026-11-24',
      memoNo: `${code}/ADM/2026/114`,
      pinned: true,
      attachment: `${code}_Admission_Circular_2027.pdf`,
      signatory: `Principal / Admission Committee, ${inst.name}`,
      body: `Online applications are now open for ${inst.name} (${inst.session || '2026–2027'}). Applicants and guardians can submit admission forms directly through the Education.bd public profile, upload verification documents, and download digital admit cards.`
    },
    {
      id: `${inst.id}-N2`,
      title: `Annual Final Examination & Assessment Schedule — December 2026`,
      category: 'Examination',
      date: '2026-11-21',
      memoNo: `${code}/EXAM/2026/089`,
      pinned: true,
      attachment: `${code}_Exam_Routine_Dec2026.pdf`,
      signatory: `Controller of Examinations, ${inst.name}`,
      body: `The final term examination and practical assessments at ${inst.name} will commence from 05 December 2026. All students are advised to clear any pending tuition/semester dues and collect their digital admit cards from the Student Portal.`
    },
    {
      id: `${inst.id}-N3`,
      title: `Parent-Teacher Academic Consultation & Progress Review Day`,
      category: 'Academic',
      date: '2026-11-18',
      memoNo: `${code}/ACAD/2026/072`,
      pinned: false,
      attachment: `${code}_Consultation_Schedule.pdf`,
      signatory: `Academic Coordinator, ${inst.name}`,
      body: `Guardians and learners are invited to attend the academic consultation session on Saturday, 28 November 2026 from 10:00 AM to 01:30 PM at the ${inst.location} campus to review attendance, continuous assessment marks, and upcoming board/semester preparation.`
    },
    {
      id: `${inst.id}-N4`,
      title: `Victory Day National Celebration, Sports & Cultural Program`,
      category: 'Holiday',
      date: '2026-11-14',
      memoNo: `${code}/GEN/2026/058`,
      pinned: false,
      attachment: `${code}_VictoryDay_Program.pdf`,
      signatory: `Head of Co-Curricular Affairs, ${inst.name}`,
      body: `In observance of Great Victory Day (16 December), ${inst.name} will host an inter-department quiz, debate, essay competition, and cultural program. Regular classes will remain closed on 16 December 2026.`
    }
  ];
}

function ensureInstitutionNotices(inst) {
  if (!inst) return [];
  if (!Array.isArray(inst.notices) || !inst.notices.length) {
    inst.notices = getDefaultNoticesForInstitution(inst);
  }
  return inst.notices;
}

function formatNoticeDateParts(dateStr) {
  const d = new Date(dateStr || '2026-11-24');
  if (isNaN(d.getTime())) return { month: 'NOV', day: '24', year: '2026' };
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return {
    month: months[d.getMonth()] || 'NOV',
    day: String(d.getDate()).padStart(2, '0'),
    year: String(d.getFullYear())
  };
}

function renderInstitutionNoticeItemHTML(instId, n) {
  const dp = formatNoticeDateParts(n.date);
  return `
    <div class="instNoticeItem ${n.pinned ? 'pinned' : ''}">
      <div class="noticeDateBox">
        <span class="ndMonth">${esc(dp.month)}</span>
        <span class="ndDay">${esc(dp.day)}</span>
        <span class="ndYear">${esc(dp.year)}</span>
      </div>
      <div class="noticeBodyCol">
        <div class="noticeMetaTop">
          ${n.pinned ? '<span class="noticePinBadge">📌 Pinned</span>' : ''}
          <span class="noticeCatBadge ${esc(n.category)}">${esc(n.category)}</span>
          <span class="muted" style="font-size:10.5px">Memo: <b>${esc(n.memoNo)}</b></span>
        </div>
        <h4 onclick="openInstitutionNoticeDetailModal('${instId}','${n.id}')">${esc(n.title)}</h4>
        <p>${esc(n.body)}</p>
        <div class="muted" style="font-size:11px">✍️ ${esc(n.signatory)} ${n.attachment ? ` · <span style="color:var(--green);font-weight:700">📎 ${esc(n.attachment)}</span>` : ''}</div>
      </div>
      <div class="noticeActionCol">
        <button class="button sm" onclick="openInstitutionNoticeDetailModal('${instId}','${n.id}')">Read Notice ↗</button>
        ${n.attachment ? `<button class="table-button" onclick="notify('Downloading circular: ${esc(n.attachment)}')">⬇ PDF</button>` : ''}
      </div>
    </div>
  `;
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '৳ ' + Number(n || 0).toLocaleString('en-BD', { maximumFractionDigits: 2 });
const today = () => new Date().toLocaleDateString('en-CA');
const by = (arr, id) => arr.find(x => x.id === id);
const uid = (p) => p + '-' + (Date.now().toString(36).slice(-6).toUpperCase()) + Math.random().toString(36).slice(2, 5).toUpperCase();

function persist(log) {
  if (log) {
    db.logs.unshift({ at: new Date().toLocaleString(), text: log });
    db.logs = db.logs.slice(0, 40);
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch (e) {
    notify('Browser storage full or blocked — changes may not persist');
  }
}

function notify(msg) {
  let el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function refresh() {
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'demo') renderDemo();
}

function toggleMobileMenu() {
  if (document.body.classList.contains('admin-mode')) {
    $('sidebar')?.classList.toggle('open');
  } else {
    $('mobPublicNav')?.classList.toggle('hidden');
  }
}

function closeMobileMenu() {
  $('mobPublicNav')?.classList.add('hidden');
  $('sidebar')?.classList.remove('open');
}

function updateTopNavHighlight(next) {
  document.querySelectorAll('#topNavLinks a[data-nav]').forEach(a => {
    const target = a.getAttribute('data-nav');
    const isMatch = (target === next) || (target === 'directory' && next === 'profile');
    a.classList.toggle('active', isMatch);
  });
}

function changePage(next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
}

function showPage(next) {
  if (next === 'demo' && !session) {
    authMode = 'login';
    renderAuth();
    changePage('auth');
    return;
  }
  changePage(next);
}

function openAuth(mode) {
  authMode = mode || 'login';
  renderAuth();
  changePage('auth');
}

function openCreateInstitutionFlow(preselectedType) {
  authMode = 'register';
  if (preselectedType && INSTITUTION_ONBOARDING_PROFILES?.[preselectedType]) {
    selectRegInstitutionType(preselectedType);
  }
  regWizardStep = 1;
  renderAuth();
  changePage('auth');
}

function logout() {
  session = '';
  try { sessionStorage.removeItem('edubd_session_v6'); } catch (e) { }
  changePage('home');
  notify('Signed out from demo session');
}

function closeModal() {
  $('overlay').classList.add('hidden');
}

function modal(body) {
  $('modalContent').innerHTML = '<button class="close" onclick="closeModal()" aria-label="Close">×</button>' + body;
  $('overlay').classList.remove('hidden');
}

// ==================== STEP 1: HOMEPAGE, DIRECTORY, COURSES & PUBLIC PROFILE ====================

function renderTypes() {
  let a = $('institutionCards');
  if (!a) return;
  a.innerHTML = types.map(t => {
    const count = db.institutions.filter(i => i.type === t).length;
    return `<div class="typecard" onclick="filterDirectoryByType('${t}')">
      <div style="display:grid;place-items:center;height:125px;background:linear-gradient(130deg,#e7f8ee,#c7ecdd);font-size:48px;position:relative">
        ${iconFor[t] || '🏫'}
        <span class="verifiedBadge" style="position:absolute;top:10px;right:10px">${count} listed</span>
      </div>
      <div class="detail">
        <b>${esc(t)}s</b>
        <p>${esc(categoryDescriptions[t] || 'Academic administration, learners, staff and finance in a unified application.')}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <span class="label">Browse ${esc(t)}s →</span>
          <button class="table-button" onclick="event.stopPropagation();beginInstitute('${t}')">+ Register</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function renderHomepageDiscovery() {
  const statInst = $('heroStatInst');
  if (statInst) statInst.textContent = db.institutions.length + '+';
  const statCrs = $('heroStatCourses');
  if (statCrs) statCrs.textContent = db.courses.length + '+';

  renderTypes();

  // Featured Institutions filter chips on homepage
  const instChips = $('homeInstFilterChips');
  if (instChips) {
    instChips.innerHTML = ['All', ...types].map(t =>
      `<button class="chip ${homeInstFilter === t ? 'active' : ''}" onclick="homeInstFilter='${t}';renderHomepageDiscovery()">${t === 'All' ? 'All Categories' : t + 's'}</button>`
    ).join('');
  }

  // Featured Institutions cards
  const instGrid = $('featuredInstGrid');
  if (instGrid) {
    const list = db.institutions.filter(i => homeInstFilter === 'All' || i.type === homeInstFilter).slice(0, 6);
    instGrid.innerHTML = list.map(renderInstitutionCardHTML).join('');
  }

  // Featured Courses mode chips on homepage
  const crsChips = $('homeCourseModeChips');
  if (crsChips) {
    crsChips.innerHTML = ['All', 'Online', 'Offline', 'Hybrid'].map(m =>
      `<button class="chip ${homeCourseMode === m ? 'active' : ''}" onclick="homeCourseMode='${m}';renderHomepageDiscovery()">${m === 'All' ? 'All Modes' : m + ' Courses'}</button>`
    ).join('');
  }

  // Featured Courses cards
  const crsGrid = $('featuredCourseGrid');
  if (crsGrid) {
    const list = db.courses.filter(c => homeCourseMode === 'All' || c.mode === homeCourseMode).slice(0, 6);
    crsGrid.innerHTML = list.map(renderCourseCardHTML).join('');
  }

  // Education Opportunities
  const oppGrid = $('opportunityGrid');
  if (oppGrid) {
    oppGrid.innerHTML = db.opportunities.map(o => `
      <div class="oppCard">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
            <span class="verifiedBadge">${esc(o.type)}</span>
            <span class="muted" style="font-size:11px">Deadline: <b>${esc(o.deadline)}</b></span>
          </div>
          <h3 style="font-size:16px;margin:0 0 7px">${esc(o.title)}</h3>
          <div class="courseInstLink" onclick="openPublicProfile('${o.institutionId}')">${iconFor[by(db.institutions, o.institutionId)?.type] || '🏛️'} ${esc(o.institutionName)}</div>
          <p class="muted" style="line-height:1.6;margin:6px 0 12px">${esc(o.summary)}</p>
        </div>
        <div>
          <div class="instTags" style="margin-bottom:12px">
            <span class="instTag">🎁 ${esc(o.benefit)}</span>
            <span class="instTag">📋 ${esc(o.eligibility)}</span>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="openOpportunityModal('${o.id}')">View &amp; Apply →</button>
            <button class="button ghost sm" onclick="openPublicProfile('${o.institutionId}')">Institution Profile</button>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function renderInstitutionCardHTML(inst) {
  const avgRating = Number(inst.rating || 4.8).toFixed(1);
  const reviewCount = (inst.reviews || []).length;
  const progSummary = (inst.programs || []).slice(0, 2).map(p => `<span class="instTag">${esc(p.name)}</span>`).join('');
  return `
    <div class="instCard">
      <div>
        <div class="instCardBanner">
          <div style="display:flex;gap:12px;align-items:center">
            <div class="instLogo">${iconFor[inst.type] || '🏫'}</div>
            <div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="eyebrow">${esc(inst.type.toUpperCase())}</span>
                ${inst.verified ? '<span class="verifiedBadge">✓ Verified</span>' : ''}
              </div>
              <div class="muted" style="font-size:11px;margin-top:3px">📍 ${esc(inst.location)} · Est. ${esc(inst.established)}</div>
            </div>
          </div>
          <span class="ratingPill">★ ${avgRating} (${reviewCount})</span>
        </div>
        <div class="instCardBody">
          <h3 onclick="openPublicProfile('${inst.id}')">${esc(inst.name)}</h3>
          <div class="instMeta">
            <span>🎓 ${Number(inst.studentsCount || 0).toLocaleString()} Students</span>
            <span>👩‍🏫 ${esc(inst.teachersCount || 20)} Faculty</span>
            <span>🏛️ ${esc(inst.board)}</span>
          </div>
          <p class="muted" style="line-height:1.55;margin:0 0 8px">${esc(inst.tagline)}</p>
          <div class="instTags">${progSummary}</div>
        </div>
      </div>
      <div class="instCardFooter">
        <span class="pill">${esc(inst.admissionStatus || 'Admissions Open')}</span>
        <div class="btnrow">
          <button class="table-button" onclick="openPublicAdmissionModal('${inst.id}')">Apply</button>
          <button class="button sm" onclick="openPublicProfile('${inst.id}')">View Profile →</button>
        </div>
      </div>
    </div>
  `;
}

function renderCourseCardHTML(c) {
  return `
    <div class="courseCard">
      <div>
        <div class="courseCardTop">
          <span class="modeBadge ${esc(c.mode)}">● ${esc(c.mode)}</span>
          <span class="ratingPill">★ ${Number(c.rating || 4.8).toFixed(1)}</span>
        </div>
        <h3 onclick="openCourseDetailModal('${c.id}')" style="cursor:pointer">${esc(c.title)}</h3>
        <div class="courseInstLink" onclick="openPublicProfile('${c.institutionId}')">
          ${iconFor[c.instType] || '🏛️'} ${esc(c.institutionName)}
        </div>
        <p class="muted" style="line-height:1.55;margin:4px 0 8px">${esc(c.summary)}</p>
        <div class="courseMetaList">
          <div>⏱️ <b>${esc(c.duration)}</b></div>
          <div>👩‍🏫 <b>${esc(c.instructor)}</b></div>
          <div>📂 <b>${esc(c.category)}</b></div>
          <div>👥 <b>${esc(c.enrolled)} enrolled</b></div>
        </div>
      </div>
      <div class="coursePriceRow">
        <div>
          <small class="muted" style="display:block;font-size:10px">Course Fee</small>
          <strong>${money(c.fee)}</strong>
        </div>
        <div class="btnrow">
          <button class="button ghost sm" onclick="openCourseDetailModal('${c.id}')">Details</button>
          <button class="button sm" onclick="openCourseEnrollModal('${c.id}')">Enroll →</button>
        </div>
      </div>
    </div>
  `;
}

// Hero Search Action
function runHeroSearch() {
  const q = ($('heroSearchInput')?.value || '').trim();
  const t = $('heroSearchType')?.value || 'All';
  const loc = $('heroSearchLocation')?.value || 'All';
  showPage('directory');
  if ($('dirSearch')) $('dirSearch').value = q;
  if ($('dirTypeFilter')) $('dirTypeFilter').value = t;
  if ($('dirLocationFilter')) $('dirLocationFilter').value = loc;
  renderDirectory();
}

function filterDirectoryByType(type) {
  showPage('directory');
  if ($('dirTypeFilter')) $('dirTypeFilter').value = type;
  renderDirectory();
}

function updateDirectoryFilters() {
  renderDirectory();
}

function resetDirectoryFilters() {
  if ($('dirSearch')) $('dirSearch').value = '';
  if ($('dirTypeFilter')) $('dirTypeFilter').value = 'All';
  if ($('dirLocationFilter')) $('dirLocationFilter').value = 'All';
  if ($('dirAdmissionFilter')) $('dirAdmissionFilter').value = 'All';
  if ($('dirSortFilter')) $('dirSortFilter').value = 'rating';
  renderDirectory();
}

function renderDirectory() {
  const q = ($('dirSearch')?.value || '').trim().toLowerCase();
  const typeVal = $('dirTypeFilter')?.value || 'All';
  const locVal = $('dirLocationFilter')?.value || 'All';
  const admVal = $('dirAdmissionFilter')?.value || 'All';
  const sortVal = $('dirSortFilter')?.value || 'rating';

  // Quick type chips
  const chipsEl = $('dirTypeChips');
  if (chipsEl) {
    chipsEl.innerHTML = ['All', ...types].map(t => {
      const count = t === 'All' ? db.institutions.length : db.institutions.filter(i => i.type === t).length;
      return `<button class="chip ${typeVal === t ? 'active' : ''}" onclick="$('dirTypeFilter').value='${t}';renderDirectory()">${t === 'All' ? 'All Institutions' : t + 's'} (${count})</button>`;
    }).join('');
  }

  let filtered = db.institutions.filter(inst => {
    const matchType = typeVal === 'All' || inst.type === typeVal;
    const matchLoc = locVal === 'All' || inst.location.toLowerCase() === locVal.toLowerCase();
    const matchAdm = admVal === 'All' || (inst.admissionStatus || '') === admVal;
    const haystack = [
      inst.name,
      inst.type,
      inst.location,
      inst.eiin,
      inst.board,
      inst.tagline,
      ...(inst.programs || []).map(p => p.name)
    ].join(' ').toLowerCase();
    const matchQ = !q || haystack.includes(q);
    return matchType && matchLoc && matchAdm && matchQ;
  });

  filtered.sort((a, b) => {
    if (sortVal === 'students') return (b.studentsCount || 0) - (a.studentsCount || 0);
    if (sortVal === 'name') return a.name.localeCompare(b.name);
    return (b.rating || 0) - (a.rating || 0);
  });

  const metaEl = $('dirMetaSummary');
  if (metaEl) {
    metaEl.innerHTML = `<span>Showing <b>${filtered.length}</b> of <b>${db.institutions.length}</b> verified institutions</span>
      <span>Click any institution to explore its public profile, programs, faculty and reviews.</span>`;
  }

  const gridEl = $('directoryGrid');
  if (gridEl) {
    if (!filtered.length) {
      gridEl.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;padding:40px">
        <h3>No matching institutions found</h3>
        <p class="muted">Try clearing your search filters or register a new institution on Education.bd.</p>
        <div class="btnrow" style="justify-content:center;margin-top:12px">
          <button class="button ghost sm" onclick="resetDirectoryFilters()">Reset Filters</button>
          <button class="button sm" onclick="openCreateInstitutionFlow()">+ Register Institution</button>
        </div>
      </div>`;
    } else {
      gridEl.innerHTML = filtered.map(renderInstitutionCardHTML).join('');
    }
  }
}

// ==================== COURSE DISCOVERY CATALOG ====================

function resetCourseFilters() {
  if ($('courseSearchInput')) $('courseSearchInput').value = '';
  if ($('courseModeSelect')) $('courseModeSelect').value = 'All';
  if ($('courseInstTypeSelect')) $('courseInstTypeSelect').value = 'All';
  if ($('courseCategorySelect')) $('courseCategorySelect').value = 'All';
  renderCourseCatalog();
}

function renderCourseCatalog() {
  const q = ($('courseSearchInput')?.value || '').trim().toLowerCase();
  const modeVal = $('courseModeSelect')?.value || 'All';
  const instTypeVal = $('courseInstTypeSelect')?.value || 'All';
  const catVal = $('courseCategorySelect')?.value || 'All';

  const modeChips = $('courseCatalogModeChips');
  if (modeChips) {
    modeChips.innerHTML = ['All', 'Online', 'Offline', 'Hybrid'].map(m => {
      const cnt = m === 'All' ? db.courses.length : db.courses.filter(c => c.mode === m).length;
      return `<button class="chip ${modeVal === m ? 'active' : ''}" onclick="$('courseModeSelect').value='${m}';renderCourseCatalog()">${m === 'All' ? 'All Delivery Modes' : m} (${cnt})</button>`;
    }).join('');
  }

  const filtered = db.courses.filter(c => {
    const matchMode = modeVal === 'All' || c.mode === modeVal;
    const matchInstType = instTypeVal === 'All' || c.instType === instTypeVal;
    const matchCat = catVal === 'All' || c.category === catVal;
    const hay = [c.title, c.institutionName, c.instructor, c.category, c.summary, c.level].join(' ').toLowerCase();
    const matchQ = !q || hay.includes(q);
    return matchMode && matchInstType && matchCat && matchQ;
  });

  const meta = $('courseCatalogMeta');
  if (meta) {
    meta.innerHTML = `<span>Showing <b>${filtered.length}</b> of <b>${db.courses.length}</b> courses across partner institutions</span>
      <span>Filter by Online, Offline, or Hybrid delivery mode</span>`;
  }

  const grid = $('courseCatalogGrid');
  if (grid) {
    if (!filtered.length) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;padding:40px">
        <h3>No courses match your current filter</h3>
        <p class="muted">Reset filters to browse all Online, Offline and Hybrid courses.</p>
        <button class="button ghost sm" onclick="resetCourseFilters()">Reset Course Filters</button>
      </div>`;
    } else {
      grid.innerHTML = filtered.map(renderCourseCardHTML).join('');
    }
  }
}

// ==================== PUBLIC INSTITUTION PROFILE ====================

function openPublicProfile(instId, tabName) {
  currentProfileId = instId;
  currentProfileTab = tabName || 'Overview';
  profileCourseMode = 'All';
  showPage('profile');
}

function switchProfileTab(tabName) {
  currentProfileTab = tabName;
  renderPublicProfile(currentProfileId);
}

function previewInstitutionInAdminDemo(instId) {
  const inst = by(db.institutions, instId);
  if (!inst) return;
  db.institute.name = inst.name;
  db.institute.type = inst.type;
  db.institute.campus = inst.location + ' Campus';
  db.institute.session = inst.session || '2026–2027';
  db.institute.board = inst.board || 'Dhaka';
  db.institute.eiin = inst.eiin || '';
  db.institute.phone = inst.phone || '';
  db.institute.address = inst.address || '';
  persist('Switched active demo institution to ' + inst.name);
  showPage('demo');
  notify('Loaded ' + inst.name + ' in Admin Dashboard');
}

function renderPublicProfile(instId) {
  const root = $('publicProfileContainer');
  if (!root) return;
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  currentProfileId = inst.id;

  const instCourses = db.courses.filter(c => c.institutionId === inst.id);
  const filteredCourses = instCourses.filter(c => profileCourseMode === 'All' || c.mode === profileCourseMode);
  const instNotices = ensureInstitutionNotices(inst);
  const instNews = ensureInstitutionNews(inst);
  const reviews = inst.reviews || [];
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + Number(r.rating || 5), 0) / reviews.length).toFixed(1)
    : Number(inst.rating || 4.8).toFixed(1);

  const tabs = [
    ['Overview', '🏛️ Institution Information'],
    ['Notices', '📢 Notice Board (' + instNotices.length + ')'],
    ['News', '📰 News (' + instNews.length + ')'],
    ['Admissions', '🎟️ Admission Information (' + (inst.programs || []).length + ')'],
    ['Courses', '💻 Courses (' + instCourses.length + ')'],
    ['Teachers', '👩‍🏫 Teachers & Instructors (' + (inst.teachers || []).length + ')'],
    ['Reviews', '★ Reviews & Ratings (' + reviews.length + ')']
  ];

  let tabBody = '';

  if (currentProfileTab === 'Overview') {
    tabBody = `
      <div class="profileLayout">
        <div>
          <div class="panel" style="margin-top:0">
            <h3>About ${esc(inst.name)}</h3>
            <p class="muted" style="line-height:1.75;font-size:13px;margin-top:10px">${esc(inst.about)}</p>
            <h4 style="font-size:13px;margin:18px 0 10px">Campus Facilities &amp; Learning Environment</h4>
            <div class="instTags">
              ${(inst.facilities || []).map(f => `<span class="instTag">✓ ${esc(f)}</span>`).join('')}
            </div>
          </div>

          <!-- Official Institutional Notice Board on Overview -->
          <div class="instNoticeBoardPanel">
            <div class="panel-head" style="margin-bottom:12px">
              <div>
                <span class="eyebrow">OFFICIAL CIRCULARS &amp; ANNOUNCEMENTS</span>
                <h3 style="margin:3px 0 0">📢 ${esc(inst.name)} — Notice Board</h3>
              </div>
              <div class="btnrow">
                <button class="table-button" onclick="openPostInstitutionNoticeModal('${inst.id}')">+ Post Notice</button>
                <button class="button ghost sm" onclick="switchProfileTab('Notices')">All Notices (${instNotices.length}) →</button>
              </div>
            </div>
            <div>
              ${instNotices.slice(0, 3).map(n => renderInstitutionNoticeItemHTML(inst.id, n)).join('')}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Academic Programs &amp; Open Admissions (${esc(inst.session)})</h3>
              <button class="button sm" onclick="openPublicAdmissionModal('${inst.id}')">Apply for Admission →</button>
            </div>
            ${table(
      ['Program / Class', 'Seats', 'Fee Structure', 'Deadline', 'Action'],
      (inst.programs || []).map(p => `<tr>
                <td><b>${esc(p.name)}</b><div class="muted">${esc(p.eligibility)}</div></td>
                <td>${esc(p.seats)}</td>
                <td>${esc(p.fee)}</td>
                <td>${esc(p.deadline)}</td>
                <td><button class="table-button" onclick="openPublicAdmissionModal('${inst.id}','${esc(p.name)}')">Apply</button></td>
              </tr>`)
    )}
          </div>
        </div>

        <div>
          <div class="panel" style="margin-top:0">
            <h3>Institution Details &amp; Contact</h3>
            <div style="font-size:12px;line-height:2;color:#385349;margin-top:10px">
              <div><b>Category:</b> ${esc(inst.type)}</div>
              <div><b>EIIN / Code:</b> ${esc(inst.eiin || 'N/A')}</div>
              <div><b>Board / Authority:</b> ${esc(inst.board)}</div>
              <div><b>Academic Session:</b> ${esc(inst.session)}</div>
              <div><b>Location:</b> ${esc(inst.address)}</div>
              <div><b>Phone:</b> ${esc(inst.phone)}</div>
              <div><b>Email:</b> ${esc(inst.email)}</div>
              <div><b>Website:</b> <span style="color:var(--green)">${esc(inst.website)}</span></div>
            </div>
            <div class="btnrow" style="margin-top:16px">
              <button class="button sm" onclick="openPublicAdmissionModal('${inst.id}')">Submit Admission Form</button>
              <button class="button ghost sm" onclick="openJoinInstitutionModal('${inst.id}')">Request to Join</button>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>📌 Latest Pinned Circulars</h3>
              <button class="linkbtn" onclick="switchProfileTab('Notices')">Notice Board →</button>
            </div>
            <div class="notice-list">
              ${instNotices.slice(0, 3).map(n => `
                <article style="cursor:pointer" onclick="openInstitutionNoticeDetailModal('${inst.id}','${n.id}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
                    <span class="noticeCatBadge ${esc(n.category)}">${esc(n.category)}</span>
                    <small class="muted">${esc(n.date)}</small>
                  </div>
                  <b style="font-size:12px;color:var(--ink)">${esc(n.title)}</b>
                </article>
              `).join('')}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Featured Faculty</h3>
              <button class="linkbtn" onclick="switchProfileTab('Teachers')">See all →</button>
            </div>
            <div class="notice-list">
              ${(inst.teachers || []).slice(0, 3).map((rawT, idx) => {
      const t = enrichTeacherProfileData(inst, rawT, idx);
      return `
                <article style="display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer" onclick="openTeacherBioModal('${inst.id}',${idx})">
                  <div style="display:flex;align-items:center;gap:11px;min-width:0">
                    <img src="${esc(t.photo)}" alt="${esc(t.name)}" style="width:42px;height:42px;border-radius:11px;object-fit:cover;border:1.5px solid #cbe5d8;flex-shrink:0" onerror="this.onerror=null;this.src='${t.fallbackSvg}'">
                    <div style="min-width:0">
                      <b style="display:block;font-size:12.5px;color:var(--ink)">${esc(t.name)}</b>
                      <div class="muted" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.role)} · ${esc(t.qualification)}</div>
                    </div>
                  </div>
                  <button class="table-button" onclick="event.stopPropagation();openTeacherBioModal('${inst.id}',${idx})">Profile</button>
                </article>
              `;
    }).join('')}
            </div>
          </div>
        </div>
      </div>

      ${renderInstitutionNewsSectionHTML(inst)}
    `;
  } else if (currentProfileTab === 'News') {
    tabBody = `
      ${renderInstitutionNewsSectionHTML(inst, true)}
    `;
  } else if (currentProfileTab === 'Notices') {
    const noticeCats = ['All', 'Admission', 'Examination', 'Academic', 'Holiday'];
    const filteredNotices = instNotices.filter(n => {
      const mCat = profileNoticeCategory === 'All' || n.category === profileNoticeCategory;
      const mQ = !profileNoticeSearch || [n.title, n.body, n.memoNo, n.category].join(' ').toLowerCase().includes(profileNoticeSearch.toLowerCase());
      return mCat && mQ;
    });

    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <span class="eyebrow">OFFICIAL INSTITUTIONAL NOTICE BOARD</span>
            <h3 style="margin:4px 0 3px">📢 Notices &amp; Circulars Posted by ${esc(inst.name)}</h3>
            <p class="muted" style="margin:0">Official admission circulars, examination routines, academic schedules and holiday announcements.</p>
          </div>
          <button class="button sm" onclick="openPostInstitutionNoticeModal('${inst.id}')">+ Post New Notice</button>
        </div>

        <div class="inputrow" style="align-items:center;justify-content:space-between">
          <div class="chips" style="margin:0">
            ${noticeCats.map(c => `<button class="chip ${profileNoticeCategory === c ? 'active' : ''}" onclick="profileNoticeCategory='${c}';renderPublicProfile('${inst.id}')">${c === 'All' ? 'All Notices (' + instNotices.length + ')' : c}</button>`).join('')}
          </div>
          <input placeholder="Search notices by title or memo number..." value="${esc(profileNoticeSearch)}" oninput="profileNoticeSearch=this.value;renderPublicProfile('${inst.id}')" style="max-width:300px">
        </div>

        <div style="margin-top:14px">
          ${filteredNotices.length
        ? filteredNotices.map(n => renderInstitutionNoticeItemHTML(inst.id, n)).join('')
        : '<div class="empty-state">No notices match your current filter.</div>'}
        </div>
      </div>
    `;
  } else if (currentProfileTab === 'Admissions') {
    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Admission Information — Session ${esc(inst.session)}</h3>
            <p class="muted" style="margin:4px 0 0">Review available seats, eligibility requirements and submit your online application directly.</p>
          </div>
          <button class="button" onclick="openPublicAdmissionModal('${inst.id}')">+ Start Admission Application</button>
        </div>
        ${table(
      ['Program / Class / Department', 'Available Seats', 'Tuition / Fee', 'Eligibility Criteria', 'Application Deadline', 'Apply'],
      (inst.programs || []).map(p => `<tr>
            <td><b>${esc(p.name)}</b></td>
            <td><span class="pill">${esc(p.seats)} seats</span></td>
            <td><b>${esc(p.fee)}</b></td>
            <td>${esc(p.eligibility)}</td>
            <td>${esc(p.deadline)}</td>
            <td><button class="button sm" onclick="openPublicAdmissionModal('${inst.id}','${esc(p.name)}')">Apply Now</button></td>
          </tr>`)
    )}
      </div>
      <div class="two-col">
        <div class="panel">
          <h3>Required Documents for Verification</h3>
          <ul style="font-size:12px;line-height:1.9;color:#425e53;padding-left:18px">
            <li>Birth Certificate or National ID Card (digital copy)</li>
            <li>Recent passport-size photograph</li>
            <li>Previous academic transcript / mark sheet / certificate</li>
            <li>Parent / Guardian contact &amp; NID details</li>
          </ul>
        </div>
        <div class="panel">
          <h3>How Online Admission Works on Education.bd</h3>
          <p class="muted" style="line-height:1.7">1. Submit the online admission application form.<br>
            2. Your application immediately enters ${esc(inst.name)}'s Admission Pipeline.<br>
            3. Once verified and approved by the institution, you can pay admission fees and complete enrollment.</p>
          <button class="button ghost sm" onclick="previewInstitutionInAdminDemo('${inst.id}')">View in Institution Admin Demo ↗</button>
        </div>
      </div>
    `;
  } else if (currentProfileTab === 'Courses') {
    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Courses &amp; Special Programs at ${esc(inst.name)}</h3>
            <p class="muted" style="margin:4px 0 0">Filter by Online, Offline, or Hybrid delivery mode and enroll with instant confirmation.</p>
          </div>
          <div class="chips" style="margin:0">
            ${['All', 'Online', 'Offline', 'Hybrid'].map(m =>
      `<button class="chip ${profileCourseMode === m ? 'active' : ''}" onclick="profileCourseMode='${m}';renderPublicProfile('${inst.id}')">${m}</button>`
    ).join('')}
          </div>
        </div>
        ${filteredCourses.length
        ? `<div class="courseGrid" style="margin-top:16px">${filteredCourses.map(renderCourseCardHTML).join('')}</div>`
        : `<div class="empty-state">No ${esc(profileCourseMode)} courses listed for this institution yet. Try switching the mode filter to "All".</div>`
      }
      </div>
    `;
  } else if (currentProfileTab === 'Teachers') {
    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <span class="eyebrow">ACADEMIC LEADERSHIP &amp; EDUCATORS</span>
            <h3 style="margin:3px 0 0">👩‍🏫 Faculty, Teachers &amp; Instructors at ${esc(inst.name)}</h3>
            <p class="muted" style="margin:4px 0 0">Verified academic credentials, subject specializations, and previous teaching experience.</p>
          </div>
        </div>
        <div class="teacherGrid">
          ${(inst.teachers || []).map((rawT, idx) => {
      const t = enrichTeacherProfileData(inst, rawT, idx);
      const firstPrev = (t.previousExperience || [])[0];
      return `<div class="proTeacherCard">
              <div>
                <div class="proTeacherCardTop">
                  <div class="proTeacherPhotoWrap">
                    <img class="proTeacherPhoto" src="${esc(t.photo)}" alt="${esc(t.name)}" onerror="this.onerror=null;this.src='${t.fallbackSvg}'">
                    <span class="proTeacherVerifiedDot" title="Verified Faculty">✓</span>
                  </div>
                  <div class="proTeacherTitleBlock">
                    <h4>${esc(t.name)}</h4>
                    <div class="proTeacherRoleText">${esc(t.role)}</div>
                    <div class="proTeacherMetaPills">
                      <span class="instTag" style="margin:0">🏛️ ${esc(t.dept)}</span>
                      <span class="instTag" style="margin:0">⏳ ${esc(t.exp)} exp</span>
                    </div>
                  </div>
                </div>

                <div class="proTeacherQualBox" style="margin-top:13px">
                  <div style="font-weight:800;color:#183a2e;margin-bottom:4px">🎓 ${esc(t.qualification)}</div>
                  <div style="color:#49655a">${esc(t.bio)}</div>
                </div>

                ${firstPrev ? `
                  <div class="proTeacherPrevExpPreview" style="margin-top:10px">
                    <small>Previous Experience</small>
                    <b>${esc(firstPrev.role)}</b> · ${esc(firstPrev.institution)} <span class="muted">(${esc(firstPrev.period)})</span>
                  </div>
                ` : ''}
              </div>

              <div class="proTeacherFooter">
                <span class="muted" style="font-size:11px;font-weight:700">${(t.previousExperience || []).length ? `📋 ${(t.previousExperience || []).length} Prior Role(s)` : '🌟 Current Faculty'}</span>
                <button class="button sm" onclick="openTeacherBioModal('${inst.id}',${idx})">View Full Profile →</button>
              </div>
            </div>`;
    }).join('')}
        </div>
      </div>
    `;
  } else if (currentProfileTab === 'Reviews') {
    tabBody = `
      <div class="profileLayout">
        <div>
          <div class="panel" style="margin-top:0">
            <div class="panel-head">
              <h3>Verified Reviews (${reviews.length})</h3>
              <span class="ratingPill" style="font-size:13px">★ ${avgRating} / 5.0</span>
            </div>
            ${reviews.length ? reviews.map(r => `
              <div class="reviewCard">
                <div class="reviewHeader">
                  <div>
                    <b>${esc(r.author)}</b>
                    <span class="muted"> · ${esc(r.role)}</span>
                  </div>
                  <span class="ratingPill">★ ${esc(r.rating)}.0</span>
                </div>
                <p style="font-size:12px;line-height:1.65;color:#365147;margin:0 0 6px">${esc(r.comment)}</p>
                <small class="muted">Posted on ${esc(r.date)}</small>
              </div>
            `).join('') : '<div class="empty-state">No reviews yet. Be the first to share your experience!</div>'}
          </div>
        </div>
        <div>
          <div class="panel" style="margin-top:0">
            <h3>Write a Review</h3>
            <p class="muted">Share your feedback as a student, parent or alumnus of ${esc(inst.name)}.</p>
            <form onsubmit="submitInstitutionReview(event,'${inst.id}')">
              <div class="field">
                <label>Your Name *</label>
                <input name="author" required placeholder="e.g. Mahmudul Islam">
              </div>
              <div class="field">
                <label>Your Role *</label>
                <select name="role" required>
                  <option value="Student">Student</option>
                  <option value="Parent / Guardian">Parent / Guardian</option>
                  <option value="Alumnus">Alumnus</option>
                  <option value="Visitor">Applicant / Visitor</option>
                </select>
              </div>
              <div class="field">
                <label>Rating *</label>
                <select name="rating" required>
                  <option value="5">★★★★★ (5 - Excellent)</option>
                  <option value="4">★★★★☆ (4 - Very Good)</option>
                  <option value="3">★★★☆☆ (3 - Good)</option>
                  <option value="2">★★☆☆☆ (2 - Fair)</option>
                </select>
              </div>
              <div class="field">
                <label>Your Review *</label>
                <textarea name="comment" rows="3" required placeholder="Write about academics, faculty, campus facilities..."></textarea>
              </div>
              <button class="button" type="submit">Publish Review →</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  const heroSlides = ensureInstitutionHeroSlides(inst);
  const activeSlideIdx = ((profileHeroSlideIdx % heroSlides.length) + heroSlides.length) % heroSlides.length;
  const activeSlide = heroSlides[activeSlideIdx] || heroSlides[0];
  const heroSvgFallback = "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500" viewBox="0 0 1200 500">
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#053f35"/>
          <stop offset="55%" stop-color="#087b5b"/>
          <stop offset="100%" stop-color="#149974"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#hg)"/>
      <circle cx="980" cy="110" r="210" fill="rgba(255,255,255,0.08)"/>
      <circle cx="210" cy="420" r="260" fill="rgba(255,255,255,0.06)"/>
    </svg>`
  );

  root.innerHTML = `
    <div class="profileHero">
      <div class="profileCover hasHeroCarousel">
        <div class="profileHeroSlides">
          ${heroSlides.map((s, idx) => `
            <div class="profileHeroSlide ${idx === activeSlideIdx ? 'active' : ''}">
              <img src="${esc(s.image)}" alt="${esc(s.caption)}" onerror="this.onerror=null;this.src='${heroSvgFallback}'">
            </div>
          `).join('')}
        </div>
        <div class="profileHeroOverlay"></div>

        <div class="profileHeroTopBar">
          <div class="profileHeroSlideCaption">
            <span>📸 ${esc(activeSlide.caption)}</span>
            <span style="opacity:0.78">(${activeSlideIdx + 1}/${heroSlides.length})</span>
          </div>
          <div class="profileHeroCarouselControls">
            <div class="profileHeroDotsRow">
              ${heroSlides.map((s, idx) => `
                <button
                  type="button"
                  class="profileHeroDot ${idx === activeSlideIdx ? 'active' : ''}"
                  title="${esc(s.caption)}"
                  onclick="setProfileHeroSlide('${inst.id}', ${idx})"
                ></button>
              `).join('')}
            </div>
            <button type="button" class="heroCarouselArrow" title="Previous Campus Photo" onclick="stepProfileHeroSlide('${inst.id}', -1)">‹</button>
            <button type="button" class="heroCarouselArrow" title="Next Campus Photo" onclick="stepProfileHeroSlide('${inst.id}', 1)">›</button>
          </div>
        </div>

        <div class="profileHeroBottomContent">
          <div class="profileIdentity">
            <div class="profileAvatar">${iconFor[inst.type] || '🏫'}</div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="verifiedBadge" style="background:#ffffff24;color:#fff">✦ ${esc(inst.type)}</span>
                ${inst.verified ? '<span class="verifiedBadge">✓ Education.bd Verified</span>' : ''}
                <span class="verifiedBadge" style="background:#fff4d6;color:#8c5800">★ ${avgRating} (${reviews.length} reviews)</span>
              </div>
              <h1>${esc(inst.name)}</h1>
              <div class="profileSubMeta">
                <span>📍 ${esc(inst.address)}</span>
                <span>🏛️ EIIN/Code: ${esc(inst.eiin)}</span>
                <span>📅 Est. ${esc(inst.established)}</span>
                <span>🎓 ${esc(inst.board)}</span>
              </div>
            </div>
          </div>
          <div class="btnrow">
            <button class="button pink" onclick="openPublicAdmissionModal('${inst.id}')">Apply for Admission ↗</button>
            <button class="button ghost" onclick="openJoinInstitutionModal('${inst.id}')">Join Institution</button>
          </div>
        </div>
      </div>
      <div class="profileQuickStats">
        <div class="profileStatBox"><small>Active Students</small><strong>${Number(inst.studentsCount || 0).toLocaleString()}</strong></div>
        <div class="profileStatBox"><small>Teachers &amp; Faculty</small><strong>${esc(inst.teachersCount)}</strong></div>
        <div class="profileStatBox"><small>Admission Status</small><strong style="color:var(--green)">${esc(inst.admissionStatus)}</strong></div>
        <div class="profileStatBox"><small>Current Session</small><strong>${esc(inst.session)}</strong></div>
      </div>
    </div>

    <div class="profileTabs">
      ${tabs.map(([key, label]) =>
    `<button class="profileTabBtn ${currentProfileTab === key ? 'active' : ''}" onclick="switchProfileTab('${key}')">${label}</button>`
  ).join('')}
    </div>

    ${tabBody}
  `;
}

// ==================== STEP 1 INTERACTIVE MODALS & SIMULATIONS ====================

function openPublicAdmissionModal(instId, defaultProgram = '') {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const progOptions = (inst.programs || []).map(p =>
    `<option value="${esc(p.name)}" ${p.name === defaultProgram ? 'selected' : ''}>${esc(p.name)} (${esc(p.fee)})</option>`
  ).join('');

  modal(`
    <h2>Admission Application</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b> · Session ${esc(inst.session)}</p>
    <form onsubmit="submitPublicAdmission(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field wide">
          <label>Applying for Class / Program / Department *</label>
          <select name="class" required>
            ${progOptions || `<option value="General Admission">General Admission</option>`}
          </select>
        </div>
        <div class="field">
          <label>Applicant Full Name *</label>
          <input name="name" required placeholder="Student full name">
        </div>
        <div class="field">
          <label>Date of Birth *</label>
          <input name="dob" type="date" value="2010-05-15" required>
        </div>
        <div class="field">
          <label>Parent / Guardian Name *</label>
          <input name="guardian" required placeholder="Father / Mother / Guardian">
        </div>
        <div class="field">
          <label>Contact Phone Number *</label>
          <input name="phone" required placeholder="017XXXXXXXX">
        </div>
        <div class="field">
          <label>Email Address</label>
          <input name="email" type="email" placeholder="applicant@email.com">
        </div>
        <div class="field">
          <label>Previous GPA / Result</label>
          <input name="prevResult" placeholder="e.g. GPA 5.00 / Class 7 Pass">
        </div>
        <div class="field wide">
          <label>Present Address *</label>
          <input name="address" required placeholder="House, Road, Thana, District">
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Submit Admission Application →</button>
      </footer>
    </form>
  `);
}

function submitPublicAdmission(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId) || db.institutions[0];
  const d = Object.fromEntries(new FormData(e.target).entries());
  const appId = nextSeq('APP', db.admissions);
  const newApp = {
    id: appId,
    name: d.name.trim(),
    class: d.class,
    phone: d.phone.trim(),
    guardian: d.guardian.trim(),
    status: 'Pending',
    invoiceId: '',
    studentId: '',
    institutionId: inst.id,
    institutionName: inst.name
  };
  db.admissions.unshift(newApp);
  persist(`New admission application ${appId} submitted to ${inst.name}`);
  modal(`
    <div style="text-align:center;padding:12px 6px">
      <div style="font-size:44px;margin-bottom:8px">✅</div>
      <h2>Admission Application Submitted!</h2>
      <p class="muted">Tracking ID: <b>${esc(appId)}</b> · Institution: <b>${esc(inst.name)}</b></p>
      <div class="panel" style="text-align:left">
        <div><b>Applicant:</b> ${esc(newApp.name)}</div>
        <div><b>Program / Class:</b> ${esc(newApp.class)}</div>
        <div><b>Guardian:</b> ${esc(newApp.guardian)} (${esc(newApp.phone)})</div>
        <div><b>Status:</b> <span class="pill Pending">Pending Verification</span></div>
      </div>
      <p class="muted">This application has been added to the shared database and can be reviewed inside the Institution Admin Demo.</p>
      <div class="btnrow" style="justify-content:center;margin-top:14px">
        <button class="button ghost" onclick="closeModal()">Done</button>
        <button class="button" onclick="closeModal();active='Admissions';previewInstitutionInAdminDemo('${inst.id}')">View in Admin Admissions ↗</button>
      </div>
    </div>
  `);
  refresh();
}

function openCourseDetailModal(courseId) {
  const c = by(db.courses, courseId);
  if (!c) return;
  modal(`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
      <span class="modeBadge ${esc(c.mode)}">● ${esc(c.mode)} Mode</span>
      <span class="verifiedBadge">${esc(c.category)}</span>
      <span class="ratingPill">★ ${Number(c.rating).toFixed(1)}</span>
    </div>
    <h2>${esc(c.title)}</h2>
    <p class="muted">Offered by <b style="color:var(--green);cursor:pointer" onclick="closeModal();openPublicProfile('${c.institutionId}')">${esc(c.institutionName)} ↗</b></p>
    <p style="font-size:13px;line-height:1.7">${esc(c.summary)}</p>
    <div class="courseMetaList" style="margin:14px 0">
      <div>👩‍🏫 Instructor: <b>${esc(c.instructor)}</b></div>
      <div>⏱️ Duration: <b>${esc(c.duration)}</b></div>
      <div>🗓️ Schedule: <b>${esc(c.schedule)}</b></div>
      <div>🎯 Level: <b>${esc(c.level)}</b></div>
      <div>💺 Capacity: <b>${esc(c.seats)} seats / batch</b></div>
      <div>💳 Course Fee: <b>${money(c.fee)}</b></div>
    </div>
    <h4 style="font-size:13px;margin:14px 0 8px">Course Syllabus &amp; Learning Modules</h4>
    <ul style="font-size:12px;line-height:1.85;color:#355247;padding-left:18px;margin-bottom:18px">
      ${(c.modules || []).map(m => `<li>${esc(m)}</li>`).join('')}
    </ul>
    <footer>
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
      <button class="button" type="button" onclick="openCourseEnrollModal('${c.id}')">Enroll in Course (${money(c.fee)}) →</button>
    </footer>
  `);
}

function openCourseEnrollModal(courseId) {
  const c = by(db.courses, courseId);
  if (!c) return;
  modal(`
    <h2>Course Enrollment</h2>
    <p class="muted"><b>${esc(c.title)}</b> · ${esc(c.institutionName)}</p>
    <form onsubmit="submitCourseEnrollment(event,'${c.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Learner Full Name *</label>
          <input name="name" required placeholder="Your full name">
        </div>
        <div class="field">
          <label>Phone Number *</label>
          <input name="phone" required placeholder="017XXXXXXXX">
        </div>
        <div class="field">
          <label>Email Address *</label>
          <input name="email" type="email" required placeholder="you@example.com">
        </div>
        <div class="field">
          <label>Preferred Participation Mode *</label>
          <select name="mode">
            <option value="${esc(c.mode)}">${esc(c.mode)} (Default)</option>
            <option value="Online">Online Live</option>
            <option value="Offline">Offline Campus</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
        <div class="field wide">
          <label>Current Education / Occupation</label>
          <input name="background" placeholder="e.g. HSC Student / University 2nd Year / Job Seeker">
        </div>
      </div>
      <div class="panel" style="padding:12px 14px;margin:6px 0 14px;font-size:12px">
        <b>Fee Summary:</b> ${money(c.fee)} · Schedule: ${esc(c.schedule)}
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Confirm Course Enrollment →</button>
      </footer>
    </form>
  `);
}

function submitCourseEnrollment(e, courseId) {
  e.preventDefault();
  const c = by(db.courses, courseId);
  if (!c) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const enrId = uid('ENR');
  c.enrolled = Number(c.enrolled || 0) + 1;
  db.courseEnrollments.unshift({
    id: enrId,
    courseId: c.id,
    courseTitle: c.title,
    institutionId: c.institutionId,
    institutionName: c.institutionName,
    learner: d.name.trim(),
    phone: d.phone.trim(),
    email: d.email.trim(),
    mode: d.mode,
    date: today()
  });
  persist(`Enrolled ${d.name} in ${c.title} (${enrId})`);
  modal(`
    <div style="text-align:center;padding:12px">
      <div style="font-size:44px;margin-bottom:8px">🎓</div>
      <h2>Enrollment Confirmed!</h2>
      <p class="muted">Enrollment ID: <b>${esc(enrId)}</b></p>
      <div class="panel" style="text-align:left;font-size:12px;line-height:1.8">
        <div><b>Course:</b> ${esc(c.title)}</div>
        <div><b>Institution:</b> ${esc(c.institutionName)}</div>
        <div><b>Learner:</b> ${esc(d.name)} (${esc(d.phone)})</div>
        <div><b>Delivery Mode:</b> ${esc(d.mode)}</div>
        <div><b>Class Schedule:</b> ${esc(c.schedule)}</div>
      </div>
      <button class="button" onclick="closeModal()">Back to Courses</button>
    </div>
  `);
  refresh();
}

function openOpportunityModal(oppId) {
  const o = by(db.opportunities, oppId);
  if (!o) return;
  modal(`
    <span class="verifiedBadge">${esc(o.type)}</span>
    <h2 style="margin-top:8px">${esc(o.title)}</h2>
    <p class="muted">${esc(o.institutionName)} · Deadline: <b>${esc(o.deadline)}</b></p>
    <div class="panel" style="font-size:12px;line-height:1.7">
      <div><b>Benefit / Award:</b> ${esc(o.benefit)}</div>
      <div><b>Eligibility:</b> ${esc(o.eligibility)}</div>
      <p style="margin:8px 0 0">${esc(o.summary)}</p>
    </div>
    <form onsubmit="submitOpportunityApplication(event,'${o.id}')">
      <div class="formgrid">
        <div class="field"><label>Applicant Name *</label><input name="name" required placeholder="Your full name"></div>
        <div class="field"><label>Phone Number *</label><input name="phone" required placeholder="017XXXXXXXX"></div>
        <div class="field wide"><label>Current Institution &amp; GPA / Qualification *</label><input name="qualification" required placeholder="e.g. HSC GPA 5.00, Dhaka Imperial College"></div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Submit Opportunity Application →</button>
      </footer>
    </form>
  `);
}

function submitOpportunityApplication(e, oppId) {
  e.preventDefault();
  const o = by(db.opportunities, oppId);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const id = uid('OPP-APP');
  db.opportunityApplications.unshift({ id, oppId, title: o?.title, applicant: d.name, phone: d.phone, date: today() });
  persist(`Opportunity application ${id} submitted for ${o?.title}`);
  closeModal();
  notify('Application submitted for ' + (o?.title || 'Opportunity'));
}

function enrichTeacherProfileData(inst, rawT, idx = 0) {
  if (!rawT) return null;
  const nameLower = (rawT.name || '').toLowerCase();
  const isFemale = ['dr. salma', 'shabana', 'nusrat', 'farzana', 'tahmina', 'nasrin', 'fatema', 'ayesha', 'rubina', 'sharmin', 'begum', 'akhter', 'khatun', 'sultana', 'chowdhury'].some(k => nameLower.includes(k));

  const malePortraits = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
  ];
  const femalePortraits = [
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
  ];

  const initials = (rawT.name || 'ED').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const fallbackSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064d42"/>
          <stop offset="100%" stop-color="#087b5b"/>
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="28" fill="url(#tg)"/>
      <text x="80" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="48" font-weight="800" fill="#ffffff">${initials}</text>
    </svg>`
  );

  const photo = rawT.photo || (isFemale
    ? femalePortraits[idx % femalePortraits.length]
    : malePortraits[idx % malePortraits.length]);

  const yearsNum = parseInt(String(rawT.exp || '8'), 10) || 8;
  let previousExperience = Array.isArray(rawT.previousExperience) ? rawT.previousExperience : null;

  if (!previousExperience) {
    if (yearsNum >= 10) {
      previousExperience = [
        {
          role: `Senior Lecturer (${rawT.dept || 'Academic Faculty'})`,
          institution: inst?.type === 'University' ? 'Dhaka University Affiliated Research Cell' : 'Notre Dame College / Residential Model Campus',
          period: '2017 – 2022 (5 Years)',
          highlights: `Coordinated curriculum modernization, mentored national olympiad finalists, and led faculty assessment committees in ${rawT.dept || 'core subjects'}.`
        },
        {
          role: `Subject Teacher & Academic Mentor`,
          institution: 'Ideal School & College, Motijheel',
          period: '2013 – 2017 (4 Years)',
          highlights: 'Delivered classroom and laboratory instruction, achieving a 99% board examination distinction rate.'
        }
      ];
    } else if (yearsNum >= 5) {
      previousExperience = [
        {
          role: `Lecturer / Instructor in ${rawT.dept || 'Academics'}`,
          institution: inst?.type === 'Training Center' ? 'BASIS Institute of Technology & Management (BITM)' : 'Viqarunnisa Noon School & College',
          period: '2019 – 2023 (4 Years)',
          highlights: `Designed interactive lesson modules, supervised student projects, and conducted board exam preparation workshops.`
        }
      ];
    } else {
      previousExperience = [];
    }
  }

  const specializations = Array.isArray(rawT.specializations) && rawT.specializations.length
    ? rawT.specializations
    : [
      `${rawT.dept || 'Core Subject'} Curriculum & Pedagogy`,
      'Board & Competitive Exam Mentorship',
      'Outcome-Based Assessment & Lab Research'
    ];

  const emailSlug = (rawT.name || 'faculty').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$|/g, '');
  const email = rawT.email || `${emailSlug}@${(inst?.website || 'education.bd').replace(/^https?:\/\//, '')}`;

  return {
    ...rawT,
    photo,
    fallbackSvg,
    email,
    specializations,
    previousExperience
  };
}

function openTeacherBioModal(instId, idx) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  const rawT = inst?.teachers?.[idx];
  if (!rawT) return;
  const t = enrichTeacherProfileData(inst, rawT, idx);
  const relatedCourses = db.courses.filter(c => c.institutionId === instId && c.instructor === t.name);

  modal(`
    <div class="teacherModalHero">
      <img class="teacherModalPhoto" src="${esc(t.photo)}" alt="${esc(t.name)}" onerror="this.onerror=null;this.src='${t.fallbackSvg}'">
      <div class="teacherModalHeroInfo">
        <span class="verifiedBadge" style="background:rgba(255,255,255,0.2);color:#ffffff">✓ Education.bd Verified Educator</span>
        <h2>${esc(t.name)}</h2>
        <div class="teacherModalRoleLine">${esc(t.role)} · <b>${esc(inst.name)}</b></div>
        <div class="teacherModalHeroBadges">
          <span class="teacherHeroPill">🏛️ ${esc(t.dept)}</span>
          <span class="teacherHeroPill">⏳ ${esc(t.exp)} Teaching Experience</span>
          <span class="teacherHeroPill">✉️ ${esc(t.email)}</span>
        </div>
      </div>
    </div>

    <div class="teacherModalStatsGrid">
      <div class="teacherModalStatCard">
        <small>Department / Faculty</small>
        <strong>${esc(t.dept)}</strong>
      </div>
      <div class="teacherModalStatCard">
        <small>Academic Qualification</small>
        <strong>${esc(t.qualification)}</strong>
      </div>
      <div class="teacherModalStatCard">
        <small>Total Experience</small>
        <strong>${esc(t.exp)} (${(t.previousExperience || []).length + 1} Institutions)</strong>
      </div>
    </div>

    <div class="teacherModalSection">
      <h4>📖 Academic Biography &amp; Specializations</h4>
      <p style="font-size:12.5px;line-height:1.75;color:#2c4a3e;margin:0 0 10px">${esc(t.bio)}</p>
      <div class="instTags" style="margin:0">
        ${(t.specializations || []).map(s => `<span class="instTag">✓ ${esc(s)}</span>`).join('')}
      </div>
    </div>

    <div class="teacherModalSection">
      <h4>💼 Career &amp; Previous Teaching Experience</h4>
      <div class="teacherExpTimeline">
        <div class="teacherExpItem currentRole">
          <div class="teacherExpHeader">
            <b>${esc(t.role)} (${esc(t.dept)})</b>
            <span class="teacherExpPeriod">Present · Active Role</span>
          </div>
          <div class="teacherExpOrg">${iconFor[inst.type] || '🏫'} ${esc(inst.name)}</div>
          <p class="teacherExpDesc">${esc(t.bio)}</p>
        </div>

        ${(t.previousExperience || []).length ? t.previousExperience.map(exp => `
          <div class="teacherExpItem">
            <div class="teacherExpHeader">
              <b>${esc(exp.role)}</b>
              <span class="teacherExpPeriod">${esc(exp.period)}</span>
            </div>
            <div class="teacherExpOrg">🏛️ ${esc(exp.institution)}</div>
            <p class="teacherExpDesc">${esc(exp.highlights)}</p>
          </div>
        `).join('') : `
          <div class="muted" style="font-size:11.5px;padding:4px 0">No prior external institution experience listed (joined ${esc(inst.name)} directly).</div>
        `}
      </div>
    </div>

    ${relatedCourses.length ? `
      <div class="teacherModalSection" style="margin-bottom:0">
        <h4>💻 Courses Taught on Education.bd (${relatedCourses.length})</h4>
        <div class="notice-list">
          ${relatedCourses.map(c => `<article style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <div>
              <b>${esc(c.title)}</b>
              <div class="muted">${esc(c.mode)} Mode · ${money(c.fee)}</div>
            </div>
            <button class="table-button" onclick="openCourseDetailModal('${c.id}')">View Course →</button>
          </article>`).join('')}
        </div>
      </div>
    ` : ''}

    <footer style="margin-top:16px">
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
    </footer>
  `);
}

function openJoinInstitutionModal(instId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  modal(`
    <h2>Request to Join Institution</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b></p>
    <form onsubmit="submitJoinInstitutionRequest(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Your Full Name *</label>
          <input name="name" required placeholder="Full name">
        </div>
        <div class="field">
          <label>Requested Role *</label>
          <select name="role" required>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
            <option value="Parent / Guardian">Parent / Guardian</option>
            <option value="Staff">Staff</option>
          </select>
        </div>
        <div class="field">
          <label>Phone / Email *</label>
          <input name="contact" required placeholder="Email or mobile number">
        </div>
        <div class="field">
          <label>Student / Employee / Reference ID (if any)</label>
          <input name="refId" placeholder="Optional ID">
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Send Membership Request →</button>
      </footer>
    </form>
  `);
}

function submitJoinInstitutionRequest(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const reqId = uid('REQ');
  db.joinRequests.unshift({
    id: reqId,
    institutionId: instId,
    institutionName: inst?.name || '',
    name: d.name,
    role: d.role,
    contact: d.contact,
    status: 'Pending',
    date: today()
  });
  persist(`Membership request (${d.role}) sent to ${inst?.name}`);
  closeModal();
  notify(`Membership request sent to ${inst?.name} as ${d.role}`);
}

function submitInstitutionReview(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId);
  if (!inst) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  if (!Array.isArray(inst.reviews)) inst.reviews = [];
  inst.reviews.unshift({
    author: d.author.trim(),
    role: d.role,
    rating: Number(d.rating || 5),
    date: today(),
    comment: d.comment.trim()
  });
  const avg = inst.reviews.reduce((s, r) => s + Number(r.rating), 0) / inst.reviews.length;
  inst.rating = Number(avg.toFixed(1));
  persist(`New review posted for ${inst.name}`);
  renderPublicProfile(instId);
  notify('Thank you! Your review has been published.');
}

// ==================== AUTH & EXISTING ADMIN DEMO (PRESERVED & INTEGRATED) ====================

function renderAuth() {
  const root = $('authPage');
  if (!root) return;
  const register = authMode === 'register';
  root.innerHTML = `<div class="login-box"><div class="brand" style="margin-bottom:15px"><i>✦</i>Education<span>.bd</span></div>
 <h2>${register ? 'Create account or institution' : 'Welcome back'}</h2>
 <p class="muted">${register ? 'Register your personal account or configure an institution to preview Education.bd.' : 'This is a demo. Click Log in to open the dashboard — no credentials are checked.'}</p>
 <form id="eduAuthForm" onsubmit="return authMode==='register'?submitAuth(event):demoAutoLogin(event)" onkeydown="if(authMode==='login' && event.key==='Enter'){event.preventDefault();demoAutoLogin(event)}" novalidate>
 ${register ? `<div class="field"><label>Your full name *</label><input name="name" type="text" required placeholder="Full name"></div>
 <div class="field"><label>Institution name (optional for personal account, or enter to register campus)</label><input name="school" type="text" placeholder="e.g. Dhaka Model School (or leave blank)"></div>
 <div class="field"><label>Institution category</label><select name="type">${types.map(t => `<option>${t}</option>`).join('')}</select></div>` : ''}
 <div class="field"><label>Email or username ${register ? '*' : '(optional)'}</label><input name="email" type="text" autocomplete="off" placeholder="Enter anything or leave blank" ${register ? 'required' : ''}></div>
 <div class="field"><label>Password ${register ? '*' : '(optional)'}</label><input name="password" type="password" autocomplete="off" placeholder="No password required for demo" ${register ? 'required' : ''}></div>
 <p id="eduAuthError" style="display:none;color:#b42318;background:#fff1f0;padding:10px;border-radius:8px;font-size:12px" role="alert"></p>
 <button class="button" type="${register ? 'submit' : 'button'}" ${register ? '' : 'onclick="demoAutoLogin(event)"'}>${register ? 'Create demo account →' : 'Log in to dashboard →'}</button></form>
 <p class="auth-note">Demo mode: no password is verified. Do not enter real credentials.</p>
 <div style="text-align:center;margin-top:18px"><button class="login-switch" onclick="openAuth('${register ? 'login' : 'register'}')">${register ? 'Already have an account? Log in' : 'New to Education.bd? Create an account'}</button></div>
 <button class="linkbtn" onclick="changePage('home')" style="display:block;margin:12px auto">← Back to public website</button></div>`;
}

function demoAutoLogin(e) {
  if (e && e.preventDefault) e.preventDefault();
  try {
    const form = document.getElementById('eduAuthForm');
    const emailField = form && form.elements && typeof form.elements.namedItem === 'function' ? form.elements.namedItem('email') : null;
    const name = emailField ? String(emailField.value || '').trim() : '';
    session = name || 'Demo Administrator';
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
    active = 'Overview'; subtab = ''; search = '';
    changePage('demo');
    notify('Welcome to the Education.bd demo dashboard');
  } catch (error) {
    console.error('Demo login problem', error);
    try {
      page = 'demo'; document.body.classList.add('admin-mode');
      ['homePage', 'authPage', 'directoryPage', 'coursesPage', 'profilePage', 'accountPage', 'studentPage'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
      document.getElementById('demoPage')?.classList.remove('hidden');
      let msg = document.getElementById('eduAuthError'); if (msg) { msg.textContent = 'Unable to display dashboard: ' + error.message; msg.style.display = 'block'; }
    } catch (_) { }
  }
  return false;
}

function submitAuth(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (authMode === 'login') return demoAutoLogin(e);
  const form = (e && e.target && e.target.tagName === 'FORM') ? e.target : $('eduAuthForm');
  if (!form) return false;
  const data = new FormData(form);
  const username = String(data.get('email') || '').trim();
  const password = String(data.get('password') || '').trim();
  const error = $('eduAuthError');
  function fail(msg) { if (error) { error.textContent = msg; error.style.display = 'block'; } else notify(msg); return false; }
  if (authMode === 'register' && (!username || !password)) return fail('Please enter a username and password to create the demo account.');
  if (authMode === 'register') {
    const instituteName = String(data.get('school') || '').trim();
    const adminName = String(data.get('name') || '').trim();
    if (!adminName) return fail('Please enter your full name.');
    if (instituteName) {
      const instType = String(data.get('type') || 'School');
      db.institute.name = instituteName;
      db.institute.type = instType;
      if (!db.institutions.some(i => i.name.toLowerCase() === instituteName.toLowerCase())) {
        db.institutions.unshift({
          id: uid('INST'),
          name: instituteName,
          type: instType,
          location: 'Dhaka',
          address: 'Dhaka, Bangladesh',
          eiin: 'NEW-2026',
          established: 2026,
          verified: true,
          rating: 5.0,
          studentsCount: 120,
          teachersCount: 12,
          admissionStatus: 'Admissions Open',
          session: '2026–2027',
          board: 'National Curriculum',
          phone: '+880 1700-000000',
          email: username,
          website: 'edu.bd',
          tagline: `${instType} managed on Education.bd Unified Platform.`,
          about: `${instituteName} is a newly registered ${instType} on Education.bd offering modern academic management and digital student services.`,
          facilities: ['Smart Classrooms', 'Digital Attendance', 'Online Fee Portal'],
          programs: [{ name: 'General Admission 2026–2027', seats: 50, fee: '৳ 3,000 / month', deadline: '2026-12-31', eligibility: 'Open for eligible applicants' }],
          teachers: [{ name: adminName, role: 'Principal / Administrator', dept: 'Administration', qualification: 'M.Ed. / Academic Leadership', exp: '10 years', bio: 'Founding administrator.' }],
          reviews: []
        });
      }
    }
    if (!db.users.some(u => u.email === username)) db.users.push({ name: adminName, email: username, role: 'Admin' });
    persist('Demo account created for ' + adminName);
  }
  session = username || 'Demo Administrator';
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  active = authMode === 'register' ? 'Institute Settings' : 'Overview';
  try { changePage('demo'); notify('Signed in to demo dashboard'); } catch (err) {
    console.error('Education.bd dashboard error:', err);
    return fail('Dashboard could not open: ' + err.message);
  }
  return false;
}

function renderSide() {
  let isAdmin = page === 'demo';
  if ($('sidebarLinks')) {
    $('sidebarLinks').innerHTML = menu.map(m => `<div class="navitem ${active === m[1] && isAdmin ? 'active' : ''}" onclick="navigateModule('${m[1]}')"><span class="ico">${m[0]}</span>${m[1]}</div>`).join('');
  }
  if ($('instituteName')) $('instituteName').textContent = db.institute.name;
  if ($('instituteType')) $('instituteType').textContent = db.institute.type + ' · ' + db.institute.campus;
  if ($('instituteIcon')) $('instituteIcon').textContent = iconFor[db.institute.type] || '🏫';
  if ($('dashInstitutionTitle')) $('dashInstitutionTitle').textContent = (iconFor[db.institute.type] || '🏫') + ' ' + db.institute.name + ' · ' + db.institute.campus;
}

function navigateModule(mod) {
  active = mod;
  subtab = '';
  search = '';
  showPage('demo');
  $('sidebar').classList.remove('open');
}

function beginInstitute(type) {
  openCreateInstitutionFlow(type);
}

function renderFeatures() {
  let chips = $('featureChips');
  if (!chips) return;
  chips.innerHTML = ['All', 'Academic', 'Administration', 'Finance'].map(x => `<button class="chip ${x === window.fcat ? 'active' : ''}" onclick="window.fcat='${x}';renderFeatures()">${x}</button>`).join('');
  let names = menu.slice(1, 13).filter(m => !window.fcat || window.fcat === 'All' || (window.fcat === 'Finance' ? ['Fee Payment', 'Reports'].includes(m[1]) : window.fcat === 'Academic' ? ['Admissions', 'Students', 'Classes & Subjects', 'Attendance', 'Examinations', 'Academic Calendar', 'Homework & LMS'].includes(m[1]) : ['Parents', 'Staff'].includes(m[1])));
  $('featureGrid').innerHTML = names.map(m => `<div class="feature" onclick="navigateModule('${m[1]}')"><div class="ficon">${m[0]}</div><b>${m[1]}</b><p>Explore interactive records, forms and linked workflows.</p><a>Explore module →</a></div>`).join('');
  $('featureSeeAll').textContent = 'Explore all modules ↗';
}

function expandFeatures() {
  window.fcat = 'All';
  renderFeatures();
}

function renderPortals() {
  const el = $('portalCards');
  if (!el) return;
  const roles = [
    ['🌐', 'Public Visitor', 'Browse verified institutions, courses, scholarships and public profiles.', "showPage('directory')", 'Browse Directory →'],
    ['🎓', 'Student', 'Track classes, courses, homework, exams, results and certificates.', "openAuth('register')", 'Student Access →'],
    ['👩‍🏫', 'Teacher', 'Manage assigned classes, attendance, homework and marks entry.', "openAuth('register')", 'Teacher Access →'],
    ['👪', 'Parent / Guardian', 'Monitor children’s attendance, routine, results and fee payments.', "openAuth('register')", 'Parent Access →'],
    ['💼', 'Staff', 'Role-based workspaces for accounts, library, admission & office tasks.', "openAuth('register')", 'Staff Access →'],
    ['🏛️', 'Institution Owner', 'Register and govern one or multiple campuses on Education.bd.', "openCreateInstitutionFlow()", 'Create Institution →'],
    ['👔', 'Institution Administrator', 'Full ERP dashboard for admissions, academics, HR and finance.', "showPage('demo')", 'Open Admin Demo →'],
    ['🛡️', 'Education.bd Super Admin', 'Platform-wide verification, moderation, subscriptions and analytics.', "notify('Super Admin workspace is scheduled in the upcoming steps')", 'Platform Governance →']
  ];
  el.innerHTML = roles.map(p => `<div class="feature" onclick="${p[3]}"><div class="ficon">${p[0]}</div><b>${p[1]}</b><p>${p[2]}</p><a>${p[4]}</a></div>`).join('');
}

function searchFeatures(v) {
  let r = $('searchResults');
  if (!r) return;
  const q = v.trim().toLowerCase();
  if (!q) {
    r.classList.add('hidden');
    return;
  }
  const instMatches = db.institutions.filter(i =>
    [i.name, i.type, i.location, i.eiin].join(' ').toLowerCase().includes(q)
  ).slice(0, 4);

  const courseMatches = db.courses.filter(c =>
    [c.title, c.institutionName, c.mode, c.category].join(' ').toLowerCase().includes(q)
  ).slice(0, 4);

  const modMatches = menu.filter(m => m[1].toLowerCase().includes(q)).slice(0, 4);

  let html = '';
  if (instMatches.length) {
    html += `<div class="searchGroupTitle">Verified Institutions</div>` +
      instMatches.map(i => `<button onclick="$('globalSearch').value='';$('searchResults').classList.add('hidden');openPublicProfile('${i.id}')">${iconFor[i.type] || '🏫'} <b>${esc(i.name)}</b> <span class="muted">· ${esc(i.location)}</span></button>`).join('');
  }
  if (courseMatches.length) {
    html += `<div class="searchGroupTitle">Courses &amp; Programs</div>` +
      courseMatches.map(c => `<button onclick="$('globalSearch').value='';$('searchResults').classList.add('hidden');openCourseDetailModal('${c.id}')">💻 <b>${esc(c.title)}</b> <span class="muted">· ${esc(c.mode)}</span></button>`).join('');
  }
  if (modMatches.length) {
    html += `<div class="searchGroupTitle">ERP Dashboard Modules</div>` +
      modMatches.map(m => `<button onclick="$('globalSearch').value='';$('searchResults').classList.add('hidden');navigateModule('${m[1]}')">${m[0]} ${esc(m[1])}</button>`).join('');
  }

  r.classList.remove('hidden');
  r.innerHTML = html || '<p class="muted" style="padding:12px 15px;margin:0">No matching institutions, courses or modules.</p>';
}

function scrollToId(id) {
  changePage('home');
  setTimeout(() => (document.getElementById(id) || document.body).scrollIntoView({ behavior: 'smooth' }), 60);
}

function openModal(mode) {
  if (mode === 'contact') {
    modal(`<h2>Request a product demo</h2><p class="muted">Frontend-only example form — nothing is sent to a server.</p><form onsubmit="event.preventDefault();closeModal();notify('Example request submitted locally')"><div class="field"><label>Name</label><input required></div><div class="field"><label>Email</label><input type="email" required></div><div class="field"><label>Institute</label><input required></div><button class="button">Submit preview request</button></form>`);
  } else if (mode === 'admit') navigateModule('Admissions');
  else openEditor(mode);
}

function openInstituteSetup() {
  navigateModule('Institute Settings');
}

function header(title, desc, act = '') {
  return `<div class="demoTitle"><div><div class="admin-crumb">Education.bd / ${esc(title)}</div><h2>${esc(title)}</h2><p>${desc}</p></div>${act}</div>`;
}

function table(headers, rows) {
  return `<div class="tableWrap"><table class="dash-table"><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.join('') : `<tr><td colspan="${headers.length}" class="empty-state">No records yet. Add an item to get started.</td></tr>`}</tbody></table></div>`;
}

function button(label, fn, cl = '') {
  return `<button class="button sm ${cl}" onclick="${fn}">${label}</button>`;
}

function small(label, fn) {
  return `<button class="table-button" onclick="${fn}">${label}</button>`;
}

function status(s) {
  return `<span class="pill ${esc(s)}">${esc(s)}</span>`;
}

function panel(title, content, right = '') {
  return `<div class="panel"><div class="panel-head"><h3>${title}</h3>${right}</div>${content}</div>`;
}

function nextSeq(p, arr) {
  let i = arr.length + 1;
  let id;
  do { id = p + '-' + String(i++).padStart(4, '0'); } while (arr.some(x => x.id === id));
  return id;
}

function filterBox(placeholder = 'Search records...') {
  return `<div class="inputrow"><input placeholder="${placeholder}" value="${esc(search)}" oninput="search=this.value;renderDemo()" aria-label="Search records"></div>`;
}

function matches(r) {
  return !search || Object.values(r).join(' ').toLowerCase().includes(search.toLowerCase());
}

function stat(label, value, sub = '') {
  return `<div class="stat"><small>${label}</small><strong>${value}</strong><span>${sub}</span></div>`;
}

function counts() {
  let billed = db.invoices.reduce((s, x) => s + Number(x.amount), 0),
    paid = db.payments.reduce((s, x) => s + Number(x.amount), 0),
    exp = db.expenses.reduce((s, x) => s + Number(x.amount), 0);
  return {
    billed,
    paid,
    exp,
    due: billed - paid,
    active: db.students.filter(x => x.status === 'Active').length,
    pending: db.admissions.filter(x => x.status === 'Pending' || x.status === 'Verified').length
  };
}

function viewOverview() {
  let c = counts(), date = today(), at = db.attendance.filter(x => x.date === date), present = at.filter(x => x.status === 'Present').length, percent = at.length ? Math.round(present / at.length * 100) + '%' : '—';
  let s = `<div class="stats-grid">${stat('Active students', c.active, 'Student directory')}${stat('Staff members', db.staff.length, 'Institute employees')}${stat('Pending admissions', c.pending, 'Needs action')}${stat('Outstanding fees', money(c.due), 'Invoices less payments')}</div><div class="two-col">${panel('Daily operations', `<div class="mini-cards"><div>Attendance today<b>${percent}</b></div><div>Collections<b>${money(c.paid)}</b></div><div>Expenses<b>${money(c.exp)}</b></div></div><div class="tabbar">${button('+ Application', "navigateModule('Admissions')")}${button('Mark attendance', "navigateModule('Attendance')", 'ghost')}${button('Collect fees', "navigateModule('Fee Payment')", 'ghost')}</div>`)}${panel('Admission pipeline', table(['Applicant', 'Class', 'Status', 'Next step'], db.admissions.slice(0, 5).map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.class)}</td><td>${status(x.status)}</td><td>${small('Open', `openAdmission('${x.id}')`)}</td></tr>`)))}</div>${panel('Recent activity', db.logs.length ? `<div class="notice-list">${db.logs.slice(0, 8).map(x => `<article><b>${esc(x.text)}</b><div class="muted">${esc(x.at)}</div></article>`).join('')}</div>` : '<p class="muted">No changes yet. Try creating a record.</p>')}`;
  return s;
}

function viewAdmissions() {
  let rows = db.admissions.filter(matches).map(x => `<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.id)} · ${esc(x.phone)}</div></td><td>${esc(x.class)}</td><td>${esc(x.guardian)}</td><td>${status(x.status)}</td><td><div class="btnrow">${small('Manage', `openAdmission('${x.id}')`)}</div></td></tr>`);
  return filterBox() + panel('Applications', table(['Applicant', 'Class / Program', 'Guardian', 'Status', 'Actions'], rows), button('+ New application', "openEditor('admission')"));
}

function openAdmission(id) {
  let a = by(db.admissions, id); if (!a) return;
  let inv = by(db.invoices, a.invoiceId), paid = inv ? paidFor(inv.id) : 0;
  let buttons = '';
  if (a.status === 'Pending') buttons += button('Verify documents', `admissionStatus('${id}','Verified')`);
  if (a.status === 'Verified') buttons += button('Approve admission', `admissionStatus('${id}','Approved')`);
  if (a.status === 'Approved') buttons += button('Generate admission invoice', `admissionInvoice('${id}')`);
  if (a.status === 'Awaiting Payment' && inv) buttons += button('Record payment', `openPayment('${inv.id}')`);
  if (a.status === 'Awaiting Payment' && inv && paid >= Number(inv.amount)) buttons += button('Enroll student', `enrollAdmission('${id}')`);
  if (a.status === 'Enrolled') buttons += button('Open student', `openStudent('${a.studentId}')`);
  let html = `<h2>Admission · ${esc(a.name)}</h2><p>${esc(a.id)} · ${esc(a.class)} · ${status(a.status)}</p><div class="panel"><b>Applicant information</b><p class="muted">Guardian: ${esc(a.guardian)} | Contact: ${esc(a.phone)}</p><p class="muted">Document review and approval are simulated.</p></div>${inv ? `<div class="panel">Admission invoice: ${esc(inv.id)} · Total ${money(inv.amount)} · Paid ${money(paid)} · Due ${money(inv.amount - paid)}</div>` : ''}<div class="btnrow">${buttons}${a.status !== 'Rejected' && a.status !== 'Enrolled' ? small('Reject', `admissionStatus('${id}','Rejected')`) : ''}${small('Edit', `openEditor('admission','${id}')`)}</div>`;
  modal(html);
}

function admissionStatus(id, s) {
  let a = by(db.admissions, id); if (!a) return;
  a.status = s;
  persist('Admission ' + a.id + ' moved to ' + s);
  closeModal();
  refresh();
  openAdmission(id);
}

function admissionInvoice(id) {
  let a = by(db.admissions, id); if (!a) return;
  let inv = { id: uid('INV'), studentId: '', admissionId: id, title: 'Admission fee', amount: 2000, dueDate: today(), status: 'Unpaid' };
  db.invoices.push(inv);
  a.invoiceId = inv.id;
  a.status = 'Awaiting Payment';
  persist('Admission invoice ' + inv.id + ' generated');
  closeModal();
  refresh();
  openAdmission(id);
}

function enrollAdmission(id) {
  let a = by(db.admissions, id), inv = a && by(db.invoices, a.invoiceId);
  if (!a || !inv || paidFor(inv.id) < inv.amount) { notify('Complete admission fee before enrolling'); return; }
  let sid = nextSeq('STD', db.students);
  db.students.push({ id: sid, name: a.name, class: a.class, section: 'A', roll: String(db.students.length + 1), guardian: '', phone: a.phone, status: 'Active', admissionId: id });
  inv.studentId = sid;
  a.studentId = sid;
  a.status = 'Enrolled';
  persist(a.name + ' enrolled as ' + sid);
  closeModal();
  active = 'Students';
  refresh();
  notify('Student ' + sid + ' enrolled successfully');
}

function openStudent(id) {
  let r = by(db.students, id); if (!r) return;
  let tab = window.studentTab || 'Personal';
  let tabs = ['Personal', 'Academic', 'Attendance', 'Fees', 'Results', 'Documents'];
  let content = tab === 'Personal' ? `<p><b>Name:</b> ${esc(r.name)}<br><b>Phone:</b> ${esc(r.phone)}<br><b>Guardian:</b> ${esc(by(db.parents, r.guardian)?.name || 'Not linked')}<br><b>Status:</b> ${esc(r.status)}</p>` : tab === 'Academic' ? `<p>Class/Program: ${esc(r.class)} · Section: ${esc(r.section)} · Roll: ${esc(r.roll)}</p>` : tab === 'Attendance' ? table(['Date', 'Status'], db.attendance.filter(x => x.studentId === id).map(x => `<tr><td>${esc(x.date)}</td><td>${status(x.status)}</td></tr>`)) : tab === 'Fees' ? table(['Invoice', 'Total', 'Paid', 'Due'], db.invoices.filter(x => x.studentId === id).map(x => `<tr><td>${esc(x.title)}</td><td>${money(x.amount)}</td><td>${money(paidFor(x.id))}</td><td>${money(x.amount - paidFor(x.id))}</td></tr>`)) : tab === 'Results' ? table(['Exam', 'Score', 'Total'], db.marks.filter(x => x.studentId === id).map(x => `<tr><td>${esc(by(db.exams, x.examId)?.name)}</td><td>${esc(x.score)}</td><td>${esc(by(db.exams, x.examId)?.max)}</td></tr>`)) : '<p class="muted">Document list is a demo placeholder; upload requires a secure backend.</p>';
  modal(`<h2>${esc(r.name)}</h2><p>Student ID ${esc(r.id)}</p><div class="tabbar">${tabs.map(t => `<button class="${t === tab ? 'active' : ''}" onclick="window.studentTab='${t}';openStudent('${id}')">${t}</button>`).join('')}</div><div class="panel">${content}</div><div class="btnrow">${small('Edit profile', `closeModal();openEditor('student','${id}')`)}${small('Change status', `studentStatus('${id}')`)}${small('Promote / transfer', `promoteStudent('${id}')`)}</div>`);
}

function studentStatus(id) {
  let x = by(db.students, id);
  x.status = x.status === 'Active' ? 'Inactive' : 'Active';
  persist('Student ' + id + ' status changed');
  closeModal();
  refresh();
  openStudent(id);
}

function promoteStudent(id) {
  let x = by(db.students, id);
  let opts = [...new Set(db.classes.map(c => c.name))];
  modal(`<h2>Promotion / Transfer</h2><p class="muted">${esc(x.name)} — ${esc(x.class)}</p><form onsubmit="event.preventDefault();let d=new FormData(this);let a=by(db.students,'${id}');a.class=d.get('class');a.section=d.get('section');persist('Student '+a.id+' transferred');closeModal();refresh();openStudent('${id}')"><div class="field"><label>Destination class</label><select name="class">${opts.map(s => `<option>${esc(s)}</option>`).join('')}</select></div><div class="field"><label>Section</label><input name="section" value="${esc(x.section)}" required></div><button class="button">Save promotion / transfer</button></form>`);
}

function viewPeople(type) {
  let plural = type === 'student' ? 'students' : type === 'parent' ? 'parents' : 'staff', items = db[plural];
  let cols = type === 'student' ? ['Name / ID', 'Class / Section', 'Roll', 'Status', 'Actions'] : type === 'parent' ? ['Name / ID', 'Phone', 'Relationship', 'Status', 'Actions'] : ['Name / ID', 'Role / Department', 'Phone', 'Status', 'Actions'];
  let rows = items.filter(matches).map(x => `<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.id)}</div></td><td>${esc(type === 'student' ? x.class + ' · ' + x.section : type === 'parent' ? x.phone : x.role)}</td><td>${esc(type === 'student' ? x.roll : type === 'parent' ? x.relation : x.phone)}</td><td>${status(x.status)}</td><td><div class="btnrow">${small(type === 'student' ? 'Profile' : 'Edit', type === 'student' ? `window.studentTab='Personal';openStudent('${x.id}')` : `openEditor('${type}','${x.id}')`)}${type === 'student' ? '' : small('Status', `toggleStatus('${plural}','${x.id}')`)}</div></td></tr>`);
  return filterBox() + panel(plural === 'parents' ? 'Guardian directory' : plural === 'staff' ? 'Staff directory' : 'Student directory', table(cols, rows), button('+ Add ' + type, `openEditor('${type}')`));
}

function toggleStatus(key, id) {
  let x = by(db[key], id);
  x.status = x.status === 'Active' ? 'Inactive' : 'Active';
  persist(key + ' ' + id + ' status updated');
  refresh();
}

function viewClasses() {
  let isSubjects = subtab === 'Subjects';
  let data = isSubjects ? db.subjects : db.classes;
  return `<div class="tabbar">${['Classes', 'Subjects'].map(t => `<button class="${(subtab || 'Classes') === t ? 'active' : ''}" onclick="subtab='${t}';renderDemo()">${t}</button>`).join('')}</div>${panel(isSubjects ? 'Subject catalog' : 'Classes and sections', table(isSubjects ? ['Code', 'Subject', 'Class', 'Actions'] : ['Class', 'Section', 'Assigned teacher', 'Actions'], data.map(x => `<tr>${isSubjects ? `<td>${esc(x.code)}</td><td>${esc(x.name)}</td><td>${esc(x.class)}</td>` : `<td>${esc(x.name)}</td><td>${esc(x.section)}</td><td>${esc(by(db.staff, x.teacher)?.name || 'Unassigned')}</td>`}<td>${small('Edit', `openEditor('${isSubjects ? 'subject' : 'class'}','${x.id}')`)}</td></tr>`)), button('+ Add ' + (isSubjects ? 'subject' : 'class'), `openEditor('${isSubjects ? 'subject' : 'class'}')`))}`;
}

function viewAttendance() {
  let cls = window.attClass || db.classes[0]?.name || '', date = window.attDate || today();
  let people = db.students.filter(x => x.class === cls && x.status === 'Active');
  return panel('Daily attendance', `<div class="inputrow"><label class="muted">Class <select onchange="window.attClass=this.value;renderDemo()">${[...new Set(db.classes.map(x => x.name))].map(x => `<option ${x === cls ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label><label class="muted">Date <input type="date" value="${date}" onchange="window.attDate=this.value;renderDemo()"></label></div>${table(['Student', 'Roll', 'Attendance'], people.map(x => { let prior = db.attendance.find(a => a.studentId === x.id && a.date === date); return `<tr><td>${esc(x.name)}</td><td>${esc(x.roll)}</td><td><select data-att-id="${x.id}" style="padding:8px;border:1px solid #ddd;border-radius:8px"><option ${prior?.status === 'Present' ? 'selected' : ''}>Present</option><option ${prior?.status === 'Absent' ? 'selected' : ''}>Absent</option><option ${prior?.status === 'Late' ? 'selected' : ''}>Late</option></select></td></tr>`; }))}<div style="margin-top:15px">${button('Save attendance', `saveAttendance('${date}')`)}</div><p class="muted">Attendance is saved per student and date in browser storage.</p>`);
}

function saveAttendance(date) {
  document.querySelectorAll('[data-att-id]').forEach(el => {
    let s = el.getAttribute('data-att-id'), old = db.attendance.find(x => x.studentId === s && x.date === date);
    if (old) old.status = el.value; else db.attendance.push({ studentId: s, date, status: el.value });
  });
  persist('Attendance saved for ' + date);
  notify('Attendance saved');
  renderDemo();
}

function paidFor(id) {
  return db.payments.filter(x => x.invoiceId === id).reduce((s, x) => s + Number(x.amount), 0);
}

function viewFees() {
  let c = counts();
  let rows = db.invoices.filter(matches).map(x => {
    let paid = paidFor(x.id), due = Math.max(0, x.amount - paid);
    return `<tr><td>${esc(x.id)}<div class="muted">${esc(x.title)}</div></td><td>${esc(by(db.students, x.studentId)?.name || by(db.admissions, x.admissionId)?.name || '—')}</td><td>${money(x.amount)}</td><td>${money(paid)}</td><td>${status(due === 0 ? 'Paid' : paid ? 'Partial' : 'Unpaid')}</td><td>${small(due ? 'Collect' : 'Receipt', due ? `openPayment('${x.id}')` : `showReceipt('${x.id}')`)}</td></tr>`;
  });
  return `<div class="stats-grid">${stat('Total invoiced', money(c.billed))}${stat('Collected', money(c.paid))}${stat('Outstanding', money(c.due))}${stat('Payments', db.payments.length)}</div>${filterBox() + panel('Invoices and payments', table(['Invoice', 'Student / Applicant', 'Amount', 'Paid', 'Status', 'Action'], rows), button('+ Create invoice', "openEditor('invoice')"))}`;
}

function openPayment(id) {
  let inv = by(db.invoices, id); if (!inv) return;
  let due = Number(inv.amount) - paidFor(id);
  if (due <= 0) { showReceipt(id); return; }
  modal(`<h2>Record payment</h2><p>${esc(inv.title)} · ${esc(inv.id)} · Remaining ${money(due)}</p><form onsubmit="payInvoice(event,'${id}')"><div class="field"><label>Payment amount (BDT)</label><input name="amount" type="number" min="0.01" max="${due}" step="0.01" value="${due}" required></div><div class="field"><label>Method</label><select name="method"><option>Cash</option><option>Bank transfer</option><option>bKash (demo)</option><option>Nagad (demo)</option></select></div><button class="button">Confirm demo payment</button></form><p class="muted">No real transaction or gateway is connected.</p>`);
}

function payInvoice(e, id) {
  e.preventDefault();
  let inv = by(db.invoices, id), d = Object.fromEntries(new FormData(e.target).entries()), due = inv.amount - paidFor(id), amt = Number(d.amount);
  if (!(amt > 0 && amt <= due)) return notify('Amount exceeds invoice balance');
  db.payments.push({ id: uid('PAY'), invoiceId: id, amount: amt, method: d.method, date: today() });
  inv.status = amt === due ? 'Paid' : 'Partial';
  persist(money(amt) + ' received for ' + id);
  closeModal();
  refresh();
  notify('Payment recorded and balances updated');
}

function showReceipt(id) {
  let inv = by(db.invoices, id); if (!inv) return;
  let pays = db.payments.filter(x => x.invoiceId === id);
  modal(`<h2>Demo payment receipt</h2><p>Invoice: ${esc(inv.id)}<br>Purpose: ${esc(inv.title)}<br>Total: ${money(inv.amount)}<br>Paid: ${money(paidFor(id))}<br>Balance: ${money(inv.amount - paidFor(id))}</p>${panel('Transactions', table(['Date', 'Method', 'Amount'], pays.map(p => `<tr><td>${p.date}</td><td>${esc(p.method)}</td><td>${money(p.amount)}</td></tr>`)))}${button('Print receipt', 'window.print()')}`);
}

function viewExams() {
  let rows = db.exams.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.class)} · ${esc(x.subject)}</td><td>${esc(x.max)}</td><td>${status(x.status)}</td><td><div class="btnrow">${small('Marks', `openMarks('${x.id}')`)}${small('Edit', `openEditor('exam','${x.id}')`)}${small(x.status === 'Published' ? 'Unpublish' : 'Publish', `toggleExam('${x.id}')`)}</div></td></tr>`);
  return panel('Examinations', table(['Exam', 'Academic group', 'Maximum', 'Status', 'Actions'], rows), button('+ Create exam', "openEditor('exam')"));
}

function toggleExam(id) {
  let x = by(db.exams, id);
  x.status = x.status === 'Published' ? 'Draft' : 'Published';
  persist(x.name + ' ' + x.status);
  refresh();
}

function openMarks(id) {
  let ex = by(db.exams, id); if (!ex) return;
  let people = db.students.filter(x => x.class === ex.class);
  modal(`<h2>Marks entry</h2><p class="muted">${esc(ex.name)} · ${esc(ex.subject)} · Max ${esc(ex.max)}</p><form onsubmit="saveMarks(event,'${id}')">${table(['Student', 'Marks'], people.map(s => { let old = db.marks.find(x => x.examId === id && x.studentId === s.id); return `<tr><td>${esc(s.name)}</td><td><input data-mark="${s.id}" type="number" min="0" max="${ex.max}" step=".01" value="${old?.score ?? ''}" style="width:85px;padding:7px;border:1px solid #ddd;border-radius:8px"></td></tr>`; }))}<button class="button" style="margin-top:15px">Save marks</button></form>`);
}

function saveMarks(e, id) {
  e.preventDefault();
  document.querySelectorAll('[data-mark]').forEach(inp => {
    if (inp.value === '') return;
    let sid = inp.getAttribute('data-mark'), item = db.marks.find(x => x.examId === id && x.studentId === sid);
    if (item) item.score = Number(inp.value); else db.marks.push({ examId: id, studentId: sid, score: Number(inp.value) });
  });
  persist('Exam marks saved');
  closeModal();
  refresh();
  notify('Marks saved and available in Student Profile');
}

function viewCalendar() {
  return panel('Calendar events', table(['Date', 'Event', 'Type', 'Action'], [...db.events].sort((a, b) => a.date.localeCompare(b.date)).map(x => `<tr><td>${esc(x.date)}</td><td>${esc(x.title)}</td><td>${status(x.type)}</td><td>${small('Edit', `openEditor('event','${x.id}')`)}</td></tr>`)), button('+ Add event', "openEditor('event')"));
}

function viewHomework() {
  return panel('Homework diary and learning resources', table(['Class', 'Subject', 'Assignment', 'Due date', 'Action'], db.homework.map(x => `<tr><td>${esc(x.class)}</td><td>${esc(x.subject)}</td><td>${esc(x.title)}<div class="muted">${esc(x.details)}</div></td><td>${esc(x.due)}</td><td>${small('Edit', `openEditor('homework','${x.id}')`)}</td></tr>`)), button('+ Create homework', "openEditor('homework')"));
}

function viewFinance() {
  let c = counts();
  return `<div class="stats-grid">${stat('Fee revenue', money(c.paid))}${stat('Expenses', money(c.exp))}${stat('Cash balance (demo)', money(c.paid - c.exp))}${stat('Uncollected dues', money(c.due))}</div>${panel('Expense ledger', table(['Date', 'Description', 'Category', 'Amount', 'Action'], db.expenses.map(x => `<tr><td>${esc(x.date)}</td><td>${esc(x.title)}</td><td>${esc(x.category)}</td><td>${money(x.amount)}</td><td>${small('Edit', `openEditor('expense','${x.id}')`)}</td></tr>`)), button('+ Add expense', "openEditor('expense')"))}`;
}

function reportCSV(kind) {
  let rows = kind === 'Students' ? [['Student ID', 'Name', 'Class', 'Section', 'Status'], ...db.students.map(x => [x.id, x.name, x.class, x.section, x.status])] : kind === 'Admissions' ? [['Application ID', 'Name', 'Class', 'Status'], ...db.admissions.map(x => [x.id, x.name, x.class, x.status])] : kind === 'Attendance' ? [['Date', 'Student', 'Status'], ...db.attendance.map(x => [x.date, by(db.students, x.studentId)?.name || x.studentId, x.status])] : kind === 'Financial' ? [['Invoice', 'Description', 'Amount', 'Paid', 'Due'], ...db.invoices.map(x => [x.id, x.title, x.amount, paidFor(x.id), x.amount - paidFor(x.id)])] : [['Staff ID', 'Name', 'Role', 'Status'], ...db.staff.map(x => [x.id, x.name, x.role, x.status])];
  let csv = '\ufeff' + rows.map(row => row.map(c => '"' + String(c ?? '').replaceAll('"', '""') + '"').join(',')).join('\r\n');
  let blob = new Blob([csv], { type: 'text/csv;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url;
  a.download = 'EduBD_' + kind + '_Report.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify(kind + ' report downloaded');
}

function viewReports() {
  let c = counts();
  return `${panel('Live operational reports', `<p class="muted">Downloads use the same browser records as the modules.</p><div class="notice-list">${['Students', 'Admissions', 'Staff', 'Attendance', 'Financial'].map(x => `<article style="display:flex;align-items:center;justify-content:space-between"><b>${x} report</b>${small('Download CSV', `reportCSV('${x}')`)}</article>`).join('')}</div>`)}<div class="stats-grid">${stat('Students', db.students.length)}${stat('Admissions', db.admissions.length)}${stat('Attendance entries', db.attendance.length)}${stat('Outstanding', money(c.due))}</div>`;
}

function viewSettings() {
  let i = db.institute;
  return panel('Institution configuration', `<form onsubmit="saveSettings(event)"><div class="formgrid"><div class="field"><label>Institution name</label><input name="name" required value="${esc(i.name)}"></div><div class="field"><label>Institution type</label><select name="type">${types.map(t => `<option ${i.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div class="field"><label>Campus</label><input name="campus" value="${esc(i.campus)}" required></div><div class="field"><label>Academic session</label><input name="session" value="${esc(i.session)}"></div><div class="field"><label>Board / Authority</label><input name="board" value="${esc(i.board)}"></div><div class="field"><label>EIIN / Institution code (if applicable)</label><input name="eiin" value="${esc(i.eiin)}"></div><div class="field"><label>Contact phone</label><input name="phone" value="${esc(i.phone)}"></div><div class="field"><label>Grading scheme</label><select name="grading"><option ${i.grading === 'GPA 5.00' ? 'selected' : ''}>GPA 5.00</option><option ${i.grading === 'CGPA 4.00' ? 'selected' : ''}>CGPA 4.00</option><option ${i.grading === 'Custom' ? 'selected' : ''}>Custom</option></select></div><div class="field wide"><label>Address</label><input name="address" value="${esc(i.address)}"></div></div><button class="button">Save institution settings</button></form><p class="muted">Institution type controls labels and options. A single unified sidebar is retained.</p>`) + panel('Demo data tools', `<p class="muted">Export or reset browser-only demo data. Reset cannot be undone.</p><div class="btnrow">${small('Export JSON backup', 'exportBackup()')}${small('Reset demo data', 'resetDemo()')}</div>`);
}

function saveSettings(e) {
  e.preventDefault();
  db.institute = { ...db.institute, ...Object.fromEntries(new FormData(e.target).entries()) };
  persist('Institution settings updated');
  refresh();
  notify('Settings saved');
}

function exportBackup() {
  let a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }));
  a.href = u;
  a.download = 'EduBD_Demo_Backup.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}

function resetDemo() {
  if (!confirm('Reset all local demo records?')) return;
  db = clone(SEED);
  if (typeof ensureStep2Data === 'function') ensureStep2Data();
  if (typeof ensureStep3Data === 'function') ensureStep3Data();
  persist('Demo reset');
  refresh();
  notify('Sample data restored');
}

const definitions = {
  admission: { collection: 'admissions', prefix: 'APP', fields: [['name', 'Applicant name', 'text', true], ['class', 'Applying for class / program', 'text', true], ['guardian', 'Guardian name', 'text', true], ['phone', 'Phone', 'text', true]] },
  student: { collection: 'students', prefix: 'STD', fields: [['name', 'Student name', 'text', true], ['class', 'Class / program', 'text', true], ['section', 'Section', 'text', true], ['roll', 'Roll', 'text', true], ['phone', 'Phone', 'text'], ['guardian', 'Guardian', 'parent']] },
  parent: { collection: 'parents', prefix: 'PAR', fields: [['name', 'Guardian name', 'text', true], ['phone', 'Phone', 'text', true], ['relation', 'Relationship', 'text', true]] },
  staff: { collection: 'staff', prefix: 'EMP', fields: [['name', 'Staff name', 'text', true], ['role', 'Role / department', 'text', true], ['phone', 'Phone', 'text', true], ['salary', 'Monthly salary BDT', 'number']] },
  class: { collection: 'classes', prefix: 'CLS', fields: [['name', 'Class / program name', 'text', true], ['section', 'Section', 'text', true], ['teacher', 'Assigned teacher', 'staff']] },
  subject: { collection: 'subjects', prefix: 'SUB', fields: [['name', 'Subject name', 'text', true], ['class', 'Class / program', 'text', true], ['code', 'Subject code', 'text', true]] },
  invoice: { collection: 'invoices', prefix: 'INV', fields: [['studentId', 'Student', 'student', true], ['title', 'Fee description', 'text', true], ['amount', 'Amount BDT', 'number', true], ['dueDate', 'Due date', 'date', true]] },
  exam: { collection: 'exams', prefix: 'EX', fields: [['name', 'Exam name', 'text', true], ['class', 'Class / program', 'text', true], ['subject', 'Subject', 'text', true], ['max', 'Maximum marks', 'number', true]] },
  event: { collection: 'events', prefix: 'EV', fields: [['title', 'Event title', 'text', true], ['date', 'Date', 'date', true], ['type', 'Event type', 'text', true]] },
  homework: { collection: 'homework', prefix: 'HW', fields: [['class', 'Class', 'text', true], ['subject', 'Subject', 'text', true], ['title', 'Homework title', 'text', true], ['details', 'Instructions', 'textarea', true], ['due', 'Due date', 'date', true]] },
  expense: { collection: 'expenses', prefix: 'EXP', fields: [['title', 'Expense description', 'text', true], ['amount', 'Amount BDT', 'number', true], ['date', 'Expense date', 'date', true], ['category', 'Category', 'text', true]] }
};

function openEditor(type, id = '') {
  let spec = definitions[type]; if (!spec) return;
  let obj = id ? by(db[spec.collection], id) : {}; if (!obj) obj = {};
  let fields = spec.fields.map(([k, label, kind, required]) => {
    let v = obj[k] ?? (kind === 'date' ? today() : '');
    let attrs = `name="${k}" ${required ? 'required' : ''}`;
    let inp = kind === 'textarea' ? `<textarea ${attrs} rows="3">${esc(v)}</textarea>` : kind === 'student' || kind === 'parent' || kind === 'staff' ? `<select ${attrs}><option value="">Select...</option>${db[kind === 'student' ? 'students' : kind === 'parent' ? 'parents' : 'staff'].map(r => `<option value="${r.id}" ${v === r.id ? 'selected' : ''}>${esc(r.name)} (${esc(r.id)})</option>`).join('')}</select>` : `<input ${attrs} type="${kind}" value="${esc(v)}" ${kind === 'number' ? 'min="0" step="0.01"' : ''}>`;
    return `<div class="field ${kind === 'textarea' ? 'wide' : ''}"><label>${label}${required ? ' *' : ''}</label>${inp}</div>`;
  }).join('');
  modal(`<h2>${id ? 'Edit' : 'Add'} ${esc(type)}</h2><p class="muted">All changes are reflected throughout this demo after saving.</p><form onsubmit="saveRecord(event,'${type}','${id}')"><div class="formgrid">${fields}</div><footer><button class="button ghost" type="button" onclick="closeModal()">Cancel</button><button class="button" type="submit">Save ${esc(type)}</button></footer></form>`);
}

function saveRecord(e, type, id) {
  e.preventDefault();
  let spec = definitions[type], d = Object.fromEntries(new FormData(e.target).entries()), coll = db[spec.collection];
  ['amount', 'salary', 'max'].forEach(k => { if (k in d) d[k] = Number(d[k]); });
  if (id) {
    let existing = by(coll, id);
    if (!existing) return notify('Record not found');
    if (type === 'invoice' && Number(d.amount) < paidFor(id)) return notify('Invoice total cannot be less than payments already received');
    Object.assign(existing, d);
  } else {
    let item = { id: nextSeq(spec.prefix, coll), ...d };
    if (['student', 'parent', 'staff'].includes(type)) item.status = 'Active';
    if (type === 'admission') item.status = 'Pending';
    if (type === 'invoice') item.status = 'Unpaid';
    if (type === 'exam') item.status = 'Draft';
    coll.unshift(item);
  }
  persist(type + ' ' + (id ? 'updated' : 'created'));
  closeModal();
  refresh();
  notify('Record saved successfully');
}

function renderDemo() {
  let pageTitle = active, desc = 'Interactive education management · ' + esc(db.institute.name) + ' · ' + esc(db.institute.session);
  let views = {
    'Overview': viewOverview,
    'Admissions': viewAdmissions,
    'Students': () => viewPeople('student'),
    'Parents': () => viewPeople('parent'),
    'Staff': () => viewPeople('staff'),
    'Classes & Subjects': viewClasses,
    'Attendance': viewAttendance,
    'Fee Payment': viewFees,
    'Examinations': viewExams,
    'Academic Calendar': viewCalendar,
    'Homework & LMS': viewHomework,
    'Reports': viewReports,
    'Finance': viewFinance,
    'Institute Settings': viewSettings
  };
  $('demoView').innerHTML = `<div class="admin-header"><div><b>✦ Education.bd · ${esc(db.institute.name)}</b><div><small>${esc(db.institute.type)} · ${esc(db.institute.campus)} · Local demo</small></div></div><div class="admin-actions"><button class="iconbtn hamb" onclick="$('sidebar').classList.toggle('open')">☰</button>${small('Public website', "changePage('home')")}${small('Institution directory', "changePage('directory')")}${small('Sign out', 'logout()')}</div></div>` + header(pageTitle, desc) + ((views[pageTitle] || viewOverview)());
  renderSide();
}

function init() {
  let auth = document.createElement('div');
  auth.id = 'authPage';
  auth.className = 'login-page hidden';
  const mainEl = document.querySelector('.main');
  const footerEl = $('publicFooter');
  if (mainEl && footerEl) {
    mainEl.insertBefore(auth, footerEl);
  } else if (mainEl) {
    mainEl.appendChild(auth);
  }
  let top = $('sidebar')?.querySelector('.instituteBadge');
  if (top) top.onclick = () => navigateModule('Institute Settings');
  let accountLinks = $('sidebar')?.querySelectorAll('.navitem') || [];
  accountLinks.forEach(x => { if (x.textContent.includes('Institute setup')) x.onclick = () => navigateModule('Institute Settings'); });
  renderHomepageDiscovery();
  renderFeatures();
  renderPortals();
  renderDirectory();
  renderCourseCatalog();
  renderAuth();
  changePage('home');
}

window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.addEventListener('click', e => {
  const sr = $('searchResults');
  const sb = document.querySelector('.searchbar');
  if (sr && !sr.classList.contains('hidden') && sb && !sb.contains(e.target) && !sr.contains(e.target)) {
    sr.classList.add('hidden');
  }
});
init();

// ==================== STEP 02: UNIFIED PERSONAL ACCOUNT, AUTH WIZARD, JOIN & ROLE SWITCHING ====================

const ALL_PLATFORM_ROLES = [
  'Student',
  'Teacher',
  'Parent / Guardian',
  'Staff',
  'Institution Owner',
  'Institution Administrator',
  'Education.bd Super Administrator'
];

const ROLE_ICONS = {
  'Public Visitor': '🌐',
  'Student': '🎓',
  'Teacher': '👩‍🏫',
  'Parent / Guardian': '👪',
  'Staff': '💼',
  'Institution Owner': '🏛️',
  'Institution Administrator': '👔',
  'Education.bd Super Administrator': '🛡️'
};

const ROLE_PERMISSIONS = {
  'Student': ['View Classes & Routine', 'Submit Homework', 'View Attendance & Results', 'Pay Fees & Download Certificates'],
  'Teacher': ['Manage Assigned Classes', 'Record Student Attendance', 'Create & Review Homework', 'Enter Exam Marks'],
  'Parent / Guardian': ['Switch Linked Children', 'Monitor Child Attendance & Routine', 'View Exam Results', 'Pay Student Fees'],
  'Staff': ['Role-Based Task Workspace', 'Work Schedule & Attendance', 'Leave Applications', 'Department Operations'],
  'Institution Owner': ['Full Campus Governance', 'Academic & Financial Oversight', 'Approve Staff & Admins', 'Multi-Campus Settings'],
  'Institution Administrator': ['Admissions & Enrollment', 'Academic Configuration', 'Fee & Finance Management', 'Staff & Directory Control'],
  'Education.bd Super Administrator': ['Verify & Approve Institutions', 'Moderate Courses & Reviews', 'Manage Subscriptions', 'Platform Analytics']
};

const INITIAL_PERSONAL_ACCOUNTS = [
  {
    id: 'USR-1001',
    name: 'Dr. Rafiqul Islam',
    email: 'rafiq@edu.bd',
    phone: '01711-223344',
    password: 'demo123',
    dob: '1986-04-12',
    gender: 'Male',
    bloodGroup: 'O+',
    nid: '1986269123456',
    address: 'House 21, Road 7, Dhanmondi, Dhaka 1209',
    division: 'Dhaka',
    emergencyContact: '01711-998877 (Spouse)',
    avatar: '👨‍🏫',
    verificationStatus: 'Verified',
    idDocName: 'NID_Rafiqul_Islam_Verified.pdf',
    bio: 'Educator, postgraduate researcher, parent, and skill center founder holding multiple roles across Education.bd institutions.',
    createdAt: '2026-01-15',
    settings: { emailNotif: true, smsNotif: true, inAppNotif: true, twoFactor: true },
    activeMembershipId: 'MEM-101',
    memberships: [
      {
        id: 'MEM-101',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Teacher',
        title: 'Senior Mathematics Teacher (Grade 8–10)',
        referenceId: 'EMP-201',
        status: 'Approved',
        joinedAt: '2026-02-01'
      },
      {
        id: 'MEM-102',
        institutionId: 'INST-104',
        institutionName: 'Bengal University of Science & Technology (BUST)',
        institutionType: 'University',
        role: 'Student',
        title: 'M.Sc. in Data Science & AI (Evening Track)',
        referenceId: 'STD-BUST-884',
        status: 'Approved',
        joinedAt: '2026-03-10'
      },
      {
        id: 'MEM-103',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Parent / Guardian',
        title: 'Guardian of Ayesha Rahman (Grade 8, Sec A)',
        referenceId: 'PAR-501',
        status: 'Approved',
        joinedAt: '2026-02-05'
      },
      {
        id: 'MEM-104',
        institutionId: 'INST-105',
        institutionName: 'NextGen Skills & IT Training Center',
        institutionType: 'Training Center',
        role: 'Institution Owner',
        title: 'Founder & Managing Director',
        referenceId: 'OWN-01',
        status: 'Approved',
        joinedAt: '2026-01-20'
      },
      {
        id: 'MEM-105',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Institution Administrator',
        title: 'Academic ERP Administrator',
        referenceId: 'ADM-101',
        status: 'Approved',
        joinedAt: '2026-02-01'
      },
      {
        id: 'MEM-106',
        institutionId: 'INST-102',
        institutionName: 'Dhaka Imperial College',
        institutionType: 'College',
        role: 'Staff',
        title: 'Guest Examination Coordinator',
        referenceId: 'STF-309',
        status: 'Pending',
        joinedAt: '2026-11-20'
      }
    ],
    notifications: [
      { id: 'NTF-1', title: 'Multi-Role Account Active', body: 'You can switch between your Teacher, Student, Parent, Owner and Admin roles anytime from the top bar.', date: '2026-11-24', read: false },
      { id: 'NTF-2', title: 'Membership Approved — BUST', body: 'Bengal University of Science & Technology approved your Student membership for M.Sc. in Data Science.', date: '2026-11-21', read: false },
      { id: 'NTF-3', title: 'Pending Request — Dhaka Imperial College', body: 'Your Staff membership request is awaiting administrator verification.', date: '2026-11-20', read: true }
    ]
  },
  {
    id: 'USR-1002',
    name: 'Ayesha Rahman',
    email: 'ayesha@edu.bd',
    phone: '01711-000011',
    password: 'demo123',
    dob: '2012-08-19',
    gender: 'Female',
    bloodGroup: 'A+',
    nid: '2012269988776',
    address: 'Dhanmondi, Dhaka',
    division: 'Dhaka',
    emergencyContact: '01700-000001 (Khaled Rahman)',
    avatar: '👩‍🎓',
    verificationStatus: 'Verified',
    idDocName: 'Birth_Cert_Ayesha.pdf',
    bio: 'Grade 8 Student at Green Valley Academy and weekend coding trainee.',
    createdAt: '2026-02-10',
    settings: { emailNotif: true, smsNotif: false, inAppNotif: true, twoFactor: false },
    activeMembershipId: 'MEM-201',
    memberships: [
      {
        id: 'MEM-201',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Student',
        title: 'Grade 8 · Section A · Roll 12',
        referenceId: 'STD-1001',
        status: 'Approved',
        joinedAt: '2026-02-10'
      },
      {
        id: 'MEM-202',
        institutionId: 'INST-105',
        institutionName: 'NextGen Skills & IT Training Center',
        institutionType: 'Training Center',
        role: 'Student',
        title: 'UI/UX Product Design Track (Online Batch)',
        referenceId: 'TRN-412',
        status: 'Approved',
        joinedAt: '2026-09-01'
      }
    ],
    notifications: [
      { id: 'NTF-21', title: 'Welcome to Education.bd Student Account', body: 'Switch between Green Valley Academy and NextGen Skills Training Center seamlessly.', date: '2026-11-23', read: false }
    ]
  }
];

function ensureStep2Data() {
  if (!Array.isArray(db.personalAccounts) || !db.personalAccounts.length) {
    db.personalAccounts = clone(INITIAL_PERSONAL_ACCOUNTS);
  }
  if (!db.currentAccountId) {
    db.currentAccountId = session ? db.personalAccounts[0].id : '';
  }
}
ensureStep2Data();

let accountTab = 'Overview';
let joinFilterText = '';
let joinFilterType = 'All';
let joinSelectedInstId = 'INST-101';

// Multi-step Registration Wizard Draft State
let regWizardStep = 1;
let regDraft = {
  name: '',
  dob: '1998-06-15',
  gender: 'Male',
  bloodGroup: 'O+',
  primaryInterest: 'Student',
  email: '',
  phone: '',
  address: '',
  division: 'Dhaka',
  emergencyContact: '',
  nid: '',
  idType: 'National ID (NID)',
  idDocName: 'Identity_Document_Verified.pdf',
  avatar: '🎓',
  password: '',
  confirmPassword: '',
  createInstName: '',
  createInstType: 'School'
};
let lastRegisteredUser = null;

function getCurrentAccount() {
  ensureStep2Data();
  if (!session) return null;
  let acc = db.personalAccounts.find(a => a.id === db.currentAccountId || a.email.toLowerCase() === String(session).toLowerCase() || a.name.toLowerCase() === String(session).toLowerCase());
  if (!acc && session) {
    acc = db.personalAccounts[0];
    db.currentAccountId = acc.id;
  }
  return acc || null;
}

function getActiveMembership(acc) {
  if (!acc || !Array.isArray(acc.memberships)) return null;
  const approved = acc.memberships.filter(m => m.status === 'Approved');
  let activeMem = approved.find(m => m.id === acc.activeMembershipId);
  if (!activeMem && approved.length) {
    activeMem = approved[0];
    acc.activeMembershipId = activeMem.id;
  }
  return activeMem || null;
}

function syncActiveInstitutionToDemo(mem) {
  if (!mem) return;
  const inst = by(db.institutions, mem.institutionId);
  if (inst) {
    db.institute.name = inst.name;
    db.institute.type = inst.type;
    db.institute.campus = inst.location + ' Campus';
    db.institute.session = inst.session || '2026–2027';
    db.institute.board = inst.board || 'Dhaka';
    db.institute.eiin = inst.eiin || '';
    db.institute.phone = inst.phone || '';
    db.institute.address = inst.address || '';
  }
}

function toggleMyAccountDropdown(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  const menuEl = $('myAccountDropdownMenu');
  if (menuEl) menuEl.classList.toggle('hidden');
}

function closeMyAccountDropdown() {
  const menuEl = $('myAccountDropdownMenu');
  if (menuEl) menuEl.classList.add('hidden');
}

window.addEventListener('click', e => {
  const wrap = $('myAccountDropdownWrap');
  if (wrap && !wrap.contains(e.target)) {
    closeMyAccountDropdown();
  }
});

function toggleBdLeftSidebar() {
  if (window.innerWidth && window.innerWidth <= 980) {
    document.body.classList.toggle('bd-sidebar-mobile-open');
  } else {
    document.body.classList.toggle('bd-sidebar-collapsed');
  }
}

function handleNavOmniCategoryChange(val) {
  if (!val || val === 'All') return;
  if (val === 'Courses') {
    showPage('courses');
    return;
  }
  filterDirectoryByType(val);
}

function runNavOmniboxSearch() {
  const q = ($('globalSearch')?.value || '').trim();
  const cat = $('navOmniCategory')?.value || 'All';
  const area = $('navOmniArea')?.value || 'All';
  if (cat === 'Courses') {
    showPage('courses');
    if ($('courseSearchInput')) $('courseSearchInput').value = q;
    renderCourseCatalog();
    return;
  }
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ dirSearch: q, dirType: cat, dirLocation: area });
  }
  showPage('directory');
  if ($('dirSearch')) $('dirSearch').value = q;
  if ($('dirTypeFilter')) $('dirTypeFilter').value = cat;
  if ($('dirLocationFilter')) $('dirLocationFilter').value = area;
  renderDirectory();
}

function ensureBdLeftSidebarDOM() {
  const mainEl = document.querySelector?.('.main');
  if (!mainEl) return null;
  let side = $('bdLeftSidebar');
  if (!side && document.createElement) {
    side = document.createElement('aside');
    side.id = 'bdLeftSidebar';
    side.className = 'bdLeftSidebar';
    const topHeader = mainEl.querySelector?.('.top');
    if (topHeader && topHeader.nextSibling && mainEl.insertBefore) {
      mainEl.insertBefore(side, topHeader.nextSibling);
    } else if (mainEl.appendChild) {
      mainEl.appendChild(side);
    }
  }
  return side;
}

function renderTopHeaderAuthAndContextBar() {
  const acc = getCurrentAccount();
  const topRight = $('topRightActions');
  const mobActions = $('mobPublicActions');
  const bar = $('contextSwitcherBar');
  const currentCat = $('dirTypeFilter')?.value || 'All';

  // Wire the top-left hamburger button to toggle the persistent left category sidebar
  const hambBtn = document.querySelector?.('.top .hamb');
  if (hambBtn) {
    hambBtn.onclick = () => toggleBdLeftSidebar();
  }

  if (!acc) {
    if (topRight) {
      topRight.innerHTML = `
        <button class="button ghost sm navCreateInstBtn" onclick="openCreateInstitutionFlow()">+ Create Institution</button>
        <button class="button sm navLoginBtn" onclick="openAuth('login')">Login →</button>
      `;
    }
    if (mobActions) {
      mobActions.innerHTML = `
        <button class="button sm" onclick="closeMobileMenu();openAuth('login')">Login →</button>
        <button class="button ghost sm" onclick="closeMobileMenu();openCreateInstitutionFlow()">+ Create Institution</button>
      `;
    }
  } else {
    const unreadCount = (acc.notifications || []).filter(n => !n.read).length;
    const activeMem = getActiveMembership(acc);

    // Previous clean navbar buttons, with direct My Account navigation (no dropdown menu on profile click)
    if (topRight) {
      topRight.innerHTML = `
        <button class="button ghost sm navCreateInstBtn" onclick="openCreateInstitutionFlow()">+ Create Institution</button>
        <button class="navNotifBtn" onclick="accountTab='Notifications';openPersonalAccountDashboard()" title="Notifications">
          🔔 ${unreadCount ? `<span class="notifBadge">${unreadCount}</span>` : ''}
        </button>

        <button type="button" class="myAccountTriggerBtn" onclick="accountTab='Overview';openPersonalAccountDashboard()" title="Open My Account">
          <span class="myAccountTriggerAvatar">${esc(acc.avatar || '👤')}</span>
          <span class="myAccountTriggerText">
            <b>${esc(acc.name.split(' ')[0])}</b>
            <small>${activeMem ? esc(activeMem.role) : 'My Account'}</small>
          </span>
        </button>

        <button type="button" class="navSignOutBtn" onclick="logout()" title="Sign Out">Sign Out</button>
      `;
    }

    if (mobActions) {
      mobActions.innerHTML = `
        <button class="button light sm" onclick="closeMobileMenu();accountTab='Overview';openPersonalAccountDashboard()">👤 My Account Hub</button>
        <button class="button light sm" onclick="closeMobileMenu();openStudentDashboard('Overview')">🎓 Student Portal</button>
        <button class="button light sm" onclick="closeMobileMenu();openTeacherDashboard('Overview')">👩‍🏫 Teacher Portal</button>
        <button class="button dark sm" onclick="closeMobileMenu();showPage('demo')">👔 Admin Demo</button>
        <button class="button ghost sm" style="grid-column:1/-1" onclick="closeMobileMenu();logout()">🚪 Sign Out</button>
      `;
    }
  }

  const leftSide = ensureBdLeftSidebarDOM();
  if (leftSide) {
    const countByType = t => (db.institutions || []).filter(i => i.type === t).length;
    const sideCategories = [
      ['🏛️', 'University', 'University', '#eef6ff', countByType('University')],
      ['🎓', 'College', 'College', '#fff8e6', countByType('College')],
      ['🏫', 'High School', 'High School', '#fdf2f8', countByType('High School') || 1],
      ['📘', 'School', 'School', '#eef2ff', countByType('School')],
      ['🕌', 'Madrasah', 'Madrasah', '#ecfdf5', countByType('Madrasah')],
      ['⚙️', 'Polytechnic', 'Polytechnic', '#f5f3ff', countByType('Polytechnic') || 1],
      ['💻', 'Training Center', 'Training Center', '#f0fdfa', countByType('Training Center')]
    ];

    leftSide.innerHTML = `
      <div class="bdSideNavGroup">
        <div class="bdSideSectionLabel">
          <span>Categories</span>
          <span>${(db.institutions || []).length}</span>
        </div>

        <button type="button" class="bdSideItem ${page === 'home' ? 'active' : ''}" onclick="showPage('home')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#e9f8f0">🏠</span>
            <span class="bdSideLabel">Home Discovery</span>
          </span>
        </button>

        ${sideCategories.map(([ico, label, typeKey, bg, cnt]) => `
          <button type="button" class="bdSideItem ${page === 'directory' && currentCat === typeKey ? 'active' : ''}" onclick="filterDirectoryByType('${typeKey}')">
            <span class="bdSideItemLeft">
              <span class="bdSideIcon" style="background:${bg}">${ico}</span>
              <span class="bdSideLabel">${esc(label)}</span>
            </span>
            <span class="bdSideBadge">${cnt}</span>
          </button>
        `).join('')}

        <button type="button" class="bdSideItem ${page === 'courses' ? 'active' : ''}" onclick="showPage('courses')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#fff4e6">📚</span>
            <span class="bdSideLabel">Courses &amp; Skills</span>
          </span>
          <span class="bdSideBadge">${(db.courses || []).length}</span>
        </button>

        <button type="button" class="bdSideItem" onclick="showPage('home');setTimeout(()=>scrollToId('opportunities'),80)">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#fdf4ff">🎁</span>
            <span class="bdSideLabel">Scholarships</span>
          </span>
          <span class="bdSideBadge">${(db.opportunities || []).length}</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'directory' && currentCat === 'All' ? 'active' : ''}" onclick="resetDirectoryFilters();showPage('directory')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#e6f6ee">⊞</span>
            <span class="bdSideLabel">All Institutions</span>
          </span>
          <span class="bdSideBadge">All</span>
        </button>

        <div class="bdSideDivider"></div>
        <div class="bdSideSectionLabel">
          <span>Workspaces</span>
        </div>

        <button type="button" class="bdSideItem ${page === 'student' ? 'active' : ''}" onclick="openStudentDashboard('Overview')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#e0f2fe">🧑‍🎓</span>
            <span class="bdSideLabel">Student Portal</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'teacher' ? 'active' : ''}" onclick="openTeacherDashboard('Overview')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#fef9c3">👩‍🏫</span>
            <span class="bdSideLabel">Teacher Portal</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'account' ? 'active' : ''}" onclick="accountTab='Overview';openPersonalAccountDashboard()">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#dcfce7">👤</span>
            <span class="bdSideLabel">My Account</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'demo' ? 'active' : ''}" onclick="showPage('demo')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#ede9fe">👔</span>
            <span class="bdSideLabel">Admin ERP Demo</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>
      </div>

      <div class="bdSidePromoCard">
        <b>🏫 Register Campus</b>
        <small>Add your school, college, madrasah or university to Education.bd</small>
        <button type="button" class="bdSidePromoBtn" onclick="openCreateInstitutionFlow()">+ Create Institution →</button>
      </div>
    `;
  }

  if (bar) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
  }
}

function switchActiveInstitution(instId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const approved = (acc.memberships || []).filter(m => m.institutionId === instId && m.status === 'Approved');
  // If user is currently on the Student Dashboard, prefer a Student membership at that institution if available
  let mem = (page === 'student' ? approved.find(m => m.role === 'Student') : null) || approved[0];
  if (mem) {
    acc.activeMembershipId = mem.id;
    syncActiveInstitutionToDemo(mem);
    persist(`Switched active institution to ${mem.institutionName} (${mem.role})`);
    refresh();
    notify(`Active context: ${mem.institutionName} · Role: ${mem.role}`);
  }
}

function switchActiveMembership(memId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const mem = (acc.memberships || []).find(m => m.id === memId && m.status === 'Approved');
  if (!mem) {
    notify('Only Approved memberships can be activated');
    return;
  }
  acc.activeMembershipId = mem.id;
  syncActiveInstitutionToDemo(mem);
  persist(`Switched role to ${mem.role} at ${mem.institutionName}`);
  if (page === 'student' && mem.role !== 'Student') {
    // Route smoothly to the new role's workspace when switching away from a Student role while inside #studentPage
    launchActiveRoleWorkspace();
    return;
  }
  refresh();
  notify(`Switched active role to ${mem.role} at ${mem.institutionName}`);
}

function launchActiveRoleWorkspace() {
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }
  const mem = getActiveMembership(acc);
  if (!mem) {
    openPersonalAccountDashboard();
    notify('You do not have an active institution role selected — showing Personal Account');
    return;
  }
  syncActiveInstitutionToDemo(mem);
  if (mem.role === 'Institution Administrator' || mem.role === 'Institution Owner') {
    active = 'Overview';
    changePage('demo');
    notify(`Opened ${mem.institutionName} Management Dashboard as ${mem.role}`);
  } else {
    accountTab = 'Workspace';
    openPersonalAccountDashboard();
    notify(`Viewing ${mem.role} Role Workspace for ${mem.institutionName}`);
  }
}

function openPersonalAccountDashboard(tab) {
  if (tab) accountTab = tab;
  if (!session) {
    openAuth('login');
    notify('Please sign in or create a personal account first');
    return;
  }
  changePage('account');
}

// Override changePage & refresh hooks seamlessly to support #accountPage and header switcher bar
const _step1ChangePage = changePage;
changePage = function (next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('accountPage')?.classList.toggle('hidden', next !== 'account');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderTopHeaderAuthAndContextBar();
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'account') renderPersonalAccountDashboard();
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
};

refresh = function () {
  renderTopHeaderAuthAndContextBar();
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'account') renderPersonalAccountDashboard();
  if (page === 'demo') renderDemo();
};

// ==================== STEP 2: MULTI-STEP REGISTRATION WIZARD, SIGN IN & FORGOT PASSWORD ====================

function renderEducationAuthLeftPanel(mode) {
  const tileFallback = (emoji, bg) =>
    `this.onerror=null;this.src='data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="${bg}"/><text x="60" y="74" text-anchor="middle" font-size="52">${emoji}</text></svg>`)}'`;

  const bullets = mode === 'register'
    ? [
      'Connect with verified schools, colleges, madrasahs & universities',
      'Hold Student, Teacher, Parent or Admin roles in one account',
      'Apply for admissions & enroll in courses free'
    ]
    : [
      'Verified institutions & educators across Bangladesh',
      'Your personal number & data stay private',
      'One personal account for all campuses & roles'
    ];

  return `
    <div class="authLeftPanel">
      <div class="eduCollageWrap">
        <div class="eduCollageGrid" aria-label="Bangladeshi students, teachers and education ecosystem">
          <div class="collageTile t1">
            <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=240&q=80" alt="School Teacher" onerror="${tileFallback('👩‍🏫', '#fde68a')}">
          </div>
          <div class="collageTile t2">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=360&q=80" alt="University Student" onerror="${tileFallback('🎓', '#86efac')}">
          </div>
          <div class="collageTile t3">
            <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=240&q=80" alt="Science Lab Student" onerror="${tileFallback('🔬', '#fef08a')}">
          </div>
          <div class="collageTile t4">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&q=80" alt="Professor" onerror="${tileFallback('👨‍🏫', '#fbcfe8')}">
          </div>
          <div class="collageTile t5">
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=240&q=80" alt="Classroom Learner" onerror="${tileFallback('📚', '#ddd6fe')}">
          </div>
          <div class="collageTile t6">
            <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=260&q=80" alt="Academic Mentor" onerror="${tileFallback('📖', '#fef9c3')}">
          </div>
          <div class="collageTile t7">
            <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=240&q=80" alt="Coding Trainee" onerror="${tileFallback('💻', '#6ee7b7')}">
          </div>
          <div class="collageTile t8">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=260&q=80" alt="Digital Learning" onerror="${tileFallback('🧑‍💻', '#e2f2ea')}">
          </div>
          <div class="collageTile t9">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=360&q=80" alt="Educator & Graduate" onerror="${tileFallback('👩‍🎓', '#4ade80')}">
          </div>
          <div class="collageTile t10">
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=240&q=80" alt="Smart Classroom" onerror="${tileFallback('🏫', '#bae6fd')}">
          </div>
        </div>
      </div>

      <div class="authCheckList">
        ${bullets.map(b => `
          <div class="authCheckItem">
            <span class="authCheckIcon">✓</span>
            <span>${esc(b)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function toggleAuthPasswordVisibility(inputId) {
  const inp = $(inputId);
  if (!inp) return;
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

renderAuth = function () {
  const root = $('authPage');
  if (!root) return;
  ensureStep2Data();

  if (authMode === 'forgot') {
    root.innerHTML = `
      <div class="authSplitCard">
        ${renderEducationAuthLeftPanel('login')}
        <div class="authRightPanel">
          <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="Close">×</button>
          <h2 class="authWelcomeTitle">Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span></h2>
          <div class="authTopTabs">
            <button type="button" class="authTopTab active" onclick="openAuth('login')">Login</button>
            <button type="button" class="authTopTab" onclick="regWizardStep=1;openAuth('register')">New account</button>
          </div>
          <h3 style="font-size:16px;margin:0 0 6px">Reset your password</h3>
          <p class="muted" style="margin-bottom:14px">Enter your registered mobile number or email to simulate OTP verification.</p>
          <form onsubmit="submitForgotPasswordSim(event)">
            <div class="authModernField">
              <label>Mobile number or email</label>
              <input class="authModernInput" name="identifier" type="text" required placeholder="01XXXXXXXXX or rafiq@edu.bd" value="rafiq@edu.bd">
            </div>
            <div class="authModernField">
              <label>6-Digit Verification OTP (Simulated)</label>
              <input class="authModernInput" name="otp" type="text" value="482910" required>
            </div>
            <div class="authModernField">
              <label>New password</label>
              <div class="authPassWrap">
                <input id="forgotPassInput" name="newPass" type="password" value="demo123" required>
                <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('forgotPassInput')" aria-label="Toggle password visibility">👁</button>
              </div>
            </div>
            <button class="authPillSubmit" type="submit">Reset password &amp; Log in</button>
          </form>
          <div style="text-align:center;margin-top:14px">
            <button class="login-switch" onclick="openAuth('login')">← Back to Login</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (authMode === 'register-success' && lastRegisteredUser) {
    const u = lastRegisteredUser;
    const createdInst = u.createdInstitutionId ? by(db.institutions, u.createdInstitutionId) : null;
    root.innerHTML = `
      <div class="authSplitCard wideWizard">
        ${renderEducationAuthLeftPanel('register')}
        <div class="authRightPanel" style="text-align:center">
          <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="Close">×</button>
          <div style="font-size:44px;margin-bottom:4px">🎉</div>
          <span class="verifiedBadge">✓ Account &amp; Institution Setup Complete</span>
          <h2 class="authWelcomeTitle" style="margin:8px 0 4px">Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span>, ${esc(u.name)}!</h2>
          <p class="muted" style="margin-bottom:10px">Account ID: <b>${esc(u.id)}</b> · Contact: <b>${esc(u.phone || u.email)}</b></p>
          ${createdInst ? `
            <div class="panel" style="text-align:left;font-size:12px;line-height:1.85;margin:10px 0 14px;padding:14px 16px">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--line)">
                <div class="regLogoPreviewBox" style="width:46px;height:46px;font-size:24px">
                  ${createdInst.logoUrl ? `<img src="${esc(createdInst.logoUrl)}" alt="Logo">` : esc(createdInst.logoEmoji || iconFor[createdInst.type] || '🏫')}
                </div>
                <div>
                  <b style="font-size:14.5px;color:var(--deep)">${esc(createdInst.name)}</b>
                  <div class="muted">${esc(createdInst.type)} · <b>${esc(createdInst.subType || 'Verified Campus')}</b> · Code: ${esc(createdInst.eiin)}</div>
                </div>
              </div>
              <div><b>Categories:</b> ${(createdInst.categories || []).map(c => `<span class="instTag" style="margin:1px 3px 1px 0">${esc(c)}</span>`).join(' ') || 'General'}</div>
              <div><b>Groups / Faculties:</b> ${(createdInst.academicGroups || []).join(', ') || 'General'}</div>
              <div><b>Classes / Departments (${(createdInst.academicLevels || []).length}):</b> ${(createdInst.academicLevels || []).slice(0, 6).join(', ')}${(createdInst.academicLevels || []).length > 6 ? ' +' + ((createdInst.academicLevels || []).length - 6) + ' more' : ''}</div>
              <div><b>Configured Subjects / Courses (${(createdInst.academicSubjects || []).length}):</b> ${(createdInst.academicSubjects || []).slice(0, 6).join(', ')}${(createdInst.academicSubjects || []).length > 6 ? ' +' + ((createdInst.academicSubjects || []).length - 6) + ' more' : ''}</div>
            </div>
            <div class="btnrow" style="justify-content:center;gap:8px;flex-wrap:wrap">
              <button class="button" onclick="openPublicProfile('${createdInst.id}')">View Institution Profile →</button>
              <button class="button light" onclick="previewInstitutionInAdminDemo('${createdInst.id}')">Open Admin Dashboard ↗</button>
              <button class="button ghost" onclick="accountTab='Overview';openPersonalAccountDashboard()">My Account Hub</button>
            </div>
          ` : `
            <div class="btnrow" style="justify-content:center;gap:10px;margin-top:14px">
              <button class="button" onclick="accountTab='Overview';openPersonalAccountDashboard()">Open Personal Account →</button>
              <button class="button ghost" onclick="showPage('directory')">Browse Directory</button>
            </div>
          `}
        </div>
      </div>
    `;
    return;
  }

  if (authMode === 'login') {
    root.innerHTML = `
      <div class="authSplitCard">
        ${renderEducationAuthLeftPanel('login')}
        <div class="authRightPanel">
          <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="Close">×</button>
          <h2 class="authWelcomeTitle">Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span></h2>

          <div class="authTopTabs">
            <button type="button" class="authTopTab active" onclick="openAuth('login')">Login</button>
            <button type="button" class="authTopTab" onclick="regWizardStep=1;openAuth('register')">New account</button>
          </div>

          <form id="eduAuthForm" onsubmit="return submitPersonalSignIn(event)" novalidate>
            <div class="authModernField">
              <label>Mobile number or email</label>
              <input class="authModernInput" name="email" type="text" value="rafiq@edu.bd" placeholder="01XXXXXXXXX or +country code / email">
            </div>

            <div class="authModernField">
              <label>Password</label>
              <div class="authPassWrap">
                <input id="loginPassInput" name="password" type="password" value="demo123" placeholder="Enter your password">
                <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('loginPassInput')" aria-label="Toggle password visibility" title="Show / Hide Password">👁</button>
              </div>
            </div>

            <div>
              <button type="button" class="authForgotLink" onclick="openAuth('forgot')">Forgot password?</button>
            </div>

            <p id="eduAuthError" style="display:none;color:#b42318;background:#fff1f0;padding:10px;border-radius:8px;font-size:12px" role="alert"></p>
            <button class="authPillSubmit" type="submit">Log in</button>
          </form>

          <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--line)">
            <small style="font-size:10px;font-weight:800;color:var(--muted);letter-spacing:.7px;text-transform:uppercase">1-Click Demo Persona Sign-In</small>
            <div class="personaQuickGrid">
              <button type="button" class="personaBtn" onclick="quickPersonaSignIn('USR-1001')">
                <b>👨‍🏫 Dr. Rafiqul Islam</b>
                <div class="muted" style="font-size:10px;margin-top:2px">Teacher, Student, Parent, Owner &amp; Admin</div>
              </button>
              <button type="button" class="personaBtn" onclick="quickPersonaSignIn('USR-1002')">
                <b>👩‍🎓 Ayesha Rahman</b>
                <div class="muted" style="font-size:10px;margin-top:2px">Student at School &amp; IT Training Center</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // ==================== 4-STAGE DYNAMIC ACCOUNT & INSTITUTION SETUP FLOW ====================
  ensureRegOnboardingState();
  const defaultIdentifier = regDraft.phone || regDraft.email || '';
  const instProfile = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType] || INSTITUTION_ONBOARDING_PROFILES['School'];

  let rightPanelBody = '';

  if (regWizardStep === 1) {
    // STAGE 1: Account Credentials (Full name, Mobile number or email, Password & Confirm password)
    rightPanelBody = `
      <form id="eduRegisterForm" onsubmit="submitRegStep1Account(event)">
        <div class="authModernField">
          <label>Full name</label>
          <input class="authModernInput" name="name" type="text" required value="${esc(regDraft.name)}" placeholder="e.g. Sadia Rahman">
        </div>

        <div class="authModernField">
          <label>Mobile number or email</label>
          <input class="authModernInput" name="identifier" type="text" required value="${esc(defaultIdentifier)}" placeholder="01XXXXXXXXX or +country code / email">
        </div>

        <div class="authPassTwoCol">
          <div class="authModernField">
            <label>Password</label>
            <div class="authPassWrap">
              <input id="regPassInput" name="password" type="password" required value="${esc(regDraft.password)}" placeholder="Password">
              <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('regPassInput')" aria-label="Toggle password visibility" title="Show / Hide Password">👁</button>
            </div>
          </div>

          <div class="authModernField">
            <label>Confirm password</label>
            <div class="authPassWrap">
              <input id="regConfirmPassInput" name="confirmPassword" type="password" required value="${esc(regDraft.confirmPassword)}" placeholder="Confirm password">
              <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('regConfirmPassInput')" aria-label="Toggle confirm password visibility" title="Show / Hide Password">👁</button>
            </div>
          </div>
        </div>

        <label class="authTermsRow">
          <input type="checkbox" name="agreeTerms" checked required>
          <span>I agree to the <a href="#" onclick="event.preventDefault();notify('Education.bd Terms & Conditions')">Terms &amp; Conditions</a> and <a href="#" onclick="event.preventDefault();notify('Education.bd Privacy Policy')">Privacy Policy</a></span>
        </label>

        <p id="eduRegError" style="display:none;color:#b42318;background:#fff1f0;padding:10px;border-radius:8px;font-size:12px;margin:0 0 12px" role="alert"></p>

        <button type="submit" class="authPillSubmit">Create account</button>
      </form>
    `;
  } else if (regWizardStep === 2) {
    // STAGE 2: Institution Type, Sub-Type (Public/Private/Govt/Girls/etc.), Groups & Multiple Categories — CLEAN ENTERPRISE DROPDOWNS
    const allInstTypes = ['University', 'College', 'High School', 'School', 'Madrasah', 'Polytechnic', 'Training Center'];
    const openDrop = regDraft.openStep2Dropdown || '';
    const groupsPlaceholder = regDraft.instGroups.length
      ? `${regDraft.instGroups[0]}${regDraft.instGroups.length > 1 ? ' + ' + (regDraft.instGroups.length - 1) + ' more' : ''}`
      : 'Select groups or faculties...';
    const catsPlaceholder = regDraft.instCategories.length
      ? `${regDraft.instCategories[0]}${regDraft.instCategories.length > 1 ? ' + ' + (regDraft.instCategories.length - 1) + ' more' : ''}`
      : 'Select categories & campus features...';

    rightPanelBody = `
      <form onsubmit="submitRegStep2Type(event)">
        <div class="authPassTwoCol">
          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Institution Type *</label>
            </div>
            <select class="regSelectDropdown" onchange="selectRegInstitutionType(this.value)" aria-label="Select Institution Type">
              ${allInstTypes.map(t => {
      const p = INSTITUTION_ONBOARDING_PROFILES[t];
      return `<option value="${esc(t)}" ${regDraft.instType === t ? 'selected' : ''}>${p.icon} ${esc(t)}</option>`;
    }).join('')}
            </select>
          </div>

          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>${esc(regDraft.instType)} Sub-Type *</label>
            </div>
            <select class="regSelectDropdown" onchange="selectRegInstSubType(this.selectedIndex)" aria-label="Select Sub-Type">
              ${instProfile.subTypes.map(st => `<option value="${esc(st)}" ${regDraft.instSubType === st ? 'selected' : ''}>${esc(st)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(instProfile.groupLabel)} *</label>
            <small>Select one or multiple</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop === 'groups' ? 'open' : ''}" onclick="toggleRegStep2Dropdown('groups')">
              <span class="regMultiTriggerText">${esc(groupsPlaceholder)}</span>
              <span class="regMultiTriggerCount">${regDraft.instGroups.length} Selected ▾</span>
            </button>
            ${openDrop === 'groups' ? `
              <div class="regMultiDropdownMenu">
                ${instProfile.groups.map((g, idx) => {
      const checked = regDraft.instGroups.includes(g);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegMultiItem('instGroups', ${idx}, 'groups')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(g)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>Multiple Categories &amp; Campus Features</label>
            <small>Select multiple</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop === 'categories' ? 'open' : ''}" onclick="toggleRegStep2Dropdown('categories')">
              <span class="regMultiTriggerText">${esc(catsPlaceholder)}</span>
              <span class="regMultiTriggerCount">${regDraft.instCategories.length} Selected ▾</span>
            </button>
            ${openDrop === 'categories' ? `
              <div class="regMultiDropdownMenu">
                ${instProfile.categories.map((cat, idx) => {
      const checked = regDraft.instCategories.includes(cat);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegMultiItem('instCategories', ${idx}, 'categories')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(cat)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regActionRow">
          <button type="button" class="regBackBtn" onclick="regWizardStep=1;renderAuth()">← Back</button>
          <button type="submit" class="authPillSubmit" style="flex:1;height:46px">Next: About Institution →</button>
        </div>
        <div class="regSkipLinkRow">
          <button type="button" class="regSkipLinkBtn" onclick="regDraft.skipInstitution=true;completePersonalAccountRegistration(event)">Skip institution setup (Personal Account only)</button>
        </div>
      </form>
    `;
  } else if (regWizardStep === 3) {
    // STAGE 3: About the Institution (Logo, Name, Code/EIIN, Board, Location, Contact) — CLEAN ENTERPRISE FORM
    const logoEmojis = ['🏫', '🏛️', '🎓', '🕌', '⚙️', '💻', '📘', '🔬'];
    rightPanelBody = `
      <form onsubmit="submitRegStep3About(event)">
        <div class="regLogoUploadRow">
          <div class="regLogoPreviewBox">
            ${regDraft.instLogoUrl
        ? `<img src="${esc(regDraft.instLogoUrl)}" alt="Logo">`
        : `<span>${esc(regDraft.instLogoEmoji || instProfile.icon)}</span>`}
          </div>
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <b style="font-size:12.5px;color:var(--deep)">Institution Logo / Crest</b>
              <button type="button" class="table-button" onclick="simulateRegInstLogoUpload()">📤 Upload Logo Image</button>
            </div>
            <div class="regLogoEmojiStrip">
              ${logoEmojis.map(em => `
                <button type="button" class="regLogoEmojiBtn ${!regDraft.instLogoUrl && regDraft.instLogoEmoji === em ? 'active' : ''}" onclick="selectRegInstLogoEmoji('${em}')">${em}</button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(regDraft.instType)} Official Name *</label>
          </div>
          <input class="authModernInput" style="padding:11px 14px" name="createInstName" type="text" required value="${esc(regDraft.createInstName)}" placeholder="e.g. ${esc(instProfile.sampleName)}">
        </div>

        <div class="authPassTwoCol">
          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>${esc(instProfile.codeLabel)} *</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="instCode" type="text" required value="${esc(regDraft.instCode)}" placeholder="e.g. 108450 / REG-2026">
          </div>

          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Controlling Authority *</label>
            </div>
            <select class="regSelectDropdown" style="margin-bottom:0" name="instBoard">
              ${instProfile.boards.map(b => `<option ${regDraft.instBoard === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="authPassTwoCol">
          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Division / City *</label>
            </div>
            <select class="regSelectDropdown" style="margin-bottom:0" name="division">
              ${['Dhaka', 'Chattogram', 'Rajshahi', 'Sylhet', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'].map(d => `<option ${regDraft.division === d ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>

          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Campus Location / Address *</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="address" type="text" required value="${esc(regDraft.address)}" placeholder="Road, Area, District">
          </div>
        </div>

        <div class="authPassTwoCol">
          <div class="regFieldGroup" style="margin-bottom:4px">
            <div class="regFieldLabelRow">
              <label>Official Contact Phone *</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="instPhone" type="text" required value="${esc(regDraft.instPhone || regDraft.phone)}" placeholder="+880 17XXXXXXXX">
          </div>

          <div class="regFieldGroup" style="margin-bottom:4px">
            <div class="regFieldLabelRow">
              <label>Website or Official Email</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="instWebsite" type="text" value="${esc(regDraft.instWebsite)}" placeholder="www.campus.edu.bd">
          </div>
        </div>

        <div class="regActionRow">
          <button type="button" class="regBackBtn" onclick="regWizardStep=2;renderAuth()">← Back</button>
          <button type="submit" class="authPillSubmit" style="flex:1;height:46px">Next: ${esc(instProfile.step4BtnLabel)} →</button>
        </div>
      </form>
    `;
  } else {
    // STAGE 4: Dynamic Type-Specific Class / Department / Group & Subject Setup — CLEAN ENTERPRISE DROPDOWNS
    const availableLevels = getAvailableLevelsForDraft();
    const availableSubjects = getAvailableSubjectsForDraft();
    const openDrop4 = regDraft.openStep4Dropdown || '';

    const groupsPlaceholder4 = regDraft.instGroups.length
      ? `${regDraft.instGroups[0]}${regDraft.instGroups.length > 1 ? ' + ' + (regDraft.instGroups.length - 1) + ' more' : ''}`
      : 'Select active groups / streams...';
    const levelsPlaceholder4 = regDraft.instLevels.length
      ? `${regDraft.instLevels[0]}${regDraft.instLevels.length > 1 ? ' + ' + (regDraft.instLevels.length - 1) + ' more' : ''}`
      : `Select ${instProfile.levelLabel.toLowerCase()}...`;
    const subjectsPlaceholder4 = regDraft.instSubjects.length
      ? `${regDraft.instSubjects[0]}${regDraft.instSubjects.length > 1 ? ' + ' + (regDraft.instSubjects.length - 1) + ' more' : ''}`
      : `Select ${instProfile.subjectLabel.toLowerCase()}...`;

    rightPanelBody = `
      <form onsubmit="completePersonalAccountRegistration(event)">
        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>Active ${esc(instProfile.groupLabel)} *</label>
            <small>Filters available subjects</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop4 === 'step4Groups' ? 'open' : ''}" onclick="toggleRegStep4Dropdown('step4Groups')">
              <span class="regMultiTriggerText">${esc(groupsPlaceholder4)}</span>
              <span class="regMultiTriggerCount">${regDraft.instGroups.length} Selected ▾</span>
            </button>
            ${openDrop4 === 'step4Groups' ? `
              <div class="regMultiDropdownMenu">
                ${instProfile.groups.map((g, idx) => {
      const checked = regDraft.instGroups.includes(g);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegMultiItem('instGroups', ${idx}, 'groups', true)">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(g)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(instProfile.levelLabel)} *</label>
            <small>Multi-select dropdown</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop4 === 'step4Levels' ? 'open' : ''}" onclick="toggleRegStep4Dropdown('step4Levels')">
              <span class="regMultiTriggerText">${esc(levelsPlaceholder4)}</span>
              <span class="regMultiTriggerCount">${regDraft.instLevels.length} Selected ▾</span>
            </button>
            ${openDrop4 === 'step4Levels' ? `
              <div class="regMultiDropdownMenu">
                ${availableLevels.map((lvl, idx) => {
      const checked = regDraft.instLevels.includes(lvl);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegDynamicValue('instLevels', ${idx}, 'levels')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(lvl)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(instProfile.subjectLabel)} *</label>
            <small>Matched to selected groups</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop4 === 'step4Subjects' ? 'open' : ''}" onclick="toggleRegStep4Dropdown('step4Subjects')">
              <span class="regMultiTriggerText">${esc(subjectsPlaceholder4)}</span>
              <span class="regMultiTriggerCount">${regDraft.instSubjects.length} Selected ▾</span>
            </button>
            ${openDrop4 === 'step4Subjects' ? `
              <div class="regMultiDropdownMenu">
                ${availableSubjects.map((sub, idx) => {
      const checked = regDraft.instSubjects.includes(sub);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegDynamicValue('instSubjects', ${idx}, 'subjects')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(sub)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup" style="margin-bottom:6px">
          <div class="regFieldLabelRow">
            <label>Add Custom ${regDraft.instType === 'University' ? 'Department or Course' : 'Class, Batch or Subject'} (Optional)</label>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="customRegItemInput" class="authModernInput" style="padding:10px 13px;font-size:12.5px;flex:1" placeholder="Type custom name...">
            <button type="button" class="regBackBtn" style="height:40px;padding:0 13px;font-size:11.5px" onclick="addCustomRegLevelOrSubject('level')">+ ${regDraft.instType === 'University' ? 'Dept' : 'Class/Batch'}</button>
            <button type="button" class="regBackBtn" style="height:40px;padding:0 13px;font-size:11.5px" onclick="addCustomRegLevelOrSubject('subject')">+ Subject</button>
          </div>
        </div>

        <div class="regActionRow">
          <button type="button" class="regBackBtn" onclick="regWizardStep=3;renderAuth()">← Back</button>
          <button type="submit" class="authPillSubmit" style="flex:1;height:46px">Complete &amp; Launch ${esc(regDraft.instType)} ✓</button>
        </div>
      </form>
    `;
  }

  root.innerHTML = `
    <div class="authSplitCard ${regWizardStep > 1 ? 'wideWizard' : ''}">
      ${renderEducationAuthLeftPanel('register')}
      <div class="authRightPanel">
        <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="Close">×</button>
        <h2 class="authWelcomeTitle">Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span></h2>

        <div class="authTopTabs">
          <button type="button" class="authTopTab" onclick="openAuth('login')">Login</button>
          <button type="button" class="authTopTab active" onclick="openAuth('register')">New account</button>
        </div>

        ${rightPanelBody}
      </div>
    </div>
  `;
};

const INSTITUTION_ONBOARDING_PROFILES = {
  'University': {
    icon: '🏛️',
    sampleName: 'Bengal University of Science & Technology (BUST)',
    codeLabel: 'UGC / University Charter Code',
    boards: ['University Grants Commission (UGC) Bangladesh', 'National University (NU) Bangladesh', 'Islamic Arabic University', 'Ministry of Education / Autonomous Charter'],
    subTypes: ['Public University', 'Private University', 'National University Affiliated', 'Engineering & Technology (ETU)', 'Medical University', 'Agricultural University', 'International / Autonomous'],
    categories: ['UGC Approved', 'Undergraduate (Honours)', 'Postgraduate (Masters / PhD)', 'Trimester / Semester System', 'OBE Credit Transfer', 'Evening / Executive Track', 'Research & Innovation Labs', 'Residential Hall Facility'],
    groupLabel: 'Faculties / Academic Schools',
    groups: [
      'Faculty of Engineering & Computing',
      'Faculty of Business & Economics',
      'Faculty of Pure & Applied Sciences',
      'Faculty of Arts, Humanities & Social Sciences',
      'Faculty of Law & Legal Studies',
      'Faculty of Pharmacy & Life Sciences'
    ],
    step4BtnLabel: 'Departments & Courses',
    step4Title: 'Faculties, Departments & Course Setup',
    levelLabel: 'Departments & Degree Programs',
    levelsByGroup: {
      'Faculty of Engineering & Computing': ['B.Sc. in CSE (Computer Science & Engineering)', 'B.Sc. in EEE (Electrical & Electronic Eng.)', 'B.Sc. in Civil Engineering', 'B.Sc. in Software Eng. & Data Science'],
      'Faculty of Business & Economics': ['BBA (Finance, Accounting, Marketing, HRM)', 'MBA (Regular & Executive)', 'B.S.S. in Economics'],
      'Faculty of Pure & Applied Sciences': ['B.Sc. (Hons) in Physics', 'B.Sc. (Hons) in Chemistry', 'B.Sc. (Hons) in Mathematics & Statistics'],
      'Faculty of Arts, Humanities & Social Sciences': ['B.A. (Hons) in English Literature & ELT', 'B.S.S. in Sociology & Public Admin', 'Media, Communication & Journalism'],
      'Faculty of Law & Legal Studies': ['LL.B. (Honours)', 'LL.M. (Master of Laws)'],
      'Faculty of Pharmacy & Life Sciences': ['B.Pharm. (Professional)', 'B.Sc. in Microbiology & Biochemistry']
    },
    subjectLabel: 'Core Departmental Courses & Credits',
    subjectsByGroup: {
      'Common': ['Academic English & Communication', 'Bangladesh Studies & Ethics', 'Research Methodology & Statistics'],
      'Faculty of Engineering & Computing': ['Structured Programming & Data Structures', 'Algorithms & Artificial Intelligence', 'Database Management Systems', 'Digital Logic & Microprocessors', 'Differential & Integral Calculus'],
      'Faculty of Business & Economics': ['Principles of Financial Accounting', 'Micro & Macroeconomics', 'Business Finance & Corporate Banking', 'Organizational Behavior & HRM', 'Strategic Marketing Management'],
      'Faculty of Pure & Applied Sciences': ['Quantum & Classical Mechanics', 'Organic & Physical Chemistry', 'Linear Algebra & Applied Statistics'],
      'Faculty of Arts, Humanities & Social Sciences': ['History of English Literature', 'Linguistics & Phonetics', 'Development Studies & Governance'],
      'Faculty of Law & Legal Studies': ['Constitutional Law of Bangladesh', 'Jurisprudence & Civil Procedure'],
      'Faculty of Pharmacy & Life Sciences': ['Pharmaceutical Chemistry', 'Human Physiology & Pharmacology']
    }
  },
  'College': {
    icon: '🎓',
    sampleName: 'Dhaka Imperial Govt. / Model College',
    codeLabel: 'College EIIN / NU Code',
    boards: ['Dhaka Education Board', 'Chattogram Education Board', 'Rajshahi Education Board', 'Sylhet Education Board', 'Khulna / Jashore Education Board', 'Comilla Education Board', 'National University (Degree/Honours)'],
    subTypes: ['Govt. College', 'Private College', "Girls' College", "Boys' College", 'Cadet / Cantt. Public College', 'Degree & Honours College', 'University College'],
    categories: ['Bangla Medium (NCTB)', 'English Version', 'Co-Educational', 'Girls Only Campus', 'Boys Only Campus', 'Morning Shift', 'Day Shift', 'Hostel / Residential Facility'],
    groupLabel: 'Available Academic Groups / Streams',
    groups: ['Science Group', 'Business Studies / Commerce Group', 'Humanities / Arts Group', 'HSC (BM / Vocational) Group'],
    step4BtnLabel: 'HSC Years, Groups & Subjects',
    step4Title: 'College Classes, Groups & Subject Setup',
    levelLabel: 'College Levels, Years & Sections',
    levelsByGroup: {
      'Common': ['HSC 1st Year (Class 11) — Section A', 'HSC 1st Year (Class 11) — Section B', 'HSC 2nd Year (Class 12) — Section A', 'HSC 2nd Year (Class 12) — Section B', 'Degree (Pass) B.A. / B.S.S. / B.B.S.', 'Honours (Affiliated Departments)']
    },
    subjectLabel: 'HSC & College Subjects by Selected Group',
    subjectsByGroup: {
      'Common': ['Bangla (1st & 2nd Paper)', 'English (1st & 2nd Paper)', 'Information & Communication Technology (ICT)'],
      'Science Group': ['Physics (1st & 2nd Paper)', 'Chemistry (1st & 2nd Paper)', 'Biology (1st & 2nd Paper)', 'Higher Mathematics (1st & 2nd Paper)', 'Statistics'],
      'Business Studies / Commerce Group': ['Accounting (1st & 2nd Paper)', 'Business Organization & Management', 'Finance, Banking & Insurance', 'Production Management & Marketing'],
      'Humanities / Arts Group': ['Economics', 'Civics & Good Governance', 'Logic', 'Islamic History & Culture', 'Sociology / Social Work', 'Geography'],
      'HSC (BM / Vocational) Group': ['Computer Office Application', 'Entrepreneurship Development', 'Business English & Communication']
    }
  },
  'High School': {
    icon: '🏫',
    sampleName: 'Uttara Model High School',
    codeLabel: 'High School EIIN Number',
    boards: ['Dhaka Education Board', 'Chattogram Education Board', 'Rajshahi Education Board', 'Sylhet Education Board', 'Jashore Education Board', 'Comilla Education Board', 'Barishal / Dinajpur / Mymensingh Board'],
    subTypes: ['Govt. High School', 'Non-Govt. / MPO High School', 'Private High School', "Girls' High School", "Boys' High School", 'Cantonment Public High School'],
    categories: ['Bangla Medium (NCTB)', 'English Version', 'Co-Educational', 'Girls Only', 'Boys Only', 'Morning Shift', 'Day Shift', 'Digital Smart Classrooms'],
    groupLabel: 'SSC (Class 9–10) Academic Groups Available',
    groups: ['Science Group', 'Humanities / Arts Group', 'Business Studies / Commerce Group', 'SSC (Vocational) Technical Group'],
    step4BtnLabel: 'Classes, Groups & Subjects',
    step4Title: 'High School Class, Group & Subject Setup',
    levelLabel: 'High School Classes & Sections',
    levelsByGroup: {
      'Common': ['Class 6 (Section A & B)', 'Class 7 (Section A & B)', 'Class 8 / JSC (Section A & B)', 'Class 9 (SSC Batch)', 'Class 10 (SSC Examinee Batch)']
    },
    subjectLabel: 'High School Subjects (Compulsory + Group Subjects)',
    subjectsByGroup: {
      'Common': ['Bangla 1st & 2nd Paper', 'English 1st & 2nd Paper', 'General Mathematics', 'Information & Communication Technology (ICT)', 'Religion & Moral Education', 'Bangladesh & Global Studies'],
      'Science Group': ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics'],
      'Humanities / Arts Group': ['History of Bangladesh & World Civilization', 'Geography & Environment', 'Civics & Citizenship', 'General Science', 'Economics'],
      'Business Studies / Commerce Group': ['Accounting', 'Finance & Banking', 'Business Entrepreneurship', 'General Science'],
      'SSC (Vocational) Technical Group': ['Trade-1 & Trade-2 Lab', 'Engineering Drawing', 'Computer Application']
    }
  },
  'School': {
    icon: '📘',
    sampleName: 'Green Valley School & Academy',
    codeLabel: 'School EIIN / Reg. Code',
    boards: ['Dhaka Education Board', 'Directorate of Primary Education (DPE)', 'Cambridge / Pearson Edexcel International', 'Chattogram Education Board', 'Rajshahi / Sylhet / Khulna Board'],
    subTypes: ['Primary & Secondary School (Play–Class 10)', 'Govt. Primary School', 'Private Kindergarten & Elementary', 'English Medium International School', "Girls' School", "Boys' School"],
    categories: ['Bangla Medium (NCTB)', 'English Version', 'English Medium (O/A Level)', 'Co-Educational', 'Morning Shift', 'Day Shift', 'School Transport', 'Safe CCTV Campus'],
    groupLabel: 'Available Academic Groups / Streams',
    groups: ['General Core Curriculum (Primary–Junior)', 'Science Group (Secondary)', 'Humanities / Arts Group (Secondary)', 'Business Studies Group (Secondary)'],
    step4BtnLabel: 'Classes, Sections & Subjects',
    step4Title: 'School Classes, Groups & Subject Setup',
    levelLabel: 'Available Classes / Grades',
    levelsByGroup: {
      'Common': ['Playgroup & Nursery', 'Kindergarten (KG)', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5 (Primary)', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10 (SSC)']
    },
    subjectLabel: 'School Subjects by Selected Group',
    subjectsByGroup: {
      'Common': ['Bangla', 'English', 'Elementary / General Mathematics', 'General Science', 'Bangladesh & Global Studies', 'Religion & Moral Studies', 'ICT & Digital Literacy', 'Arts, Crafts & Physical Education'],
      'General Core Curriculum (Primary–Junior)': ['Spoken English & Phonics', 'Handwriting & Creative Drawing'],
      'Science Group (Secondary)': ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics'],
      'Humanities / Arts Group (Secondary)': ['History & Civilization', 'Geography & Environment', 'Civics & Citizenship'],
      'Business Studies Group (Secondary)': ['Accounting', 'Finance & Banking', 'Business Entrepreneurship']
    }
  },
  'Madrasah': {
    icon: '🕌',
    sampleName: 'Al-Noor Model Kamil / Fazil Madrasah',
    codeLabel: 'Madrasah EIIN / Befaq Code',
    boards: ['Bangladesh Madrasah Education Board (BMEB)', 'Islamic Arabic University (Fazil/Kamil)', 'Befaqul Madarisil Arabia Bangladesh (Qawmi)', 'Al-Haiatul Ulya Lil-Jamiatil Qawmia'],
    subTypes: ['Alia Madrasah (Ebtedayee–Kamil)', 'Dakhil & Alim Madrasah', 'Qawmi Madrasah', 'Govt. Madrasah', "Girls' (Mohila) Madrasah", 'Hifzul Quran & Noorani Madrasah'],
    categories: ['Arabic & General Stream', 'Madrasah Science Stream', 'Hifz & Tajweed Wing', 'Boys Campus', 'Girls (Mohila) Campus', 'Residential Boarding / Lillah'],
    groupLabel: 'Madrasah Streams / Groups Available',
    groups: ['General / Mujabbid Stream', 'Madrasah Science Group', 'Hifzul Quran & Qira’at Department', 'Tafsir, Hadith & Fiqh (Higher Islamic)'],
    step4BtnLabel: 'Marhala, Groups & Kitab',
    step4Title: 'Madrasah Levels (Marhala) & Kitab/Subject Setup',
    levelLabel: 'Madrasah Levels / Marhala Offered',
    levelsByGroup: {
      'Common': ['Noorani & Nazera Wing', 'Ebtedayee (Class 1 – Class 5)', 'Dakhil (Class 6 – Class 10)', 'Alim (Class 11 – Class 12)', 'Fazil (3-Year Degree)', 'Kamil (2-Year Masters)', 'Hifzul Quran Residential Batch']
    },
    subjectLabel: 'Islamic Kitab & General Curriculum Subjects',
    subjectsByGroup: {
      'Common': ['Quran Mazid & Tajweed', 'Hadith Sharif', 'Al-Fiqh & Usul al-Fiqh', 'Arabic 1st & 2nd Paper (Nahw & Sarf)', 'Aqaid & Islamic History', 'Bangla', 'English', 'General Mathematics', 'ICT'],
      'General / Mujabbid Stream': ['Balagat & Mantiq', 'Faraid & Islamic Economics'],
      'Madrasah Science Group': ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics'],
      'Hifzul Quran & Qira’at Department': ['Hifzul Quran (30 Para)', 'Ilmut Tajweed & Qira’at'],
      'Tafsir, Hadith & Fiqh (Higher Islamic)': ['Tafsirul Quran', 'Sahih Al-Bukhari & Muslim Studies']
    }
  },
  'Polytechnic': {
    icon: '⚙️',
    sampleName: 'Dhaka Central Polytechnic & Engineering Institute',
    codeLabel: 'BTEB Institute Code / EIIN',
    boards: ['Bangladesh Technical Education Board (BTEB)', 'Directorate of Technical Education (DTE)', 'National Skills Development Authority (NSDA)'],
    subTypes: ['Govt. Polytechnic Institute', 'Private Polytechnic Institute', 'Monotechnic (Textile / Marine / Survey)', "Mahila (Women's) Polytechnic", 'Technical School & College (TSC)'],
    categories: ['BTEB Affiliated', '4-Year Diploma-in-Engineering', '1st Shift (Morning)', '2nd Shift (Day)', 'Modern Engineering Labs', 'Industrial Attachment Partner'],
    groupLabel: 'Engineering & Technical Programs',
    groups: ['4-Year Diploma-in-Engineering (8 Semesters)', 'HSC (Vocational / BMT)', 'Short Technical Trade Courses (360 Hours)'],
    step4BtnLabel: 'Technologies & Lab Modules',
    step4Title: 'Polytechnic Technologies, Semesters & Lab Setup',
    levelLabel: 'Engineering Technologies / Departments',
    levelsByGroup: {
      'Common': [
        'Computer Science & Technology (CST)',
        'Electrical Technology (ET)',
        'Civil Technology (CT)',
        'Mechanical Technology (MT)',
        'Electronics Technology (ENT)',
        'Automobile & Power Technology',
        'Architecture & Interior Design',
        'Textile & Garments Technology'
      ]
    },
    subjectLabel: 'Core Technical & Laboratory Subjects',
    subjectsByGroup: {
      'Common': ['Engineering Drawing & AutoCAD', 'Engineering Mathematics & Physics', 'Technical English & Communication', 'Industrial Management & Accounting'],
      '4-Year Diploma-in-Engineering (8 Semesters)': ['Programming in Python & Java', 'Electrical Circuits & Machines', 'Structural Mechanics & Surveying', 'Workshop & Machine Practice', 'Microprocessor & PLC Automation'],
      'HSC (Vocational / BMT)': ['Computer Operation & Networking', 'General Electrical Works', 'Machine Tools Operation'],
      'Short Technical Trade Courses (360 Hours)': ['Electrical House Wiring', 'Graphic Design & IT Support', 'Refrigeration & Air Conditioning']
    }
  },
  'Training Center': {
    icon: '💻',
    sampleName: 'NextGen IT & Professional Skills Academy',
    codeLabel: 'BTEB / NSDA / Trade Reg. Code',
    boards: ['Bangladesh Technical Education Board (BTEB - RTO)', 'National Skills Development Authority (NSDA)', 'BASIS / Industry Certified Academy', 'British Council / IDP Partner Center'],
    subTypes: ['IT & Software Training Institute', 'Govt. / BTEB Skill Development Center', 'Language & IELTS Center', 'Vocational & Trade Training Center', 'Corporate & Job Prep Academy'],
    categories: ['Offline Lab Batches', 'Online Live Batches', 'Hybrid Learning Mode', 'Morning & Day Batches', 'Evening & Weekend Batches', 'Freelancing & Job Placement Cell'],
    groupLabel: 'Training Tracks & Departments',
    groups: ['Software, Web & AI Track', 'Creative Design, UI/UX & Multimedia', 'Digital Marketing & Freelancing', 'Spoken English, IELTS & Corporate Skills'],
    step4BtnLabel: 'Batches & Skill Courses',
    step4Title: 'Training Tracks, Delivery Modes & Courses Setup',
    levelLabel: 'Batch Schedules & Delivery Modes',
    levelsByGroup: {
      'Common': [
        'Offline Campus Lab — Morning Batch',
        'Offline Campus Lab — Evening Batch',
        'Online Live Interactive — Evening Batch',
        'Hybrid Track — Weekend (Fri–Sat) Batch',
        '3-Month Intensive Certificate Track',
        '6-Month Professional Diploma Track'
      ]
    },
    subjectLabel: 'Courses & Skill Modules Offered',
    subjectsByGroup: {
      'Common': ['Career Readiness & Freelancing Marketplace Lab'],
      'Software, Web & AI Track': ['Full-Stack Web Development (MERN)', 'Python, Data Science & AI', 'Mobile App Development (Flutter)', 'Cyber Security & Cloud Networking'],
      'Creative Design, UI/UX & Multimedia': ['UI/UX Product Design (Figma)', 'Professional Graphic Design', 'Motion Graphics & Video Editing'],
      'Digital Marketing & Freelancing': ['Digital Marketing & SEO Mastery', 'Social Media & E-Commerce Growth'],
      'Spoken English, IELTS & Corporate Skills': ['IELTS Academic & General Training', 'Spoken English & Phonetics', 'Computer Office Application (BTEB)']
    }
  }
};

function ensureRegOnboardingState() {
  if (!regDraft.instType || !INSTITUTION_ONBOARDING_PROFILES[regDraft.instType]) {
    regDraft.instType = 'University';
  }
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType];
  if (!regDraft.instSubType || !p.subTypes.includes(regDraft.instSubType)) {
    regDraft.instSubType = p.subTypes[0];
  }
  if (!Array.isArray(regDraft.instGroups) || !regDraft.instGroups.length) {
    regDraft.instGroups = p.groups.slice(0, 3);
  }
  if (!Array.isArray(regDraft.instCategories) || !regDraft.instCategories.length) {
    regDraft.instCategories = p.categories.slice(0, 4);
  }
  if (!regDraft.instBoard || !p.boards.includes(regDraft.instBoard)) {
    regDraft.instBoard = p.boards[0];
  }
  if (!regDraft.instCode) regDraft.instCode = 'EIIN-' + Math.floor(100000 + Math.random() * 899999);
  if (!regDraft.instEstYear) regDraft.instEstYear = '2012';
  if (!regDraft.instLogoEmoji) regDraft.instLogoEmoji = p.icon;
  if (!Array.isArray(regDraft.customLevels)) regDraft.customLevels = [];
  if (!Array.isArray(regDraft.customSubjects)) regDraft.customSubjects = [];

  const availLvls = getAvailableLevelsForDraft();
  if (!Array.isArray(regDraft.instLevels) || !regDraft.instLevels.length) {
    regDraft.instLevels = availLvls.slice(0, Math.min(6, availLvls.length));
  }
  const availSubs = getAvailableSubjectsForDraft();
  if (!Array.isArray(regDraft.instSubjects) || !regDraft.instSubjects.length) {
    regDraft.instSubjects = availSubs.slice(0, Math.min(8, availSubs.length));
  }
}

function getAvailableLevelsForDraft() {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType] || INSTITUTION_ONBOARDING_PROFILES['School'];
  const set = new Set(p.levelsByGroup['Common'] || []);
  (regDraft.instGroups || []).forEach(g => {
    (p.levelsByGroup[g] || []).forEach(x => set.add(x));
  });
  (regDraft.customLevels || []).forEach(x => set.add(x));
  return [...set];
}

function getAvailableSubjectsForDraft() {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType] || INSTITUTION_ONBOARDING_PROFILES['School'];
  const set = new Set(p.subjectsByGroup['Common'] || []);
  (regDraft.instGroups || []).forEach(g => {
    (p.subjectsByGroup[g] || []).forEach(x => set.add(x));
  });
  (regDraft.customSubjects || []).forEach(x => set.add(x));
  return [...set];
}

function refreshInstitutionSetupOrAuth() {
  if (typeof renderInstitutionSetupPage === 'function' && (page === 'inst-setup' || $('instSetupContainer'))) {
    renderInstitutionSetupPage();
  }
  if ($('authPage') && page === 'auth') {
    renderAuth();
  }
}

function submitRegStep1Account(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  Object.assign(regDraft, d);

  if (d.password && d.confirmPassword && d.password !== d.confirmPassword) {
    const errEl = $('eduRegError');
    if (errEl) {
      errEl.textContent = 'Passwords do not match. Please re-enter the same password.';
      errEl.style.display = 'block';
    } else {
      notify('Passwords do not match.');
    }
    return;
  }

  const rawId = (d.identifier || d.email || d.phone || '').trim();
  if (rawId) {
    if (rawId.includes('@')) {
      regDraft.email = rawId;
      if (!regDraft.phone) regDraft.phone = '01711-000000';
    } else {
      regDraft.phone = rawId;
      const slug = (regDraft.name || 'user').toLowerCase().replace(/[^a-z0-9]+/g, '.') || 'user';
      if (!regDraft.email) regDraft.email = `${slug}@education.bd`;
    }
  }

  regDraft.skipInstitution = false;
  regWizardStep = 2;
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ regWizardStep: 2, regDraft });
  }
  changePage('inst-setup');
}

function selectRegInstitutionType(typeName) {
  const p = INSTITUTION_ONBOARDING_PROFILES[typeName];
  if (!p) return;
  regDraft.instType = typeName;
  regDraft.instSubType = p.subTypes[0];
  regDraft.instGroups = p.groups.slice(0, 3);
  regDraft.instCategories = p.categories.slice(0, 4);
  regDraft.instBoard = p.boards[0];
  regDraft.instLogoEmoji = p.icon;
  regDraft.customLevels = [];
  regDraft.customSubjects = [];
  regDraft.instLevels = getAvailableLevelsForDraft().slice(0, 6);
  regDraft.instSubjects = getAvailableSubjectsForDraft().slice(0, 8);
  refreshInstitutionSetupOrAuth();
}

function selectRegInstSubType(subTypeOrIdx) {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType];
  if (typeof subTypeOrIdx === 'number' && p?.subTypes?.[subTypeOrIdx]) {
    regDraft.instSubType = p.subTypes[subTypeOrIdx];
  } else {
    regDraft.instSubType = String(subTypeOrIdx || '');
  }
  refreshInstitutionSetupOrAuth();
}

function toggleRegStep2Dropdown(which) {
  regDraft.openStep2Dropdown = regDraft.openStep2Dropdown === which ? '' : which;
  refreshInstitutionSetupOrAuth();
}

function toggleRegStep4Dropdown(which) {
  regDraft.openStep4Dropdown = regDraft.openStep4Dropdown === which ? '' : which;
  refreshInstitutionSetupOrAuth();
}

function toggleRegMultiItem(draftKey, itemIdx, profileArrayKey, syncLevelsAndSubjects = false) {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType];
  if (!p) return;
  const item = p[profileArrayKey]?.[itemIdx];
  if (!item) return;
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  const pos = regDraft[draftKey].indexOf(item);
  if (pos >= 0) {
    if (regDraft[draftKey].length > 1) regDraft[draftKey].splice(pos, 1);
  } else {
    regDraft[draftKey].push(item);
  }
  if (syncLevelsAndSubjects || draftKey === 'instGroups') {
    regDraft.instLevels = getAvailableLevelsForDraft();
    regDraft.instSubjects = getAvailableSubjectsForDraft();
  }
  refreshInstitutionSetupOrAuth();
}

function toggleRegDynamicValue(draftKey, itemIdx, mode) {
  const list = mode === 'levels' ? getAvailableLevelsForDraft() : getAvailableSubjectsForDraft();
  const val = list[itemIdx];
  if (!val) return;
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  const pos = regDraft[draftKey].indexOf(val);
  if (pos >= 0) {
    regDraft[draftKey].splice(pos, 1);
  } else {
    regDraft[draftKey].push(val);
  }
  refreshInstitutionSetupOrAuth();
}

function addCustomRegLevelOrSubject(kind) {
  const inp = $('customRegItemInput');
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('Type a custom department, class, or subject name first');
    return;
  }
  if (kind === 'level') {
    if (!regDraft.customLevels.includes(val)) regDraft.customLevels.push(val);
    if (!regDraft.instLevels.includes(val)) regDraft.instLevels.push(val);
    notify(`Added "${val}" to ${regDraft.instType} setup`);
  } else {
    if (!regDraft.customSubjects.includes(val)) regDraft.customSubjects.push(val);
    if (!regDraft.instSubjects.includes(val)) regDraft.instSubjects.push(val);
    notify(`Added subject "${val}"`);
  }
  refreshInstitutionSetupOrAuth();
}

function submitRegStep2Type(e) {
  e.preventDefault();
  regWizardStep = 3;
  if (typeof saveMultiPageNavState === 'function') saveMultiPageNavState({ regWizardStep: 3, regDraft });
  refreshInstitutionSetupOrAuth();
}

function selectRegInstLogoEmoji(em) {
  regDraft.instLogoEmoji = em;
  regDraft.instLogoUrl = '';
  refreshInstitutionSetupOrAuth();
}

function simulateRegInstLogoUpload() {
  const svgCrest = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064d42"/>
          <stop offset="100%" stop-color="#087b5b"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#lg)"/>
      <circle cx="60" cy="60" r="42" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="5 3"/>
      <text x="60" y="72" text-anchor="middle" font-size="38">${regDraft.instLogoEmoji || '🏛️'}</text>
    </svg>`
  );
  regDraft.instLogoUrl = svgCrest;
  refreshInstitutionSetupOrAuth();
  notify('Official institution logo crest attached!');
}

function submitRegStep3About(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  Object.assign(regDraft, d);
  regWizardStep = 4;
  if (typeof saveMultiPageNavState === 'function') saveMultiPageNavState({ regWizardStep: 4, regDraft });
  refreshInstitutionSetupOrAuth();
}

function completePersonalAccountRegistration(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (e && e.target && e.target.tagName === 'FORM') {
    const d = Object.fromEntries(new FormData(e.target).entries());
    Object.assign(regDraft, d);
  }

  ensureRegOnboardingState();
  ensureStep2Data();

  const newUserId = uid('USR');
  const memberships = [];
  let createdInstitutionId = '';

  const instName = (regDraft.createInstName || '').trim();
  if (!regDraft.skipInstitution && (instName || regWizardStep >= 3)) {
    const instId = uid('INST');
    createdInstitutionId = instId;
    const instType = regDraft.instType || 'University';
    const instSubType = regDraft.instSubType || 'Verified Institution';
    const finalName = instName || `${regDraft.division || 'Dhaka'} ${instSubType}`;
    const levels = Array.isArray(regDraft.instLevels) && regDraft.instLevels.length ? regDraft.instLevels : getAvailableLevelsForDraft().slice(0, 4);
    const subjects = Array.isArray(regDraft.instSubjects) && regDraft.instSubjects.length ? regDraft.instSubjects : getAvailableSubjectsForDraft().slice(0, 6);
    const groups = Array.isArray(regDraft.instGroups) && regDraft.instGroups.length ? regDraft.instGroups : ['General'];
    const categories = Array.isArray(regDraft.instCategories) && regDraft.instCategories.length ? regDraft.instCategories : [instSubType];

    const programs = levels.slice(0, 6).map(lvl => ({
      name: lvl,
      seats: instType === 'University' ? 60 : 80,
      fee: instType === 'University' ? '৳ 18,500 / semester' : '৳ 3,500 / month',
      deadline: '2026-12-31',
      eligibility: `${instSubType} · Groups: ${groups.slice(0, 2).join(', ')}`
    }));

    const newInstObj = {
      id: instId,
      name: finalName,
      type: instType,
      subType: instSubType,
      categories: [...categories],
      academicGroups: [...groups],
      academicLevels: [...levels],
      academicSubjects: [...subjects],
      logoEmoji: regDraft.instLogoEmoji || iconFor[instType] || '🏫',
      logoUrl: regDraft.instLogoUrl || '',
      location: regDraft.division || 'Dhaka',
      address: regDraft.address || `${regDraft.division || 'Dhaka'}, Bangladesh`,
      eiin: regDraft.instCode || 'NEW-2026',
      established: Number(regDraft.instEstYear || 2015),
      verified: true,
      rating: 5.0,
      studentsCount: 120,
      teachersCount: 14,
      admissionStatus: 'Admissions Open',
      session: '2026–2027',
      board: regDraft.instBoard || 'National Curriculum',
      phone: regDraft.instPhone || regDraft.phone || '+880 1711-000000',
      email: regDraft.email || 'info@campus.edu.bd',
      website: regDraft.instWebsite || 'campus.edu.bd',
      tagline: `${instSubType} (${instType}) offering ${groups.slice(0, 2).join(' & ')}.`,
      about: `${finalName} is a ${instSubType} (${instType}) under ${regDraft.instBoard || 'Bangladesh Education Authority'}. Configured academic streams include ${groups.join(', ')} with ${levels.length} classes/departments and ${subjects.length} subjects/courses.`,
      facilities: [...categories, 'Digital Smart Campus', 'Online Admission & Portal'],
      programs,
      teachers: [
        {
          name: regDraft.name || 'Founder & Principal',
          role: instType === 'University' ? 'Vice Chancellor & Founding Dean' : 'Principal & Head of Institution',
          dept: groups[0] || 'Administration',
          qualification: 'Academic Leadership & Governance',
          exp: '12 years',
          bio: `Founding leader of ${finalName} (${instSubType}).`
        }
      ],
      reviews: []
    };

    db.institutions.unshift(newInstObj);

    // Sync to Admin Demo workspace so opening Admin Dashboard shows the exact configured classes/departments & subjects
    db.institute.name = newInstObj.name;
    db.institute.type = newInstObj.type;
    db.institute.campus = newInstObj.subType + ' · ' + newInstObj.location;
    db.institute.session = newInstObj.session;
    db.institute.board = newInstObj.board;
    db.institute.eiin = newInstObj.eiin;
    db.institute.phone = newInstObj.phone;
    db.institute.address = newInstObj.address;

    levels.slice(0, 5).forEach((lvl, i) => {
      db.classes.unshift({
        id: uid('CLS'),
        name: lvl,
        section: groups[i % groups.length] || 'Section A',
        teacher: regDraft.name || 'Academic Coordinator',
        room: 'Room ' + (101 + i),
        students: 30
      });
    });

    subjects.slice(0, 6).forEach((sub, i) => {
      db.subjects.unshift({
        id: uid('SUB'),
        name: sub,
        code: 'SUB-' + (201 + i),
        class: levels[i % levels.length] || groups[0] || 'Core',
        teacher: regDraft.name || 'Subject Faculty',
        type: 'Core / Group'
      });
    });

    memberships.push({
      id: uid('MEM'),
      institutionId: instId,
      institutionName: finalName,
      institutionType: instType,
      role: 'Institution Owner',
      title: `Founder & Owner (${instSubType})`,
      referenceId: 'OWN-101',
      status: 'Approved',
      joinedAt: today()
    });
  }

  const newUser = {
    id: newUserId,
    name: (regDraft.name || 'New Educator').trim(),
    email: (regDraft.email || 'user@education.bd').trim(),
    phone: (regDraft.phone || '01711-000000').trim(),
    password: regDraft.password || 'demo123',
    dob: regDraft.dob,
    gender: regDraft.gender,
    bloodGroup: regDraft.bloodGroup,
    nid: regDraft.nid,
    address: regDraft.address || 'Dhaka, Bangladesh',
    division: regDraft.division || 'Dhaka',
    emergencyContact: regDraft.emergencyContact,
    avatar: regDraft.instLogoEmoji || '🎓',
    verificationStatus: 'Verified',
    idDocName: regDraft.idDocName,
    bio: `${memberships.length ? memberships[0].title + ' at ' + memberships[0].institutionName : 'Member on Education.bd'}`,
    createdAt: today(),
    createdInstitutionId,
    settings: { emailNotif: true, smsNotif: true, inAppNotif: true, twoFactor: false },
    activeMembershipId: memberships[0]?.id || '',
    memberships,
    notifications: [
      { id: uid('NTF'), title: 'Account & Institution Setup Complete', body: 'Welcome to Education.bd! Your account and institution configuration are now live.', date: today(), read: false }
    ]
  };

  db.personalAccounts.unshift(newUser);
  db.currentAccountId = newUser.id;
  session = newUser.email;
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  lastRegisteredUser = newUser;
  regWizardStep = 5;
  persist(`Created account ${newUser.name} and configured ${regDraft.instType} (${regDraft.instSubType})`);
  authMode = 'register-success';
  renderTopHeaderAuthAndContextBar();
  refreshInstitutionSetupOrAuth();
  notify('Account and institution setup completed!');
}

function submitPersonalSignIn(e) {
  if (e && e.preventDefault) e.preventDefault();
  ensureStep2Data();
  const form = $('eduAuthForm');
  const identifier = form ? String((form.elements.namedItem('email') || {}).value || '').trim().toLowerCase() : '';
  let found = db.personalAccounts.find(a =>
    a.email.toLowerCase() === identifier ||
    a.phone.replace(/\D/g, '') === identifier.replace(/\D/g, '') ||
    a.name.toLowerCase().includes(identifier)
  );
  if (!found) found = db.personalAccounts[0];
  db.currentAccountId = found.id;
  session = found.email;
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  const activeMem = getActiveMembership(found);
  if (activeMem) syncActiveInstitutionToDemo(activeMem);
  accountTab = 'Overview';
  changePage('account');
  notify(`Welcome back, ${found.name}!`);
  return false;
}

function quickPersonaSignIn(accountId) {
  ensureStep2Data();
  const found = db.personalAccounts.find(a => a.id === accountId) || db.personalAccounts[0];
  db.currentAccountId = found.id;
  session = found.email;
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  const activeMem = getActiveMembership(found);
  if (activeMem) syncActiveInstitutionToDemo(activeMem);
  accountTab = 'Overview';
  changePage('account');
  notify(`Signed in as ${found.name} (${(found.memberships || []).length} institution memberships)`);
}

function submitForgotPasswordSim(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  ensureStep2Data();
  let found = db.personalAccounts.find(a => a.email.toLowerCase() === d.identifier.trim().toLowerCase()) || db.personalAccounts[0];
  found.password = d.newPass;
  db.currentAccountId = found.id;
  session = found.email;
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  persist(`Password reset completed for ${found.email}`);
  accountTab = 'Overview';
  changePage('account');
  notify('Password reset successful — signed in to your account');
}

// ==================== STEP 2: PERSONAL ACCOUNT DASHBOARD & ROLE / INSTITUTION SWITCHING ====================

function renderPersonalAccountDashboard() {
  const root = $('personalAccountContainer');
  if (!root) return;
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }

  const memberships = acc.memberships || [];
  const approved = memberships.filter(m => m.status === 'Approved');
  const pending = memberships.filter(m => m.status === 'Pending');
  const rejected = memberships.filter(m => m.status === 'Rejected');
  const activeMem = getActiveMembership(acc);
  const unreadCount = (acc.notifications || []).filter(n => !n.read).length;

  const navItems = [
    ['Overview', '📊 Account & Role Overview', ''],
    ['Workspace', '🚀 Active Role Workspace', activeMem ? activeMem.role : 'None'],
    ['Memberships', '🏛️ My Institutions & Roles', memberships.length],
    ['Join', '➕ Join an Institution', ''],
    ['Profile', '🪪 Personal Profile & Identity', acc.verificationStatus],
    ['Notifications', '🔔 Notifications', unreadCount || ''],
    ['Settings', '⚙️ Account Settings', '']
  ];

  let mainContent = '';

  if (accountTab === 'Overview') {
    mainContent = `
      ${activeMem ? `
        <div class="roleWorkspacePreview">
          <div>
            <span class="eyebrow">ACTIVE INSTITUTION &amp; ROLE CONTEXT</span>
            <h2 style="margin:6px 0 4px">${ROLE_ICONS[activeMem.role] || '🏛️'} ${esc(activeMem.role)} at ${esc(activeMem.institutionName)}</h2>
            <p class="muted" style="margin:0">${esc(activeMem.title)} · ID: <b>${esc(activeMem.referenceId)}</b> · Category: <b>${esc(activeMem.institutionType)}</b></p>
            <div class="instTags" style="margin:10px 0 0">
              ${(ROLE_PERMISSIONS[activeMem.role] || []).map(p => `<span class="instTag">✓ ${esc(p)}</span>`).join('')}
            </div>
          </div>
          <div class="btnrow">
            <button class="button" onclick="launchActiveRoleWorkspace()">Launch ${esc(activeMem.role)} Workspace ↗</button>
            <button class="button ghost sm" onclick="openPublicProfile('${activeMem.institutionId}')">Public Profile</button>
          </div>
        </div>
      ` : `
        <div class="roleWorkspacePreview">
          <div>
            <span class="eyebrow">INDEPENDENT PERSONAL ACCOUNT</span>
            <h2 style="margin:6px 0 4px">Welcome, ${esc(acc.name)}</h2>
            <p class="muted" style="margin:0">You haven't activated an institution membership yet. Join an institution or register a new campus below.</p>
          </div>
          <div class="btnrow">
            <button class="button" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution →</button>
            <button class="button ghost" onclick="openCreateInstitutionFlow()">+ Create Institution</button>
          </div>
        </div>
      `}

      <div class="stats-grid">
        ${stat('Approved Memberships', approved.length, 'Active institutions & roles')}
        ${stat('Pending Requests', pending.length, 'Awaiting approval')}
        ${stat('Enrolled Courses', db.courseEnrollments.length, 'Online, Offline & Hybrid')}
        ${stat('Identity Status', acc.verificationStatus, acc.idDocName || 'NID Verified')}
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Quick Institution &amp; Role Switcher</h3>
            <p class="muted" style="margin:3px 0 0">One personal account can hold different roles across multiple institutions. Click any approved membership to switch immediately.</p>
          </div>
          <button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join Another Institution</button>
        </div>
        <div class="membershipGrid">
          ${memberships.map(m => renderMembershipCardHTML(m, activeMem && activeMem.id === m.id)).join('')}
        </div>
      </div>

      <div class="two-col">
        <div class="panel">
          <div class="panel-head">
            <h3>Switch Demo Persona Account</h3>
            <span class="verifiedBadge">Multi-User Test</span>
          </div>
          <p class="muted">Test how different individuals experience Education.bd with their own institution memberships.</p>
          <div class="notice-list">
            ${db.personalAccounts.map(u => `
              <article style="display:flex;justify-content:space-between;align-items:center;gap:10px">
                <div>
                  <b>${esc(u.avatar || '👤')} ${esc(u.name)}</b> ${u.id === acc.id ? '<span class="pill">Current</span>' : ''}
                  <div class="muted">${esc(u.email)} · ${(u.memberships || []).length} memberships</div>
                </div>
                ${u.id !== acc.id ? `<button class="table-button" onclick="quickPersonaSignIn('${u.id}')">Switch User</button>` : ''}
              </article>
            `).join('')}
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Recent Account Notifications</h3>
            <button class="linkbtn" onclick="accountTab='Notifications';renderPersonalAccountDashboard()">View all →</button>
          </div>
          <div class="notice-list">
            ${(acc.notifications || []).slice(0, 3).map(n => `
              <article>
                <b>${esc(n.title)}</b>
                <p>${esc(n.body)}</p>
                <small class="muted">${esc(n.date)}</small>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (accountTab === 'Workspace') {
    if (!activeMem) {
      mainContent = `<div class="panel"><div class="empty-state"><h3>No Active Institution Role Selected</h3><p class="muted">Join an institution or approve a pending membership first.</p><button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution</button></div></div>`;
    } else {
      const perms = ROLE_PERMISSIONS[activeMem.role] || [];
      mainContent = `
        <div class="panel" style="margin-top:0">
          <div class="panel-head">
            <div>
              <span class="eyebrow">ROLE-BASED WORKSPACE PREVIEW · ${esc(activeMem.institutionType.toUpperCase())}</span>
              <h2 style="margin:6px 0 4px">${ROLE_ICONS[activeMem.role] || '🚀'} ${esc(activeMem.role)} Dashboard — ${esc(activeMem.institutionName)}</h2>
              <p class="muted" style="margin:0">${esc(activeMem.title)} · Reference ID: <b>${esc(activeMem.referenceId)}</b></p>
            </div>
            <div class="btnrow">
              ${(activeMem.role === 'Institution Administrator' || activeMem.role === 'Institution Owner')
          ? `<button class="button" onclick="previewInstitutionInAdminDemo('${activeMem.institutionId}')">Open Full ERP Dashboard ↗</button>`
          : `<button class="button ghost sm" onclick="openPublicProfile('${activeMem.institutionId}')">View Campus Profile</button>`}
            </div>
          </div>

          <p style="font-size:12px;color:#3d5b50;line-height:1.7">
            Your navigation and permissions automatically adapt to your approved <b>${esc(activeMem.role)}</b> role at <b>${esc(activeMem.institutionName)}</b>. Switch to another institution or role from the top bar at any time.
          </p>

          <h4 style="font-size:13px;margin:16px 0 10px">Authorized Modules &amp; Capabilities for ${esc(activeMem.role)}</h4>
          <div class="features" style="grid-template-columns:repeat(2,minmax(0,1fr))">
            ${perms.map(p => `
              <div class="feature" style="min-height:110px" onclick="${(activeMem.role === 'Institution Administrator' || activeMem.role === 'Institution Owner') ? `previewInstitutionInAdminDemo('${activeMem.institutionId}')` : `notify('Dedicated ${activeMem.role} module (${p}) will expand in the next dashboard step')`}">
                <b>${ROLE_ICONS[activeMem.role] || '✦'} ${esc(p)}</b>
                <p>Scoped to ${esc(activeMem.institutionName)} (${esc(activeMem.referenceId)}).</p>
                <a>Open ${esc(p)} →</a>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  } else if (accountTab === 'Memberships') {
    mainContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Institution Memberships &amp; Roles (${memberships.length})</h3>
            <p class="muted" style="margin:4px 0 0">Manage your Approved, Pending, and Rejected memberships across schools, colleges, madrasahs, universities and training centers.</p>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution</button>
            <button class="button ghost sm" onclick="openQuickAddInstitutionModal()">+ Create New Institution</button>
          </div>
        </div>

        <h4 style="font-size:13px;margin:14px 0 10px;color:var(--green)">✓ Approved Memberships (${approved.length})</h4>
        ${approved.length ? `<div class="membershipGrid">${approved.map(m => renderMembershipCardHTML(m, activeMem && activeMem.id === m.id)).join('')}</div>` : '<p class="muted">No approved memberships yet.</p>'}

        <h4 style="font-size:13px;margin:22px 0 10px;color:#9b6405">⏳ Pending Membership Requests (${pending.length})</h4>
        ${pending.length ? `<div class="membershipGrid">${pending.map(m => renderMembershipCardHTML(m, false)).join('')}</div>` : '<p class="muted">No pending membership requests.</p>'}

        ${rejected.length ? `
          <h4 style="font-size:13px;margin:22px 0 10px;color:#ad3251">✕ Rejected Requests (${rejected.length})</h4>
          <div class="membershipGrid">${rejected.map(m => renderMembershipCardHTML(m, false)).join('')}</div>
        ` : ''}
      </div>
    `;
  } else if (accountTab === 'Join') {
    const filteredInsts = db.institutions.filter(i => {
      const mType = joinFilterType === 'All' || i.type === joinFilterType;
      const mText = !joinFilterText || [i.name, i.location, i.eiin, i.type].join(' ').toLowerCase().includes(joinFilterText.toLowerCase());
      return mType && mText;
    });
    const selectedInst = by(db.institutions, joinSelectedInstId) || filteredInsts[0] || db.institutions[0];

    mainContent = `
      <div class="panel" style="margin-top:0">
        <h3>Join an Institution</h3>
        <p class="muted">Search for your school, college, madrasah, university or training center and submit a role membership request.</p>

        <div class="inputrow">
          <input placeholder="Search institution by name, location or EIIN..." value="${esc(joinFilterText)}" oninput="joinFilterText=this.value;renderPersonalAccountDashboard()">
          <select onchange="joinFilterType=this.value;renderPersonalAccountDashboard()">
            <option value="All">All Categories</option>
            ${types.map(t => `<option value="${t}" ${joinFilterType === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>

        <form onsubmit="submitAccountJoinMembership(event)">
          <div class="formgrid">
            <div class="field wide">
              <label>1. Select Target Institution (${filteredInsts.length} matches) *</label>
              <select name="institutionId" required onchange="joinSelectedInstId=this.value">
                ${filteredInsts.map(i => `<option value="${i.id}" ${selectedInst && i.id === selectedInst.id ? 'selected' : ''}>${iconFor[i.type] || '🏫'} ${esc(i.name)} — ${esc(i.location)} (${esc(i.type)} · EIIN: ${esc(i.eiin)})</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>2. Select Requested Role *</label>
              <select name="role" required>
                <option value="Student">🎓 Student</option>
                <option value="Teacher">👩‍🏫 Teacher / Faculty</option>
                <option value="Parent / Guardian">👪 Parent / Guardian</option>
                <option value="Staff">💼 Staff (Accounts / Library / Office)</option>
                <option value="Institution Administrator">👔 Institution Administrator</option>
              </select>
            </div>
            <div class="field">
              <label>3. Class / Department / Designation / Child Info *</label>
              <input name="title" required placeholder="e.g. Grade 9 Sec A / Lecturer in Physics / Guardian of STD-1001">
            </div>
            <div class="field">
              <label>Student / Employee / Guardian Reference ID (Optional)</label>
              <input name="referenceId" placeholder="e.g. STD-1005 or EMP-210">
            </div>
            <div class="field">
              <label>Verification Note for Institution Admin</label>
              <input name="note" placeholder="Optional note or roll number">
            </div>
          </div>
          <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">
            <button class="button" type="submit">Submit Membership Request →</button>
          </div>
        </form>
      </div>
    `;
  } else if (accountTab === 'Profile') {
    const avatars = ['🎓', '👨‍🏫', '👩‍🏫', '👩‍🎓', '👨‍🎓', '👪', '💼', '🏛️'];
    mainContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Personal Profile, Contact &amp; Identity Verification</h3>
            <p class="muted" style="margin:4px 0 0">Your unified personal identity across all connected institutions on Education.bd.</p>
          </div>
          <span class="verifiedBadge">✓ ${esc(acc.verificationStatus)} Identity</span>
        </div>

        <form onsubmit="savePersonalProfileUpdate(event)">
          <div class="field">
            <label>Profile Photo / Avatar</label>
            <div class="avatarPickerGrid">
              ${avatars.map(av => `<button type="button" class="avatarOption ${acc.avatar === av ? 'selected' : ''}" onclick="updateAccountAvatar('${av}')">${av}</button>`).join('')}
            </div>
          </div>
          <div class="formgrid">
            <div class="field">
              <label>Full Name *</label>
              <input name="name" required value="${esc(acc.name)}">
            </div>
            <div class="field">
              <label>Date of Birth *</label>
              <input name="dob" type="date" required value="${esc(acc.dob)}">
            </div>
            <div class="field">
              <label>Gender</label>
              <select name="gender">
                ${['Male', 'Female', 'Other'].map(g => `<option ${acc.gender === g ? 'selected' : ''}>${g}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Blood Group</label>
              <select name="bloodGroup">
                ${['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(b => `<option ${acc.bloodGroup === b ? 'selected' : ''}>${b}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Email Address *</label>
              <input name="email" type="email" required value="${esc(acc.email)}">
            </div>
            <div class="field">
              <label>Mobile Phone *</label>
              <input name="phone" required value="${esc(acc.phone)}">
            </div>
            <div class="field">
              <label>NID / Birth Certificate Number *</label>
              <input name="nid" required value="${esc(acc.nid)}">
            </div>
            <div class="field">
              <label>Emergency Contact</label>
              <input name="emergencyContact" value="${esc(acc.emergencyContact || '')}">
            </div>
            <div class="field wide">
              <label>Present Address</label>
              <input name="address" value="${esc(acc.address)}">
            </div>
            <div class="field wide">
              <label>Personal Bio</label>
              <textarea name="bio" rows="2">${esc(acc.bio || '')}</textarea>
            </div>
          </div>
          <button class="button" type="submit">Save Personal Profile ✓</button>
        </form>
      </div>
    `;
  } else if (accountTab === 'Notifications') {
    const list = acc.notifications || [];
    mainContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <h3>Personal Notifications (${list.length})</h3>
          <button class="button ghost sm" onclick="markAllPersonalNotifsRead()">Mark all as read ✓</button>
        </div>
        <div class="notice-list">
          ${list.length ? list.map(n => `
            <article style="background:${n.read ? '#fff' : '#f2fbf6'};border-color:${n.read ? 'var(--line)' : '#a9dec3'}">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <b>${n.read ? '' : '🟢 '}${esc(n.title)}</b>
                <small class="muted">${esc(n.date)}</small>
              </div>
              <p>${esc(n.body)}</p>
            </article>
          `).join('') : '<div class="empty-state">No notifications yet.</div>'}
        </div>
      </div>
    `;
  } else if (accountTab === 'Settings') {
    const s = acc.settings || {};
    mainContent = `
      <div class="panel" style="margin-top:0">
        <h3>Account Security &amp; Preferences</h3>
        <form onsubmit="savePersonalAccountSettings(event)" style="margin-top:14px">
          <div class="formgrid">
            <div class="field">
              <label><input type="checkbox" name="emailNotif" ${s.emailNotif ? 'checked' : ''} style="width:auto;margin-right:6px"> Email Notifications</label>
            </div>
            <div class="field">
              <label><input type="checkbox" name="smsNotif" ${s.smsNotif ? 'checked' : ''} style="width:auto;margin-right:6px"> SMS Alerts (Attendance, Fees &amp; Results)</label>
            </div>
            <div class="field">
              <label><input type="checkbox" name="inAppNotif" ${s.inAppNotif ? 'checked' : ''} style="width:auto;margin-right:6px"> In-App Dashboard Notifications</label>
            </div>
            <div class="field">
              <label><input type="checkbox" name="twoFactor" ${s.twoFactor ? 'checked' : ''} style="width:auto;margin-right:6px"> Two-Factor Authentication (2FA Simulation)</label>
            </div>
            <div class="field">
              <label>Update Password</label>
              <input name="newPassword" type="password" placeholder="Leave blank to keep current password">
            </div>
          </div>
          <div class="btnrow" style="margin-top:12px">
            <button class="button" type="submit">Save Account Settings</button>
            <button class="button ghost" type="button" onclick="logout()">Sign Out of Personal Account</button>
          </div>
        </form>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="subPageHeader">
      <div>
        <div class="admin-crumb"><a href="#" onclick="event.preventDefault();showPage('home')">Home</a> / Unified Personal Account</div>
        <h1>Personal Account &amp; Role Hub</h1>
        <p>Manage your personal identity, join multiple institutions, and switch between your authorized roles.</p>
      </div>
      <div class="btnrow">
        <button class="button ghost sm" onclick="openQuickAddInstitutionModal()">+ Create New Institution</button>
        <button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution</button>
      </div>
    </div>

    <div class="accountShell">
      <aside class="accountSidebar">
        <div class="accountUserCard">
          <div class="accountBigAvatar">${esc(acc.avatar || '👤')}</div>
          <b style="font-size:16px;display:block">${esc(acc.name)}</b>
          <div class="muted" style="margin:3px 0 8px">${esc(acc.email)}</div>
          <span class="verifiedBadge">✓ ${esc(acc.verificationStatus)} Account</span>
        </div>
        ${navItems.map(([key, label, badge]) => `
          <button class="accountNavBtn ${accountTab === key ? 'active' : ''}" onclick="accountTab='${key}';renderPersonalAccountDashboard()">
            <span>${label}</span>
            ${badge !== '' ? `<span class="pill">${esc(badge)}</span>` : ''}
          </button>
        `).join('')}
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
          <button class="button ghost sm" style="width:100%" onclick="logout()">Sign Out</button>
        </div>
      </aside>

      <div>
        ${mainContent}
      </div>
    </div>
  `;
}

function renderMembershipCardHTML(m, isCurrent) {
  const pillClass = m.status === 'Approved' ? '' : m.status === 'Pending' ? 'Pending' : 'Rejected';
  return `
    <div class="membershipCard ${isCurrent ? 'activeContext' : ''}">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px">
          <span class="eyebrow">${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionType.toUpperCase())}</span>
          <div style="display:flex;gap:6px;align-items:center">
            ${isCurrent ? '<span class="verifiedBadge">● Active Role</span>' : ''}
            <span class="pill ${pillClass}">${esc(m.status)}</span>
          </div>
        </div>
        <h4 style="font-size:15px;margin:0 0 4px">${ROLE_ICONS[m.role] || '🎭'} ${esc(m.role)}</h4>
        <div class="courseInstLink" onclick="openPublicProfile('${m.institutionId}')" style="margin-bottom:4px">${esc(m.institutionName)} ↗</div>
        <div class="muted" style="font-size:11px">${esc(m.title)} · ID: <b>${esc(m.referenceId)}</b></div>
      </div>
      <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
        ${m.status === 'Approved' ? `
          ${!isCurrent ? `<button class="button sm" onclick="switchActiveMembership('${m.id}')">Switch to this Role</button>` : `<button class="button sm" onclick="launchActiveRoleWorkspace()">Open Workspace ↗</button>`}
          <button class="table-button" onclick="openPublicProfile('${m.institutionId}')">Institution</button>
        ` : m.status === 'Pending' ? `
          <button class="button sm" onclick="simulateMembershipDecision('${m.id}','Approved')">✓ Simulate Admin Approval</button>
          <button class="table-button" onclick="simulateMembershipDecision('${m.id}','Rejected')">Reject</button>
        ` : `
          <button class="table-button" onclick="simulateMembershipDecision('${m.id}','Pending')">Re-apply</button>
        `}
      </div>
    </div>
  `;
}

function simulateMembershipDecision(memId, newStatus) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const mem = (acc.memberships || []).find(m => m.id === memId);
  if (!mem) return;
  mem.status = newStatus;
  if (newStatus === 'Approved') {
    acc.activeMembershipId = mem.id;
    syncActiveInstitutionToDemo(mem);
  }
  acc.notifications.unshift({
    id: uid('NTF'),
    title: `Membership ${newStatus} — ${mem.institutionName}`,
    body: `Your ${mem.role} membership request at ${mem.institutionName} has been ${newStatus.toLowerCase()}.`,
    date: today(),
    read: false
  });
  persist(`Membership ${mem.id} (${mem.role} at ${mem.institutionName}) marked as ${newStatus}`);
  refresh();
  notify(`Membership ${newStatus}: ${mem.role} at ${mem.institutionName}`);
}

function submitAccountJoinMembership(e) {
  e.preventDefault();
  const acc = getCurrentAccount();
  if (!acc) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const inst = by(db.institutions, d.institutionId) || db.institutions[0];
  if (!inst) return;

  const newMem = {
    id: uid('MEM'),
    institutionId: inst.id,
    institutionName: inst.name,
    institutionType: inst.type,
    role: d.role,
    title: d.title.trim(),
    referenceId: (d.referenceId || '').trim() || uid(d.role.slice(0, 3).toUpperCase()),
    status: 'Pending',
    joinedAt: today()
  };

  acc.memberships.unshift(newMem);
  db.joinRequests.unshift({
    id: newMem.id,
    institutionId: inst.id,
    institutionName: inst.name,
    name: acc.name,
    role: d.role,
    contact: acc.phone || acc.email,
    status: 'Pending',
    date: today()
  });
  acc.notifications.unshift({
    id: uid('NTF'),
    title: `Join Request Sent — ${inst.name}`,
    body: `Requested ${d.role} membership (${d.title}). You can simulate admin approval under My Institutions & Roles.`,
    date: today(),
    read: false
  });
  persist(`Submitted ${d.role} join request to ${inst.name}`);
  accountTab = 'Memberships';
  refresh();
  notify(`Join request sent to ${inst.name} for role: ${d.role}`);
}

function openQuickAddInstitutionModal() {
  modal(`
    <h2>Create &amp; Own an Institution</h2>
    <p class="muted">Register a new school, college, madrasah, university or training center under your personal account.</p>
    <form onsubmit="submitQuickCreateInstitution(event)">
      <div class="formgrid">
        <div class="field wide">
          <label>Institution Name *</label>
          <input name="name" required placeholder="e.g. Sunrise International School">
        </div>
        <div class="field">
          <label>Institution Type *</label>
          <select name="type" required>
            ${types.map(t => `<option>${t}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>City / Division *</label>
          <select name="location">
            ${['Dhaka', 'Chattogram', 'Rajshahi', 'Sylhet', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'].map(d => `<option>${d}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>EIIN / Institution Code</label>
          <input name="eiin" value="EIIN-2026" required>
        </div>
        <div class="field">
          <label>Contact Phone *</label>
          <input name="phone" required placeholder="017XXXXXXXX">
        </div>
        <div class="field wide">
          <label>Campus Address *</label>
          <input name="address" required placeholder="Road, Area, District">
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Create Institution &amp; Assign Owner Role →</button>
      </footer>
    </form>
  `);
}

function submitQuickCreateInstitution(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  const acc = getCurrentAccount();
  const instId = uid('INST');
  const newInst = {
    id: instId,
    name: d.name.trim(),
    type: d.type,
    location: d.location,
    address: d.address.trim(),
    eiin: d.eiin.trim(),
    established: 2026,
    verified: true,
    rating: 5.0,
    studentsCount: 1,
    teachersCount: 1,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'National Curriculum',
    phone: d.phone.trim(),
    email: acc?.email || 'info@edu.bd',
    website: 'edu.bd',
    tagline: `${d.type} created on Education.bd.`,
    about: `${d.name} is an educational institution managed on Education.bd.`,
    facilities: ['Smart Classrooms', 'Digital Attendance'],
    programs: [{ name: 'General Admission 2026–2027', seats: 60, fee: '৳ 3,000 / month', deadline: '2026-12-31', eligibility: 'Open' }],
    teachers: [{ name: acc?.name || 'Administrator', role: 'Founder & Principal', dept: 'Administration', qualification: 'Academic Leadership', exp: '10 years', bio: 'Founding Owner.' }],
    reviews: []
  };
  db.institutions.unshift(newInst);

  if (acc) {
    const newMem = {
      id: uid('MEM'),
      institutionId: instId,
      institutionName: newInst.name,
      institutionType: newInst.type,
      role: 'Institution Owner',
      title: 'Founder & Institution Owner',
      referenceId: 'OWN-' + instId.slice(-3),
      status: 'Approved',
      joinedAt: today()
    };
    acc.memberships.unshift(newMem);
    acc.activeMembershipId = newMem.id;
    syncActiveInstitutionToDemo(newMem);
  }
  persist(`Created institution ${newInst.name} and assigned Institution Owner role`);
  closeModal();
  accountTab = 'Memberships';
  refresh();
  notify(`Created ${newInst.name} — You are now active as Institution Owner`);
}

function updateAccountAvatar(av) {
  const acc = getCurrentAccount();
  if (!acc) return;
  acc.avatar = av;
  persist('Updated personal profile avatar');
  refresh();
}

function savePersonalProfileUpdate(e) {
  e.preventDefault();
  const acc = getCurrentAccount();
  if (!acc) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  Object.assign(acc, d);
  persist('Updated personal account profile');
  refresh();
  notify('Personal profile and identity information saved');
}

function markAllPersonalNotifsRead() {
  const acc = getCurrentAccount();
  if (!acc) return;
  (acc.notifications || []).forEach(n => { n.read = true; });
  persist('Marked all personal notifications as read');
  refresh();
  notify('All notifications marked as read');
}

function savePersonalAccountSettings(e) {
  e.preventDefault();
  const acc = getCurrentAccount();
  if (!acc) return;
  const form = e.target;
  acc.settings = {
    emailNotif: form.elements.namedItem('emailNotif')?.checked || false,
    smsNotif: form.elements.namedItem('smsNotif')?.checked || false,
    inAppNotif: form.elements.namedItem('inAppNotif')?.checked || false,
    twoFactor: form.elements.namedItem('twoFactor')?.checked || false
  };
  const newPass = form.elements.namedItem('newPassword')?.value?.trim();
  if (newPass) acc.password = newPass;
  persist('Updated personal account settings');
  refresh();
  notify('Account settings and notification preferences saved');
}

// Also connect public profile's "Join Institution" modal to the signed-in user's memberships!
const _step1SubmitJoin = submitJoinInstitutionRequest;
submitJoinInstitutionRequest = function (e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const acc = getCurrentAccount();
  const reqId = uid('MEM');
  if (acc) {
    acc.memberships.unshift({
      id: reqId,
      institutionId: instId,
      institutionName: inst?.name || '',
      institutionType: inst?.type || 'School',
      role: d.role,
      title: `${d.role} Applicant`,
      referenceId: d.refId || reqId,
      status: 'Pending',
      joinedAt: today()
    });
  }
  db.joinRequests.unshift({
    id: reqId,
    institutionId: instId,
    institutionName: inst?.name || '',
    name: d.name || acc?.name || 'Applicant',
    role: d.role,
    contact: d.contact || acc?.phone || '',
    status: 'Pending',
    date: today()
  });
  persist(`Membership request (${d.role}) sent to ${inst?.name}`);
  closeModal();
  refresh();
  notify(`Membership request sent to ${inst?.name} as ${d.role}`);
};

renderTopHeaderAuthAndContextBar();

// ==================== STEP 03: INDEPENDENT STUDENT DASHBOARD (18 MODULES) ====================

const STUDENT_MODULES = [
  ['📊', 'Overview', 'DAILY SUMMARY'],
  ['🏛️', 'My Institutions', 'DAILY SUMMARY'],
  ['🎟️', 'Admissions', 'DAILY SUMMARY'],
  ['📚', 'My Classes', 'ACADEMICS & LEARNING'],
  ['💻', 'My Courses', 'ACADEMICS & LEARNING'],
  ['🗓️', 'Class Routine', 'ACADEMICS & LEARNING'],
  ['✅', 'Attendance', 'ACADEMICS & LEARNING'],
  ['📝', 'Homework', 'ACADEMICS & LEARNING'],
  ['📂', 'Learning Materials', 'ACADEMICS & LEARNING'],
  ['🧪', 'Examinations', 'ASSESSMENT & RECORDS'],
  ['🏆', 'Results', 'ASSESSMENT & RECORDS'],
  ['📜', 'Certificates', 'ASSESSMENT & RECORDS'],
  ['🎓', 'Academic History', 'ASSESSMENT & RECORDS'],
  ['📅', 'Academic Calendar', 'CAMPUS & FINANCE'],
  ['💳', 'Fees and Payments', 'CAMPUS & FINANCE'],
  ['💬', 'Teacher Communication', 'CAMPUS & FINANCE'],
  ['🔔', 'Notifications', 'ACCOUNT'],
  ['🪪', 'Personal Profile', 'ACCOUNT']
];

const INITIAL_STUDENT_PORTAL_DATA = {
  // Scoped by institutionId so switching institutions changes displayed records cleanly
  byInstitution: {
    'INST-101': {
      institutionId: 'INST-101',
      institutionName: 'Green Valley Academy',
      institutionType: 'School',
      studentId: 'STD-1001',
      programLabel: 'Grade 8 · Section A · Roll 12',
      session: '2026–2027',
      advisor: 'Farhana Ahmed (Class Teacher)',
      gpaLabel: 'GPA 4.92 / 5.00',
      attendanceSummary: { present: 44, absent: 2, late: 1, rate: '93.6%' },
      classes: [
        { code: 'MAT-801', name: 'General Mathematics', section: 'Section A', teacher: 'Farhana Ahmed', schedule: 'Sun, Tue, Thu · 09:00 AM', room: 'Room 302', mode: 'Offline', attendance: '96%' },
        { code: 'ENG-802', name: 'English First & Second Paper', section: 'Section A', teacher: 'Sabrina Chowdhury', schedule: 'Sun, Mon, Wed · 10:00 AM', room: 'Room 302', mode: 'Offline', attendance: '94%' },
        { code: 'SCI-803', name: 'General Science & Lab', section: 'Section A', teacher: 'Ashraful Alam', schedule: 'Mon, Wed · 11:15 AM', room: 'Science Lab 2', mode: 'Offline', attendance: '92%' },
        { code: 'ICT-804', name: 'Information & Communication Technology', section: 'Section A', teacher: 'Farhana Ahmed', schedule: 'Tue, Thu · 12:15 PM', room: 'ICT Lab / Zoom', mode: 'Hybrid', attendance: '95%' },
        { code: 'BNG-805', name: 'Bangla Literature & Grammar', section: 'Section A', teacher: 'Sabrina Chowdhury', schedule: 'Sun, Tue · 01:30 PM', room: 'Room 302', mode: 'Offline', attendance: '91%' }
      ],
      routine: [
        { day: 'Sunday', time: '09:00 AM – 09:50 AM', subject: 'General Mathematics', teacher: 'Farhana Ahmed', room: 'Room 302', mode: 'Offline' },
        { day: 'Sunday', time: '10:00 AM – 10:50 AM', subject: 'English First Paper', teacher: 'Sabrina Chowdhury', room: 'Room 302', mode: 'Offline' },
        { day: 'Sunday', time: '01:30 PM – 02:20 PM', subject: 'Bangla Literature', teacher: 'Sabrina Chowdhury', room: 'Room 302', mode: 'Offline' },
        { day: 'Monday', time: '10:00 AM – 10:50 AM', subject: 'English Grammar', teacher: 'Sabrina Chowdhury', room: 'Room 302', mode: 'Offline' },
        { day: 'Monday', time: '11:15 AM – 12:30 PM', subject: 'General Science Practical', teacher: 'Ashraful Alam', room: 'Science Lab 2', mode: 'Offline' },
        { day: 'Tuesday', time: '09:00 AM – 09:50 AM', subject: 'General Mathematics (Geometry)', teacher: 'Farhana Ahmed', room: 'Room 302', mode: 'Offline' },
        { day: 'Tuesday', time: '12:15 PM – 01:05 PM', subject: 'ICT & Coding Lab', teacher: 'Farhana Ahmed', room: 'ICT Lab + Live Stream', mode: 'Hybrid' },
        { day: 'Wednesday', time: '11:15 AM – 12:05 PM', subject: 'General Science Theory', teacher: 'Ashraful Alam', room: 'Room 302', mode: 'Offline' },
        { day: 'Thursday', time: '09:00 AM – 09:50 AM', subject: 'Mathematics Weekly Quiz', teacher: 'Farhana Ahmed', room: 'Room 302', mode: 'Offline' },
        { day: 'Thursday', time: '12:15 PM – 01:05 PM', subject: 'ICT Digital Citizenship', teacher: 'Farhana Ahmed', room: 'Online Live Class', mode: 'Online' }
      ],
      attendanceLogs: [
        { date: '2026-11-24', subject: 'General Mathematics', status: 'Present', remark: 'On time (08:55 AM)' },
        { date: '2026-11-23', subject: 'English First Paper', status: 'Present', remark: 'On time' },
        { date: '2026-11-22', subject: 'General Science & Lab', status: 'Present', remark: 'Lab completed' },
        { date: '2026-11-19', subject: 'ICT & Coding Lab', status: 'Late', remark: 'Joined 8 mins late' },
        { date: '2026-11-18', subject: 'General Mathematics', status: 'Present', remark: 'On time' },
        { date: '2026-11-17', subject: 'Bangla Literature', status: 'Absent', remark: 'Medical leave approved' }
      ],
      homework: [
        { id: 'SHW-101', subject: 'General Mathematics', title: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', assignedBy: 'Farhana Ahmed', dueDate: '2026-11-28', status: 'Pending', maxMarks: 20, marksObtained: null, instructions: 'Solve questions 1 to 6 with neat geometric diagrams and upload a clear scan or text proof.', submissionText: '', submissionFile: '', submittedAt: '', feedback: '' },
        { id: 'SHW-102', subject: 'General Science & Lab', title: 'Lab Report: Verification of Ohm’s Law Circuit', assignedBy: 'Ashraful Alam', dueDate: '2026-11-26', status: 'Submitted', maxMarks: 25, marksObtained: null, instructions: 'Include voltage-current observation table and resistance graph.', submissionText: 'Attached observation table for 5 resistor readings.', submissionFile: 'Ayesha_OhmsLaw_LabReport.pdf', submittedAt: '2026-11-23', feedback: 'Awaiting teacher evaluation' },
        { id: 'SHW-103', subject: 'English First Paper', title: 'Paragraph & Summary Writing: Renewable Energy in Bangladesh', assignedBy: 'Sabrina Chowdhury', dueDate: '2026-11-18', status: 'Evaluated', maxMarks: 20, marksObtained: 19, instructions: 'Write a 250-word analytical essay on solar and wind energy prospects.', submissionText: 'Submitted essay on solar home systems in rural Bangladesh.', submissionFile: 'Renewable_Energy_Essay.pdf', submittedAt: '2026-11-17', feedback: 'Excellent structure and vocabulary! (19/20)' }
      ],
      materials: [
        { id: 'MAT-1', title: 'Grade 8 Geometry Theorem Formula Sheet (PDF)', subject: 'General Mathematics', type: 'PDF Note', teacher: 'Farhana Ahmed', date: '2026-11-20', size: '1.8 MB', summary: 'Complete visual summary of circle theorems, congruency rules, and algebraic identities.' },
        { id: 'MAT-2', title: 'Chemical Reaction & Atomic Structure Lecture Slides', subject: 'General Science & Lab', type: 'Slide Deck', teacher: 'Ashraful Alam', date: '2026-11-18', size: '4.2 MB', summary: 'Illustrated slides covering valency, periodic table basics, and balancing equations.' },
        { id: 'MAT-3', title: 'Recorded Class: Introduction to HTML & Web Tables', subject: 'Information & Communication Technology', type: 'Video Lecture', teacher: 'Farhana Ahmed', date: '2026-11-15', size: '38 mins', summary: 'Step-by-step walkthrough of creating structured HTML pages.' }
      ],
      exams: [
        { id: 'SEX-101', name: 'Annual Final Examination 2026', subject: 'General Mathematics', date: '2026-12-05', time: '10:00 AM – 01:00 PM', room: 'Hall Room B (Seat 12)', maxMarks: 100, status: 'Upcoming', syllabus: 'Chapters 4, 5, 7, 8, 9 & Practical Geometry' },
        { id: 'SEX-102', name: 'Annual Final Examination 2026', subject: 'General Science', date: '2026-12-08', time: '10:00 AM – 01:00 PM', room: 'Hall Room B (Seat 12)', maxMarks: 100, status: 'Upcoming', syllabus: 'Chapters 3, 6, 8, 10 & Lab Practical' },
        { id: 'SEX-103', name: 'Half-Yearly Examination 2026', subject: 'All Core Subjects (5 Papers)', date: '2026-07-20', time: 'Completed', room: 'Hall Room A', maxMarks: 500, status: 'Published', syllabus: 'First Term Syllabus' }
      ],
      results: [
        {
          id: 'RES-101',
          examName: 'Half-Yearly Examination 2026',
          term: 'Mid-Term 2026',
          publishedDate: '2026-08-10',
          gpa: '4.92',
          grade: 'A+',
          position: '3rd in Section A',
          Breakdown: [
            { code: 'MAT-801', subject: 'General Mathematics', written: 76, mcq: 20, total: 96, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'ENG-802', subject: 'English First & Second Paper', written: 88, mcq: 0, total: 88, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'SCI-803', subject: 'General Science & Lab', written: 65, mcq: 26, total: 91, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'ICT-804', subject: 'Information & Communication Technology', written: 46, mcq: 48, total: 94, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'BNG-805', subject: 'Bangla Literature & Grammar', written: 56, mcq: 22, total: 78, max: 100, letter: 'A', gp: '4.60' }
          ]
        }
      ],
      fees: [
        { id: 'SINV-101', title: 'December 2026 Monthly Tuition & Lab Fee', category: 'Monthly Tuition', dueDate: '2026-12-10', amount: 4200, paid: 0, status: 'Unpaid', method: '', paidDate: '' },
        { id: 'SINV-102', title: 'Annual Final Examination & Sports Fee 2026', category: 'Examination Fee', dueDate: '2026-11-30', amount: 2500, paid: 1000, status: 'Partial', method: 'bKash (demo)', paidDate: '2026-11-15' },
        { id: 'SINV-103', title: 'November 2026 Monthly Tuition Fee', category: 'Monthly Tuition', dueDate: '2026-11-10', amount: 4200, paid: 4200, status: 'Paid', method: 'bKash (demo)', paidDate: '2026-11-06' },
        { id: 'SINV-104', title: 'October 2026 Monthly Tuition Fee', category: 'Monthly Tuition', dueDate: '2026-10-10', amount: 4200, paid: 4200, status: 'Paid', method: 'Bank transfer', paidDate: '2026-10-08' }
      ],
      certificates: [
        { id: 'CERT-101', title: 'Academic Excellence & Merit Scholarship Certificate', type: 'Merit Award', issueDate: '2026-08-18', serialNo: 'GVA-2026-M089', description: 'Awarded for securing 96% in Mathematics and Top 3 merit position in the Half-Yearly Examination 2026.', signatory: 'Principal, Green Valley Academy' },
        { id: 'CERT-102', title: 'Inter-House Science Fair 1st Runner-Up Certificate', type: 'Co-Curricular', issueDate: '2026-09-25', serialNo: 'GVA-2026-SF14', description: 'Awarded for the Smart Solar Irrigation Prototype exhibited at the Annual Science Fair.', signatory: 'Head of Science, Green Valley Academy' }
      ],
      calendar: [
        { date: '2026-11-28', title: 'Mathematics Circle Theorem Homework Submission Deadline', type: 'Academic' },
        { date: '2026-12-05', title: 'Annual Final Examination Commences', type: 'Examination' },
        { date: '2026-12-10', title: 'Annual Sports Day & Prize Distribution', type: 'Event' },
        { date: '2026-12-16', title: 'Victory Day National Holiday & Cultural Program', type: 'Holiday' }
      ],
      messages: [
        {
          id: 'MSG-101',
          teacher: 'Farhana Ahmed',
          role: 'Senior Mathematics Teacher',
          subject: 'Question on Circle Theorem Exercise 8.2 Rider #4',
          updatedAt: '2026-11-23 04:15 PM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Assalamu Alaikum Madam, for Rider #4 in Ex 8.2, should we prove the cyclic quadrilateral property first?', time: '2026-11-23 03:40 PM' },
            { sender: 'teacher', author: 'Farhana Ahmed', text: 'Wa Alaikum Assalam! Yes, prove that opposite angles sum to 180° first, then apply the chord theorem.', time: '2026-11-23 04:15 PM' }
          ]
        },
        {
          id: 'MSG-102',
          teacher: 'Ashraful Alam',
          role: 'Head of Science',
          subject: 'Ohm’s Law Lab Graph Scale',
          updatedAt: '2026-11-22 11:20 AM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Sir, I have uploaded the Ohm’s Law lab report PDF. Please let me know if the V-I graph scale is alright.', time: '2026-11-22 11:20 AM' }
          ]
        }
      ]
    },

    'INST-104': {
      institutionId: 'INST-104',
      institutionName: 'Bengal University of Science & Technology (BUST)',
      institutionType: 'University',
      studentId: 'STD-BUST-884',
      programLabel: 'M.Sc. in Data Science & AI · Semester 2 (12 Credits)',
      session: 'Fall 2026 – Spring 2027',
      advisor: 'Dr. Tareq Aziz Chowdhury (Faculty Advisor)',
      gpaLabel: 'CGPA 3.94 / 4.00',
      attendanceSummary: { present: 26, absent: 1, late: 0, rate: '96.3%' },
      classes: [
        { code: 'CSE-5101', name: 'Advanced Machine Learning & Deep Neural Networks', section: 'Sec 1 (3.0 Cr)', teacher: 'Dr. Tareq Aziz Chowdhury', schedule: 'Mon, Wed · 06:00 PM', room: 'AI Lab 402', mode: 'Hybrid', attendance: '97%' },
        { code: 'CSE-5103', name: 'Natural Language Processing for Bangla', section: 'Sec 1 (3.0 Cr)', teacher: 'Dr. Tareq Aziz Chowdhury', schedule: 'Tue, Thu · 06:30 PM', room: 'Room 508 / Online', mode: 'Online', attendance: '96%' },
        { code: 'BUS-5204', name: 'FinTech & Quantitative Business Analytics', section: 'Sec 2 (3.0 Cr)', teacher: 'Dr. Naila Karim', schedule: 'Sat · 03:00 PM', room: 'Lecture Theater 2', mode: 'Offline', attendance: '95%' }
      ],
      routine: [
        { day: 'Monday', time: '06:00 PM – 07:30 PM', subject: 'CSE-5101: Advanced Machine Learning', teacher: 'Dr. Tareq Aziz Chowdhury', room: 'AI Lab 402', mode: 'Hybrid' },
        { day: 'Tuesday', time: '06:30 PM – 08:00 PM', subject: 'CSE-5103: Bangla NLP Seminar', teacher: 'Dr. Tareq Aziz Chowdhury', room: 'Virtual Classroom', mode: 'Online' },
        { day: 'Wednesday', time: '06:00 PM – 07:30 PM', subject: 'CSE-5101: Deep Learning Lab', teacher: 'Dr. Tareq Aziz Chowdhury', room: 'AI Lab 402', mode: 'Hybrid' },
        { day: 'Saturday', time: '03:00 PM – 05:30 PM', subject: 'BUS-5204: Quantitative Analytics', teacher: 'Dr. Naila Karim', room: 'Lecture Theater 2', mode: 'Offline' }
      ],
      attendanceLogs: [
        { date: '2026-11-23', subject: 'CSE-5101: Advanced Machine Learning', status: 'Present', remark: 'Smart card check-in' },
        { date: '2026-11-21', subject: 'BUS-5204: Quantitative Analytics', status: 'Present', remark: 'Lecture Theater 2' },
        { date: '2026-11-19', subject: 'CSE-5103: Bangla NLP Seminar', status: 'Present', remark: 'Online session attended' }
      ],
      homework: [
        { id: 'SHW-401', subject: 'CSE-5101: Advanced Machine Learning', title: 'Term Paper & PyTorch Notebook: Transformer Attention Visualization', assignedBy: 'Dr. Tareq Aziz Chowdhury', dueDate: '2026-11-30', status: 'Pending', maxMarks: 30, marksObtained: null, instructions: 'Submit Jupyter Notebook (.ipynb) and 4-page IEEE format summary PDF.', submissionText: '', submissionFile: '', submittedAt: '', feedback: '' },
        { id: 'SHW-402', subject: 'BUS-5204: Quantitative Analytics', title: 'Case Study: Mobile Financial Services Growth in Bangladesh', assignedBy: 'Dr. Naila Karim', dueDate: '2026-11-15', status: 'Evaluated', maxMarks: 20, marksObtained: 19.5, instructions: 'Econometric regression model on MFS adoption.', submissionText: 'Submitted panel regression model.', submissionFile: 'MFS_Econometrics_BUST.pdf', submittedAt: '2026-11-14', feedback: 'Publication-grade dataset analysis! (19.5/20)' }
      ],
      materials: [
        { id: 'MAT-401', title: 'Transformer Architectures & Bangla Tokenization Dataset', subject: 'CSE-5103: Bangla NLP', type: 'Dataset & PDF', teacher: 'Dr. Tareq Aziz Chowdhury', date: '2026-11-21', size: '14.5 MB', summary: 'Pre-processed Bangla corpus and lecture notes on BPE tokenization.' },
        { id: 'MAT-402', title: 'Time-Series Forecasting in Python & R', subject: 'BUS-5204: Quantitative Analytics', type: 'Code Notebook', teacher: 'Dr. Naila Karim', date: '2026-11-16', size: '2.1 MB', summary: 'ARIMA and Prophet forecasting notebooks.' }
      ],
      exams: [
        { id: 'SEX-401', name: 'Fall 2026 Semester Final Examination', subject: 'CSE-5101: Advanced Machine Learning', date: '2026-12-14', time: '06:00 PM – 08:30 PM', room: 'Academic Block C · Room 405', maxMarks: 100, status: 'Upcoming', syllabus: 'CNNs, Transformers, Reinforcement Learning & Model Evaluation' }
      ],
      results: [
        {
          id: 'RES-401',
          examName: 'Spring 2026 Semester Transcript (12 Credits)',
          term: 'Semester 1',
          publishedDate: '2026-06-30',
          gpa: '3.94',
          grade: 'A (Distinction)',
          position: 'Dean’s Honor List',
          Breakdown: [
            { code: 'CSE-5001', subject: 'Statistical Foundations for Data Science (3.0 Cr)', written: 68, mcq: 26, total: 94, max: 100, letter: 'A', gp: '4.00' },
            { code: 'CSE-5002', subject: 'Algorithms for Big Data (3.0 Cr)', written: 66, mcq: 25, total: 91, max: 100, letter: 'A', gp: '4.00' },
            { code: 'CSE-5005', subject: 'Research Methodology & AI Ethics (3.0 Cr)', written: 62, mcq: 26, total: 88, max: 100, letter: 'A-', gp: '3.75' }
          ]
        }
      ],
      fees: [
        { id: 'SINV-401', title: 'Fall 2026 Semester Tuition Installment 2 (4 Credits)', category: 'Semester Credit Fee', dueDate: '2026-12-05', amount: 24000, paid: 0, status: 'Unpaid', method: '', paidDate: '' },
        { id: 'SINV-402', title: 'Fall 2026 Semester Tuition Installment 1 & Lab Fee', category: 'Semester Credit Fee', dueDate: '2026-09-15', amount: 24000, paid: 24000, status: 'Paid', method: 'Bank transfer', paidDate: '2026-09-10' }
      ],
      certificates: [
        { id: 'CERT-401', title: 'Dean’s Merit Honour Certificate — Spring 2026', type: 'University Honour', issueDate: '2026-07-15', serialNo: 'BUST-DEAN-2026-884', description: 'Awarded for achieving CGPA 3.94 / 4.00 in the M.Sc. in Data Science & AI program.', signatory: 'Vice Chancellor, BUST' }
      ],
      calendar: [
        { date: '2026-11-30', title: 'Graduate Term Paper Submission Deadline', type: 'Academic' },
        { date: '2026-12-14', title: 'Fall 2026 Semester Final Examinations Begin', type: 'Examination' },
        { date: '2026-12-28', title: 'Spring 2027 Course Advising & Credit Registration', type: 'Registration' }
      ],
      messages: [
        {
          id: 'MSG-401',
          teacher: 'Dr. Tareq Aziz Chowdhury',
          role: 'Professor & Chair, Dept. of CSE',
          subject: 'Thesis Dataset Approval for Bangla Educational NLP',
          updatedAt: '2026-11-21 08:10 PM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Dear Professor, I have prepared the 25,000-sentence Bangla STEM question dataset for our attention visualization paper.', time: '2026-11-21 07:30 PM' },
            { sender: 'teacher', author: 'Dr. Tareq Aziz Chowdhury', text: 'Great progress! Bring the validation split metrics to Wednesday’s lab meeting.', time: '2026-11-21 08:10 PM' }
          ]
        }
      ]
    },

    'INST-105': {
      institutionId: 'INST-105',
      institutionName: 'NextGen Skills & IT Training Center',
      institutionType: 'Training Center',
      studentId: 'TRN-412',
      programLabel: 'UI/UX Product Design & Full-Stack Web Bootcamp · Batch 24',
      session: 'Winter 2026 Batch',
      advisor: 'Sadia Afrin (Lead UI/UX Mentor)',
      gpaLabel: '96% Project Score',
      attendanceSummary: { present: 22, absent: 0, late: 1, rate: '95.7%' },
      classes: [
        { code: 'UX-101', name: 'UI/UX Product Design & Figma Design Systems', section: 'Batch 24 (Online)', teacher: 'Sadia Afrin', schedule: 'Sat, Mon, Wed · 08:00 PM', room: 'Live Zoom Studio', mode: 'Online', attendance: '100%' },
        { code: 'WEB-201', name: 'Full-Stack JavaScript & React Bootcamp', section: 'Batch 24 (Hybrid)', teacher: 'Arafat Hossain', schedule: 'Sun, Tue, Thu · 07:00 PM', room: 'Lab 2 / Online', mode: 'Hybrid', attendance: '93%' }
      ],
      routine: [
        { day: 'Saturday', time: '08:00 PM – 10:00 PM', subject: 'UX-101: Figma Auto-Layout & Design Tokens', teacher: 'Sadia Afrin', room: 'Online LMS Live', mode: 'Online' },
        { day: 'Sunday', time: '07:00 PM – 09:00 PM', subject: 'WEB-201: Modern JavaScript DOM & Fetch API', teacher: 'Arafat Hossain', room: 'Sylhet Lab 2 / Hybrid', mode: 'Hybrid' },
        { day: 'Monday', time: '08:00 PM – 10:00 PM', subject: 'UX-101: Interactive Prototyping Critique', teacher: 'Sadia Afrin', room: 'Online LMS Live', mode: 'Online' },
        { day: 'Wednesday', time: '08:00 PM – 10:00 PM', subject: 'UX-101: Design Handoff & Usability Testing', teacher: 'Sadia Afrin', room: 'Online LMS Live', mode: 'Online' }
      ],
      attendanceLogs: [
        { date: '2026-11-23', subject: 'UX-101: Interactive Prototyping Critique', status: 'Present', remark: 'Full 120 mins attended' },
        { date: '2026-11-22', subject: 'WEB-201: Modern JavaScript DOM', status: 'Present', remark: 'Hybrid session' }
      ],
      homework: [
        { id: 'SHW-501', subject: 'UX-101: UI/UX Product Design', title: 'Capstone Assignment: Clickable EdTech Mobile App Prototype in Figma', assignedBy: 'Sadia Afrin', dueDate: '2026-11-29', status: 'Pending', maxMarks: 50, marksObtained: null, instructions: 'Design 12 responsive screens with a reusable component library and share your Figma link.', submissionText: '', submissionFile: '', submittedAt: '', feedback: '' }
      ],
      materials: [
        { id: 'MAT-501', title: 'Education.bd Green & White Design Token Kit (.fig)', subject: 'UX-101: UI/UX Product Design', type: 'Figma UI Kit', teacher: 'Sadia Afrin', date: '2026-11-19', size: '6.4 MB', summary: 'Complete typography, color variables, and responsive card components.' }
      ],
      exams: [
        { id: 'SEX-501', name: 'BTEB & NextGen Portfolio Defense Assessment', subject: 'UI/UX Product Design Track', date: '2026-12-12', time: '07:30 PM – 09:30 PM', room: 'Online Jury Panel', maxMarks: 100, status: 'Upcoming', syllabus: 'Live presentation of 2 end-to-end UX case studies' }
      ],
      results: [
        {
          id: 'RES-501',
          examName: 'Module 1 & 2 Practical Skill Assessment',
          term: 'Batch 24 Mid-Review',
          publishedDate: '2026-11-05',
          gpa: '96%',
          grade: 'Competent (Distinction)',
          position: 'Top 5% of Batch 24',
          Breakdown: [
            { code: 'UX-M1', subject: 'User Research & Wireframing Architecture', written: 48, mcq: 48, total: 96, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'UX-M2', subject: 'Visual Hierarchy, Accessibility & Design Systems', written: 49, mcq: 47, total: 96, max: 100, letter: 'A+', gp: '5.00' }
          ]
        }
      ],
      fees: [
        { id: 'SINV-501', title: 'UI/UX Product Design Professional Track Full Course Fee', category: 'Course Fee', dueDate: '2026-09-05', amount: 8500, paid: 8500, status: 'Paid', method: 'Nagad (demo)', paidDate: '2026-09-02' }
      ],
      certificates: [
        { id: 'CERT-501', title: 'BTEB-Aligned UI/UX Foundation Competency Certificate', type: 'Skill Certificate', issueDate: '2026-11-08', serialNo: 'NG-UX-2026-412', description: 'Certified competent in User Research, Wireframing and Design Systems.', signatory: 'Director, NextGen Skills & IT Training Center' }
      ],
      calendar: [
        { date: '2026-11-29', title: 'Figma Capstone Prototype Submission', type: 'Academic' },
        { date: '2026-12-12', title: 'Final Portfolio Defense & Freelancing Career Night', type: 'Examination' }
      ],
      messages: [
        {
          id: 'MSG-501',
          teacher: 'Sadia Afrin',
          role: 'Principal UI/UX Mentor',
          subject: 'Feedback on Mobile Navigation Drawer Auto-Layout',
          updatedAt: '2026-11-20 09:45 PM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Apu, I shared my responsive auto-layout cards for the student dashboard.', time: '2026-11-20 09:15 PM' },
            { sender: 'teacher', author: 'Sadia Afrin', text: 'Checked! Your spacing tokens and contrast ratios look super clean and accessible.', time: '2026-11-20 09:45 PM' }
          ]
        }
      ]
    }
  },
  // Multi-institution academic history across the user's personal account
  academicHistory: [
    { period: '2026 – Present', institution: 'Green Valley Academy', type: 'School', program: 'Grade 8 (Section A)', result: 'GPA 4.92 / 5.00 (Mid-Term)', status: 'Active Student' },
    { period: '2026 – Present', institution: 'NextGen Skills & IT Training Center', type: 'Training Center', program: 'UI/UX Product Design Track (Batch 24)', result: '96% Distinction', status: 'Active Trainee' },
    { period: '2026 – Present', institution: 'Bengal University of Science & Technology (BUST)', type: 'University', program: 'M.Sc. in Data Science & AI', result: 'CGPA 3.94 / 4.00', status: 'Active Graduate Student' },
    { period: '2025', institution: 'Green Valley Academy', type: 'School', program: 'Grade 7 (Section A)', result: 'GPA 5.00 / 5.00 (Promoted with Merit)', status: 'Completed' },
    { period: '2024', institution: 'Green Valley Academy', type: 'School', program: 'Grade 6 (Section A)', result: 'GPA 4.88 / 5.00', status: 'Completed' }
  ]
};

let studentModule = 'Overview';
let studentRoutineDay = 'All';
let studentMaterialFilter = 'All';

function ensureStep3Data() {
  ensureStep2Data();
  if (!db.studentPortal || !db.studentPortal.byInstitution) {
    db.studentPortal = clone(INITIAL_STUDENT_PORTAL_DATA);
  }
  // Ensure USR-1001 also has INST-101 & INST-105 student access or USR-1002 has multiple student memberships so switching institutions in Student Dashboard always has 2+ institutions ready
  const u2 = db.personalAccounts.find(a => a.id === 'USR-1002');
  if (u2 && !u2.memberships.some(m => m.institutionId === 'INST-104' && m.role === 'Student')) {
    u2.memberships.push({
      id: 'MEM-203',
      institutionId: 'INST-104',
      institutionName: 'Bengal University of Science & Technology (BUST)',
      institutionType: 'University',
      role: 'Student',
      title: 'Junior Science Olympiad Youth Fellow',
      referenceId: 'STD-BUST-884',
      status: 'Approved',
      joinedAt: '2026-05-12'
    });
  }
  const u1 = db.personalAccounts.find(a => a.id === 'USR-1001');
  if (u1 && !u1.memberships.some(m => m.institutionId === 'INST-105' && m.role === 'Student')) {
    u1.memberships.push({
      id: 'MEM-107',
      institutionId: 'INST-105',
      institutionName: 'NextGen Skills & IT Training Center',
      institutionType: 'Training Center',
      role: 'Student',
      title: 'Executive UI/UX & Product Design Cohort',
      referenceId: 'TRN-412',
      status: 'Approved',
      joinedAt: '2026-08-15'
    });
  }
}
ensureStep3Data();

function getStudentMembershipsForAccount(acc) {
  if (!acc) return [];
  return (acc.memberships || []).filter(m => m.role === 'Student' && m.status === 'Approved');
}

function getActiveStudentContext() {
  ensureStep3Data();
  let acc = getCurrentAccount();
  if (!acc) {
    // Auto-select the student persona Ayesha Rahman if visitor opens Student Dashboard directly
    acc = db.personalAccounts.find(a => a.id === 'USR-1002') || db.personalAccounts[0];
    db.currentAccountId = acc.id;
    session = acc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
  }
  const studentMems = getStudentMembershipsForAccount(acc);
  let activeMem = studentMems.find(m => m.id === acc.activeMembershipId);
  if (!activeMem && studentMems.length) {
    activeMem = studentMems[0];
    acc.activeMembershipId = activeMem.id;
  }
  const instId = activeMem ? activeMem.institutionId : 'INST-101';
  if (!db.studentPortal.byInstitution[instId]) {
    const instObj = by(db.institutions, instId) || db.institutions[0];
    const template = clone(INITIAL_STUDENT_PORTAL_DATA.byInstitution['INST-101']);
    template.institutionId = instId;
    template.institutionName = instObj.name;
    template.institutionType = instObj.type;
    template.programLabel = activeMem?.title || 'Enrolled Student';
    template.studentId = activeMem?.referenceId || 'STD-1099';
    db.studentPortal.byInstitution[instId] = template;
  }
  return {
    account: acc,
    studentMemberships: studentMems,
    activeMembership: activeMem,
    portalData: db.studentPortal.byInstitution[instId]
  };
}

function openStudentDashboard(modName) {
  ensureStep3Data();
  if (modName) studentModule = modName;
  let acc = getCurrentAccount();
  if (!acc) {
    // Sign in as Student persona Ayesha Rahman so all student interactions work immediately
    const studentAcc = db.personalAccounts.find(a => a.id === 'USR-1002') || db.personalAccounts[0];
    db.currentAccountId = studentAcc.id;
    session = studentAcc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
    acc = studentAcc;
  }
  const studentMems = getStudentMembershipsForAccount(acc);
  if (studentMems.length && !studentMems.some(m => m.id === acc.activeMembershipId)) {
    acc.activeMembershipId = studentMems[0].id;
  }
  changePage('student');
}

function switchStudentInstitution(memIdOrInstId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const targetMem = ctx.studentMemberships.find(m => m.id === memIdOrInstId || m.institutionId === memIdOrInstId);
  if (targetMem) {
    acc.activeMembershipId = targetMem.id;
    syncActiveInstitutionToDemo(targetMem);
    persist(`Student switched active institution to ${targetMem.institutionName}`);
    refresh();
    notify(`Switched Student Dashboard to ${targetMem.institutionName}`);
  }
}

function navigateStudentModule(modName) {
  studentModule = modName;
  renderStudentDashboard();
  window.scrollTo(0, 0);
}

// Hook changePage & refresh & launchActiveRoleWorkspace & renderPortals for Step 3
const _step2ChangePage = changePage;
changePage = function (next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('accountPage')?.classList.toggle('hidden', next !== 'account');
  $('studentPage')?.classList.toggle('hidden', next !== 'student');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderTopHeaderAuthAndContextBar();
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'account') renderPersonalAccountDashboard();
  if (next === 'student') renderStudentDashboard();
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
};

refresh = function () {
  renderTopHeaderAuthAndContextBar();
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'account') renderPersonalAccountDashboard();
  if (page === 'student') renderStudentDashboard();
  if (page === 'demo') renderDemo();
};

const _step2LaunchWorkspace = launchActiveRoleWorkspace;
launchActiveRoleWorkspace = function () {
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }
  const mem = getActiveMembership(acc);
  if (mem && mem.role === 'Student') {
    openStudentDashboard('Overview');
    notify(`Opened Student Dashboard for ${mem.institutionName}`);
    return;
  }
  _step2LaunchWorkspace();
};

const _step1RenderPortals = renderPortals;
renderPortals = function () {
  const el = $('portalCards');
  if (!el) return;
  const roles = [
    ['🌐', 'Public Visitor', 'Browse verified institutions, courses, scholarships and public profiles.', "showPage('directory')", 'Browse Directory →'],
    ['🎓', 'Student', 'Track classes, courses, routine, attendance, homework, exams, results & fees.', "openStudentDashboard('Overview')", 'Open Student Dashboard →'],
    ['👩‍🏫', 'Teacher', 'Manage assigned classes, attendance, homework and marks entry.', "openAuth('login')", 'Teacher Access →'],
    ['👪', 'Parent / Guardian', 'Monitor children’s attendance, routine, results and fee payments.', "openAuth('login')", 'Parent Access →'],
    ['💼', 'Staff', 'Role-based workspaces for accounts, library, admission & office tasks.', "openAuth('login')", 'Staff Access →'],
    ['🏛️', 'Institution Owner', 'Register and govern one or multiple campuses on Education.bd.', "openCreateInstitutionFlow()", 'Create Institution →'],
    ['👔', 'Institution Administrator', 'Full ERP dashboard for admissions, academics, HR and finance.', "showPage('demo')", 'Open Admin Demo →'],
    ['🛡️', 'Education.bd Super Admin', 'Platform-wide verification, moderation, subscriptions and analytics.', "notify('Super Admin workspace is scheduled in upcoming steps')", 'Platform Governance →']
  ];
  el.innerHTML = roles.map(p => `<div class="feature" onclick="${p[3]}"><div class="ficon">${p[0]}</div><b>${p[1]}</b><p>${p[2]}</p><a>${p[4]}</a></div>`).join('');
};

// ==================== RENDER STUDENT DASHBOARD & ALL 18 MODULES ====================

function renderStudentDashboard() {
  const root = $('studentDashboardContainer');
  if (!root) return;
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const mems = ctx.studentMemberships;
  const activeMem = ctx.activeMembership;
  const p = ctx.portalData;

  const pendingHwCount = (p.homework || []).filter(h => h.status === 'Pending').length;
  const unpaidFees = (p.fees || []).reduce((sum, f) => sum + Math.max(0, Number(f.amount) - Number(f.paid)), 0);
  const unreadNotifs = (acc.notifications || []).filter(n => !n.read).length;

  // Build grouped sidebar items
  const groups = ['DAILY SUMMARY', 'ACADEMICS & LEARNING', 'ASSESSMENT & RECORDS', 'CAMPUS & FINANCE', 'ACCOUNT'];
  const sidebarHTML = groups.map(grp => {
    const items = STUDENT_MODULES.filter(m => m[2] === grp);
    return `<small>${grp}</small>` + items.map(([ico, label]) => {
      let badge = '';
      if (label === 'My Institutions') badge = mems.length;
      if (label === 'Homework' && pendingHwCount) badge = pendingHwCount;
      if (label === 'Notifications' && unreadNotifs) badge = unreadNotifs;
      return `
        <button class="studentNavBtn ${studentModule === label ? 'active' : ''}" onclick="navigateStudentModule('${label}')">
          <span style="display:flex;align-items:center"><span class="sico">${ico}</span>${esc(label)}</span>
          ${badge !== '' ? `<span class="pill ${label === 'Homework' ? 'Pending' : ''}">${esc(badge)}</span>` : ''}
        </button>
      `;
    }).join('');
  }).join('');

  let modContent = '';

  if (studentModule === 'Overview') {
    modContent = `
      <div class="stats-grid">
        ${stat('Attendance Rate', p.attendanceSummary.rate, `${p.attendanceSummary.present} Present · ${p.attendanceSummary.absent} Absent`)}
        ${stat('Enrolled Subjects', (p.classes || []).length, p.programLabel)}
        ${stat('Pending Homework', pendingHwCount, `${(p.homework || []).length} total assignments`)}
        ${stat('Outstanding Fees', money(unpaidFees), unpaidFees === 0 ? 'All cleared' : 'Payable online')}
      </div>

      <div class="two-col" style="margin-top:14px">
        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>🗓️ Upcoming Classes &amp; Routine</h3>
            <button class="linkbtn" onclick="navigateStudentModule('Class Routine')">Full routine →</button>
          </div>
          ${table(
      ['Day & Time', 'Subject / Course', 'Mode', 'Action'],
      (p.routine || []).slice(0, 4).map(r => `<tr>
              <td><b>${esc(r.day)}</b><div class="muted">${esc(r.time)}</div></td>
              <td><b>${esc(r.subject)}</b><div class="muted">${esc(r.teacher)} · ${esc(r.room)}</div></td>
              <td><span class="modeBadge ${esc(r.mode)}">${esc(r.mode)}</span></td>
              <td>${r.mode !== 'Offline' ? `<button class="table-button" onclick="openLiveClassSimModal('${esc(r.subject)}','${esc(r.teacher)}','${esc(r.mode)}')">Join Live</button>` : `<span class="muted">On Campus</span>`}</td>
            </tr>`)
    )}
        </div>

        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>📝 Pending &amp; Recent Homework</h3>
            <button class="linkbtn" onclick="navigateStudentModule('Homework')">All homework →</button>
          </div>
          ${table(
      ['Subject', 'Assignment', 'Due', 'Status', 'Action'],
      (p.homework || []).slice(0, 4).map(h => `<tr>
              <td><b>${esc(h.subject)}</b></td>
              <td>${esc(h.title)}</td>
              <td>${esc(h.dueDate)}</td>
              <td>${status(h.status)}</td>
              <td><button class="table-button" onclick="openStudentHomeworkModal('${h.id}')">${h.status === 'Pending' ? 'Submit' : 'View'}</button></td>
            </tr>`)
    )}
        </div>
      </div>

      <div class="two-col" style="margin-top:14px">
        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>🏆 Academic Performance (${esc(p.gpaLabel)})</h3>
            <button class="linkbtn" onclick="navigateStudentModule('Results')">View transcript →</button>
          </div>
          ${(p.results || []).length ? `
            <div style="font-size:12px;line-height:1.8">
              <div><b>Latest Term:</b> ${esc(p.results[0].examName)}</div>
              <div><b>GPA / Score:</b> <span class="pill">${esc(p.results[0].gpa)} (${esc(p.results[0].grade)})</span> · <b>Standing:</b> ${esc(p.results[0].position)}</div>
            </div>
            <div class="btnrow" style="margin-top:12px">
              <button class="button sm" onclick="openStudentReportCardModal('${p.results[0].id}')">Preview Report Card ↗</button>
              <button class="button ghost sm" onclick="navigateStudentModule('Certificates')">My Certificates (${(p.certificates || []).length})</button>
            </div>
          ` : '<p class="muted">No published results yet.</p>'}
        </div>

        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>⚡ Quick Student Actions</h3>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="navigateStudentModule('Homework')">📤 Submit Homework</button>
            <button class="button ghost sm" onclick="navigateStudentModule('Learning Materials')">📂 Study Materials</button>
            <button class="button ghost sm" onclick="navigateStudentModule('Fees and Payments')">💳 Pay Due Fees</button>
            <button class="button ghost sm" onclick="navigateStudentModule('Teacher Communication')">💬 Message Teacher</button>
            <button class="button ghost sm" onclick="navigateStudentModule('My Institutions')">🏛️ Switch Institution</button>
          </div>
        </div>
      </div>
    `;
  } else if (studentModule === 'My Institutions') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Enrolled Institutions (${mems.length})</h3>
            <p class="muted" style="margin:4px 0 0">Switch between the schools, colleges, madrasahs, universities and training centers where you study under one personal account.</p>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="showPage('directory')">+ Apply to Another Institution</button>
            <button class="button ghost sm" onclick="accountTab='Join';openPersonalAccountDashboard()">+ Join with Student ID</button>
          </div>
        </div>
        <div class="membershipGrid">
          ${mems.map(m => {
      const isCurrent = activeMem && activeMem.id === m.id;
      const instPortal = db.studentPortal.byInstitution[m.institutionId];
      return `
              <div class="membershipCard ${isCurrent ? 'activeContext' : ''}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                    <span class="eyebrow">${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionType.toUpperCase())}</span>
                    ${isCurrent ? '<span class="verifiedBadge">● Active Student Context</span>' : '<span class="pill">Approved</span>'}
                  </div>
                  <h3 style="font-size:16px;margin:0 0 5px">${esc(m.institutionName)}</h3>
                  <div class="muted" style="font-size:12px;margin-bottom:8px">${esc(m.title)} · Student ID: <b>${esc(m.referenceId)}</b></div>
                  ${instPortal ? `
                    <div class="instTags">
                      <span class="instTag">📚 ${(instPortal.classes || []).length} Classes</span>
                      <span class="instTag">✅ ${esc(instPortal.attendanceSummary.rate)} Attendance</span>
                      <span class="instTag">🏆 ${esc(instPortal.gpaLabel)}</span>
                    </div>
                  ` : ''}
                </div>
                <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                  ${!isCurrent
          ? `<button class="button sm" onclick="switchStudentInstitution('${m.id}')">Switch to ${esc(m.institutionName)} →</button>`
          : `<button class="button sm" onclick="navigateStudentModule('Overview')">Viewing Dashboard ✓</button>`}
                  <button class="table-button" onclick="openPublicProfile('${m.institutionId}')">Public Profile</button>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  } else if (studentModule === 'Admissions') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Admission Applications (${db.admissions.length})</h3>
            <p class="muted" style="margin:4px 0 0">Track online admission applications submitted across institutions on Education.bd.</p>
          </div>
          <button class="button sm" onclick="openPublicAdmissionModal('${p.institutionId}')">+ Submit New Admission Application</button>
        </div>
        ${table(
      ['Application ID', 'Applicant Name', 'Institution', 'Program / Class', 'Status', 'Action'],
      db.admissions.map(a => `<tr>
            <td><b>${esc(a.id)}</b></td>
            <td>${esc(a.name)}</td>
            <td>${esc(a.institutionName || p.institutionName)}</td>
            <td>${esc(a.class)}</td>
            <td>${status(a.status)}</td>
            <td><button class="table-button" onclick="openStudentAdmissionTrackModal('${a.id}')">Track Status</button></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'My Classes') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Enrolled Academic Classes &amp; Subjects — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">${esc(p.programLabel)} · Session ${esc(p.session)} · Advisor: ${esc(p.advisor)}</p>
          </div>
          <button class="button ghost sm" onclick="navigateStudentModule('Class Routine')">View Class Routine →</button>
        </div>
        ${table(
      ['Code', 'Subject / Course Title', 'Section / Credits', 'Instructor', 'Schedule & Room', 'Mode', 'Attendance'],
      (p.classes || []).map(c => `<tr>
            <td><b>${esc(c.code)}</b></td>
            <td><b>${esc(c.name)}</b></td>
            <td>${esc(c.section)}</td>
            <td>${esc(c.teacher)}</td>
            <td>${esc(c.schedule)}<div class="muted">${esc(c.room)}</div></td>
            <td><span class="modeBadge ${esc(c.mode)}">${esc(c.mode)}</span></td>
            <td><span class="pill">${esc(c.attendance)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'My Courses') {
    const instCourses = db.courses.filter(c => c.institutionId === p.institutionId);
    const enrolledList = db.courseEnrollments;
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Skill &amp; Special Courses</h3>
            <p class="muted" style="margin:4px 0 0">Online, Offline, and Hybrid courses offered by ${esc(p.institutionName)} or enrolled via Course Discovery.</p>
          </div>
          <button class="button sm" onclick="showPage('courses')">+ Discover More Courses</button>
        </div>
        <div class="courseGrid">
          ${instCourses.map(c => `
            <div class="courseCard">
              <div>
                <div class="courseCardTop">
                  <span class="modeBadge ${esc(c.mode)}">● ${esc(c.mode)}</span>
                  <span class="pill">Active Track</span>
                </div>
                <h3>${esc(c.title)}</h3>
                <div class="muted" style="font-size:11px;margin-bottom:8px">👩‍🏫 ${esc(c.instructor)} · 🗓️ ${esc(c.schedule)}</div>
                <div style="font-size:11px;font-weight:700;color:var(--deep)">Course Progress: 75%</div>
                <div class="progressTrack"><div class="progressFill" style="width:75%"></div></div>
                <p class="muted" style="font-size:11px;margin:8px 0">${esc(c.summary)}</p>
              </div>
              <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                <button class="button sm" onclick="openLiveClassSimModal('${esc(c.title)}','${esc(c.instructor)}','${esc(c.mode)}')">▶ Launch Lesson</button>
                <button class="button ghost sm" onclick="openCourseDetailModal('${c.id}')">Syllabus</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      ${enrolledList.length ? `
        <div class="panel">
          <h3>Recently Enrolled Courses (${enrolledList.length})</h3>
          ${table(
      ['Enrollment ID', 'Course Title', 'Institution', 'Mode', 'Enrolled Date'],
      enrolledList.map(e => `<tr>
              <td><b>${esc(e.id)}</b></td>
              <td><b>${esc(e.courseTitle)}</b></td>
              <td>${esc(e.institutionName)}</td>
              <td><span class="modeBadge ${esc(e.mode)}">${esc(e.mode)}</span></td>
              <td>${esc(e.date)}</td>
            </tr>`)
    )}
        </div>
      ` : ''}
    `;
  } else if (studentModule === 'Class Routine') {
    const days = ['All', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
    const filteredRoutine = (p.routine || []).filter(r => studentRoutineDay === 'All' || r.day === studentRoutineDay);
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Weekly Class Routine — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">${esc(p.programLabel)} · Filter by day or join online/hybrid sessions directly.</p>
          </div>
        </div>
        <div class="routineDayTabs">
          ${days.map(d => `<button class="chip ${studentRoutineDay === d ? 'active' : ''}" onclick="studentRoutineDay='${d}';renderStudentDashboard()">${d}</button>`).join('')}
        </div>
        ${table(
      ['Day', 'Time Slot', 'Subject / Course', 'Teacher / Instructor', 'Room / Venue', 'Mode', 'Action'],
      filteredRoutine.map(r => `<tr>
            <td><b>${esc(r.day)}</b></td>
            <td>${esc(r.time)}</td>
            <td><b>${esc(r.subject)}</b></td>
            <td>${esc(r.teacher)}</td>
            <td>${esc(r.room)}</td>
            <td><span class="modeBadge ${esc(r.mode)}">${esc(r.mode)}</span></td>
            <td>${r.mode !== 'Offline'
          ? `<button class="button sm" onclick="openLiveClassSimModal('${esc(r.subject)}','${esc(r.teacher)}','${esc(r.mode)}')">Join Class ↗</button>`
          : `<span class="pill">In-Person</span>`}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Attendance') {
    const a = p.attendanceSummary;
    modContent = `
      <div class="stats-grid">
        ${stat('Overall Attendance', a.rate, p.institutionName)}
        ${stat('Days Present', a.present, 'Verified attendance')}
        ${stat('Days Absent', a.absent, 'Excused / medical')}
        ${stat('Late Arrivals', a.late, 'Recorded check-ins')}
      </div>
      <div class="panel">
        <h3>Subject-wise Attendance Summary</h3>
        ${table(
      ['Code', 'Subject / Course', 'Instructor', 'Mode', 'Attendance %'],
      (p.classes || []).map(c => `<tr>
            <td><b>${esc(c.code)}</b></td>
            <td><b>${esc(c.name)}</b></td>
            <td>${esc(c.teacher)}</td>
            <td><span class="modeBadge ${esc(c.mode)}">${esc(c.mode)}</span></td>
            <td><span class="pill">${esc(c.attendance)}</span></td>
          </tr>`)
    )}
      </div>
      <div class="panel">
        <h3>Recent Daily Attendance Log</h3>
        ${table(
      ['Date', 'Subject / Session', 'Status', 'Remarks'],
      (p.attendanceLogs || []).map(l => `<tr>
            <td><b>${esc(l.date)}</b></td>
            <td>${esc(l.subject)}</td>
            <td>${status(l.status)}</td>
            <td class="muted">${esc(l.remark)}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Homework') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Homework &amp; Assignments — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">View teacher instructions, submit your homework files/answers, and check evaluation feedback.</p>
          </div>
        </div>
        ${table(
      ['Subject', 'Assignment Title', 'Assigned By', 'Due Date', 'Status', 'Score / Max', 'Action'],
      (p.homework || []).map(h => `<tr>
            <td><b>${esc(h.subject)}</b></td>
            <td>
              <b>${esc(h.title)}</b>
              <div class="muted">${esc(h.instructions)}</div>
              ${h.feedback ? `<div style="font-size:11px;color:var(--green);margin-top:3px">💬 <b>Teacher Feedback:</b> ${esc(h.feedback)}</div>` : ''}
            </td>
            <td>${esc(h.assignedBy)}</td>
            <td>${esc(h.dueDate)}</td>
            <td>${status(h.status)}</td>
            <td><b>${h.marksObtained !== null ? `${h.marksObtained} / ${h.maxMarks}` : `— / ${h.maxMarks}`}</b></td>
            <td>
              <button class="${h.status === 'Pending' ? 'button sm' : 'table-button'}" onclick="openStudentHomeworkModal('${h.id}')">
                ${h.status === 'Pending' ? '📤 Submit Now' : 'View / Update'}
              </button>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Learning Materials') {
    const subjects = ['All', ...new Set((p.materials || []).map(m => m.subject))];
    const list = (p.materials || []).filter(m => studentMaterialFilter === 'All' || m.subject === studentMaterialFilter);
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Learning Materials &amp; Resources — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Lecture notes, PDFs, slides, datasets and recorded video lessons shared by your teachers.</p>
          </div>
        </div>
        <div class="chips" style="margin:0 0 16px">
          ${subjects.map(s => `<button class="chip ${studentMaterialFilter === s ? 'active' : ''}" onclick="studentMaterialFilter='${s}';renderStudentDashboard()">${esc(s)}</button>`).join('')}
        </div>
        ${table(
      ['Title', 'Subject', 'Format', 'Shared By', 'Date & Size', 'Action'],
      list.map(m => `<tr>
            <td><b>${esc(m.title)}</b><div class="muted">${esc(m.summary)}</div></td>
            <td>${esc(m.subject)}</td>
            <td><span class="verifiedBadge">${esc(m.type)}</span></td>
            <td>${esc(m.teacher)}</td>
            <td>${esc(m.date)} · ${esc(m.size)}</td>
            <td><button class="button sm" onclick="openMaterialPreviewModal('${m.id}')">Preview / Download</button></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Examinations') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Examinations &amp; Admit Cards — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Upcoming examination routine, exam hall allocation, syllabus and digital admit card.</p>
          </div>
          <button class="button sm" onclick="openStudentAdmitCardModal()">🪪 Preview &amp; Print Admit Card</button>
        </div>
        ${table(
      ['Examination', 'Subject / Course', 'Date & Time', 'Venue / Seat', 'Syllabus', 'Max Marks', 'Status'],
      (p.exams || []).map(x => `<tr>
            <td><b>${esc(x.name)}</b></td>
            <td><b>${esc(x.subject)}</b></td>
            <td>${esc(x.date)}<div class="muted">${esc(x.time)}</div></td>
            <td>${esc(x.room)}</td>
            <td class="muted">${esc(x.syllabus)}</td>
            <td>${esc(x.maxMarks)}</td>
            <td>${status(x.status)}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Results') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Published Academic Results &amp; Transcripts — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Cumulative Standing: <b>${esc(p.gpaLabel)}</b> · View subject-wise marks and print official report cards.</p>
          </div>
        </div>
        ${(p.results || []).map(res => `
          <div class="panel" style="background:#f9fdfb">
            <div class="panel-head">
              <div>
                <h4>🏆 ${esc(res.examName)} (${esc(res.term)})</h4>
                <div class="muted">Published: ${esc(res.publishedDate)} · Merit Position: <b>${esc(res.position)}</b></div>
              </div>
              <div class="btnrow">
                <span class="ratingPill" style="font-size:13px">GPA / Score: ${esc(res.gpa)} (${esc(res.grade)})</span>
                <button class="button sm" onclick="openStudentReportCardModal('${res.id}')">🖨️ View &amp; Print Report Card</button>
              </div>
            </div>
            ${table(
      ['Code', 'Subject / Course', 'Written / Theory', 'MCQ / Lab', 'Total Marks', 'Grade', 'Grade Point'],
      (res.Breakdown || []).map(b => `<tr>
                <td><b>${esc(b.code)}</b></td>
                <td><b>${esc(b.subject)}</b></td>
                <td>${esc(b.written)}</td>
                <td>${esc(b.mcq)}</td>
                <td><b>${esc(b.total)} / ${esc(b.max)}</b></td>
                <td><span class="pill">${esc(b.letter)}</span></td>
                <td><b>${esc(b.gp)}</b></td>
              </tr>`)
    )}
          </div>
        `).join('')}
      </div>
    `;
  } else if (studentModule === 'Certificates') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Issued Certificates &amp; Achievements — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Digital verifiable certificates issued to your personal academic record.</p>
          </div>
        </div>
        <div class="membershipGrid">
          ${(p.certificates || []).map(c => `
            <div class="certCard">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                  <span class="verifiedBadge">📜 ${esc(c.type)}</span>
                  <small class="muted">Serial: <b>${esc(c.serialNo)}</b></small>
                </div>
                <h3 style="font-size:16px;margin:0 0 6px">${esc(c.title)}</h3>
                <p class="muted" style="line-height:1.6;margin:0 0 8px">${esc(c.description)}</p>
                <div class="muted" style="font-size:11px">Issued: <b>${esc(c.issueDate)}</b> · Signed by: <b>${esc(c.signatory)}</b></div>
              </div>
              <div class="btnrow">
                <button class="button sm" onclick="openCertificatePreviewModal('${c.id}')">Preview &amp; Download Certificate ↗</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (studentModule === 'Academic History') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Multi-Institution Academic History</h3>
            <p class="muted" style="margin:4px 0 0">Complete lifelong academic timeline linked to your Unified Personal Account (${esc(acc.name)}).</p>
          </div>
        </div>
        ${table(
      ['Academic Period', 'Institution Name', 'Category', 'Class / Degree / Program', 'GPA / Result', 'Status'],
      (db.studentPortal.academicHistory || []).map(h => `<tr>
            <td><b>${esc(h.period)}</b></td>
            <td><b>${esc(h.institution)}</b></td>
            <td><span class="verifiedBadge">${iconFor[h.type] || '🏫'} ${esc(h.type)}</span></td>
            <td>${esc(h.program)}</td>
            <td><b>${esc(h.result)}</b></td>
            <td><span class="pill">${esc(h.status)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Academic Calendar') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Academic Calendar &amp; Institutional Events — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Upcoming examination dates, assignment deadlines, holidays and campus events.</p>
          </div>
        </div>
        ${table(
      ['Date', 'Event / Milestone Title', 'Category'],
      (p.calendar || []).map(ev => `<tr>
            <td><b>${esc(ev.date)}</b></td>
            <td><b>${esc(ev.title)}</b></td>
            <td><span class="pill">${esc(ev.type)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Fees and Payments') {
    const totalBilled = (p.fees || []).reduce((s, f) => s + Number(f.amount), 0);
    const totalPaid = (p.fees || []).reduce((s, f) => s + Number(f.paid), 0);
    const totalDue = Math.max(0, totalBilled - totalPaid);

    modContent = `
      <div class="stats-grid">
        ${stat('Total Assigned Fees', money(totalBilled), p.institutionName)}
        ${stat('Total Paid', money(totalPaid), 'Verified receipts')}
        ${stat('Current Due Balance', money(totalDue), totalDue ? 'Action required' : 'No dues')}
        ${stat('Invoices', (p.fees || []).length, 'Academic session ' + p.session)}
      </div>
      <div class="panel">
        <div class="panel-head">
          <h3>Student Fee Invoices &amp; Payment History</h3>
        </div>
        ${table(
      ['Invoice ID', 'Fee Description', 'Category', 'Due Date', 'Total', 'Paid', 'Due', 'Status', 'Action'],
      (p.fees || []).map(f => {
        const due = Math.max(0, Number(f.amount) - Number(f.paid));
        return `<tr>
              <td><b>${esc(f.id)}</b></td>
              <td><b>${esc(f.title)}</b>${f.paidDate ? `<div class="muted">Paid via ${esc(f.method)} on ${esc(f.paidDate)}</div>` : ''}</td>
              <td>${esc(f.category)}</td>
              <td>${esc(f.dueDate)}</td>
              <td>${money(f.amount)}</td>
              <td>${money(f.paid)}</td>
              <td><b>${money(due)}</b></td>
              <td>${status(f.status)}</td>
              <td>
                ${due > 0
            ? `<button class="button sm" onclick="openStudentFeePayModal('${f.id}')">Pay ${money(due)}</button>`
            : `<button class="table-button" onclick="openStudentFeeReceiptModal('${f.id}')">Receipt</button>`}
              </td>
            </tr>`;
      })
    )}
      </div>
    `;
  } else if (studentModule === 'Teacher Communication') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Teacher &amp; Instructor Communication — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Ask academic questions, clarify homework instructions, or message your course teachers directly.</p>
          </div>
          <button class="button sm" onclick="openNewTeacherMessageModal()">+ New Message to Teacher</button>
        </div>
        ${(p.messages || []).map(m => `
          <div class="msgThreadBox">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <div>
                <b style="font-size:14px">${esc(m.subject)}</b>
                <div class="muted">With <b>${esc(m.teacher)}</b> (${esc(m.role)})</div>
              </div>
              <small class="muted">Updated: ${esc(m.updatedAt)}</small>
            </div>
            <div>
              ${(m.thread || []).map(t => `
                <div class="msgBubble ${t.sender === 'student' ? 'student' : 'teacher'}">
                  <b>${esc(t.author)}:</b> ${esc(t.text)}
                  <div class="muted" style="font-size:10px;margin-top:3px">${esc(t.time)}</div>
                </div>
              `).join('')}
            </div>
            <form onsubmit="submitStudentMessageReply(event,'${m.id}')" style="display:flex;gap:8px;margin-top:10px">
              <input name="replyText" required placeholder="Write a reply to ${esc(m.teacher)}..." style="flex:1;padding:9px 12px;border:1px solid var(--line);border-radius:9px;font-size:12px">
              <button class="button sm" type="submit">Send Reply</button>
            </form>
          </div>
        `).join('')}
      </div>
    `;
  } else if (studentModule === 'Notifications') {
    const list = acc.notifications || [];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <h3>Student Notifications (${list.length})</h3>
          <button class="button ghost sm" onclick="markAllPersonalNotifsRead()">Mark all as read ✓</button>
        </div>
        <div class="notice-list">
          ${list.map(n => `
            <article style="background:${n.read ? '#fff' : '#f2fbf6'}">
              <div style="display:flex;justify-content:space-between">
                <b>${n.read ? '' : '🟢 '}${esc(n.title)}</b>
                <small class="muted">${esc(n.date)}</small>
              </div>
              <p>${esc(n.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  } else if (studentModule === 'Personal Profile') {
    const avatars = ['🎓', '👩‍🎓', '👨‍🎓', '👨‍🏫', '👩‍🏫', '👪', '💼', '🏛️'];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Student Personal &amp; Academic Profile</h3>
            <p class="muted" style="margin:4px 0 0">Connected to your Unified Personal Account (${esc(acc.id)}). Changes saved here update your personal account across Education.bd.</p>
          </div>
          <button class="button ghost sm" onclick="accountTab='Profile';openPersonalAccountDashboard()">Open Personal Account Hub ↗</button>
        </div>
        <div class="two-col">
          <div class="panel" style="margin:0">
            <h4>Edit Personal Identity &amp; Contact</h4>
            <form onsubmit="savePersonalProfileUpdate(event)">
              <div class="field">
                <label>Avatar</label>
                <div class="avatarPickerGrid">
                  ${avatars.map(av => `<button type="button" class="avatarOption ${acc.avatar === av ? 'selected' : ''}" onclick="updateAccountAvatar('${av}')">${av}</button>`).join('')}
                </div>
              </div>
              <div class="formgrid">
                <div class="field"><label>Full Name *</label><input name="name" required value="${esc(acc.name)}"></div>
                <div class="field"><label>Date of Birth *</label><input name="dob" type="date" required value="${esc(acc.dob)}"></div>
                <div class="field"><label>Email *</label><input name="email" type="email" required value="${esc(acc.email)}"></div>
                <div class="field"><label>Mobile Phone *</label><input name="phone" required value="${esc(acc.phone)}"></div>
                <div class="field"><label>Blood Group</label><input name="bloodGroup" value="${esc(acc.bloodGroup || 'A+')}"></div>
                <div class="field"><label>Guardian / Emergency Contact</label><input name="emergencyContact" value="${esc(acc.emergencyContact || '')}"></div>
                <div class="field wide"><label>Present Address</label><input name="address" value="${esc(acc.address)}"></div>
              </div>
              <button class="button sm" type="submit">Save Profile Changes ✓</button>
            </form>
          </div>
          <div class="panel" style="margin:0">
            <h4>Current Institution Academic Profile</h4>
            <div style="font-size:12px;line-height:2.1">
              <div><b>Active Institution:</b> ${esc(p.institutionName)} (${esc(p.institutionType)})</div>
              <div><b>Student ID:</b> ${esc(p.studentId)}</div>
              <div><b>Program / Class:</b> ${esc(p.programLabel)}</div>
              <div><b>Academic Session:</b> ${esc(p.session)}</div>
              <div><b>Advisor / Class Teacher:</b> ${esc(p.advisor)}</div>
              <div><b>Current Standing:</b> <span class="pill">${esc(p.gpaLabel)}</span></div>
              <div><b>Identity Verification:</b> <span class="verifiedBadge">✓ ${esc(acc.verificationStatus)}</span></div>
              <div><b>Total Enrolled Institutions:</b> ${mems.length} campuses</div>
            </div>
            <div class="btnrow" style="margin-top:14px">
              <button class="button ghost sm" onclick="navigateStudentModule('Academic History')">View Academic History</button>
              <button class="button ghost sm" onclick="navigateStudentModule('Certificates')">View Certificates</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="studentHeroBar">
      <div class="studentHeroIdentity">
        <div class="studentHeroAvatar">${esc(acc.avatar || '👩‍🎓')}</div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="verifiedBadge" style="background:#ffffff24;color:#fff">🎓 STUDENT DASHBOARD</span>
            <span class="verifiedBadge">ID: ${esc(p.studentId)}</span>
            <span class="verifiedBadge" style="background:#fff4d6;color:#8c5800">★ ${esc(p.gpaLabel)}</span>
          </div>
          <h1 style="font-size:22px;margin:5px 0 3px">${esc(acc.name)} — ${esc(p.institutionName)}</h1>
          <div style="font-size:12px;color:#d6f5e7">${esc(p.programLabel)} · Session ${esc(p.session)} · ${esc(p.advisor)}</div>
        </div>
      </div>

      <div class="studentInstSwitcherBox">
        <div>
          <label style="display:block">Switch Student Institution (${mems.length})</label>
          <select onchange="switchStudentInstitution(this.value)" aria-label="Switch Student Institution">
            ${mems.map(m => `<option value="${esc(m.id)}" ${activeMem && m.id === activeMem.id ? 'selected' : ''}>${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionName)} (${esc(m.institutionType)})</option>`).join('')}
          </select>
        </div>
        <button class="button light sm" onclick="openPersonalAccountDashboard()">👤 Personal Account</button>
      </div>
    </div>

    <div class="studentShell">
      <aside class="studentSidebar">
        ${sidebarHTML}
      </aside>
      <div>
        <div class="demoTitle" style="margin-bottom:14px">
          <div>
            <div class="admin-crumb">Student Portal / ${esc(p.institutionName)} / ${esc(studentModule)}</div>
            <h2>${esc(studentModule)}</h2>
          </div>
          <div class="btnrow">
            <button class="button ghost sm" onclick="openPublicProfile('${p.institutionId}')">🏛️ Campus Profile</button>
            <button class="button ghost sm" onclick="navigateStudentModule('My Institutions')">🔄 Switch Institution</button>
          </div>
        </div>
        ${modContent}
      </div>
    </div>
  `;
}

// ==================== STEP 3 INTERACTIVE STUDENT WORKFLOW MODALS ====================

function openStudentHomeworkModal(hwId) {
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const h = (p.homework || []).find(x => x.id === hwId);
  if (!h) return;

  modal(`
    <span class="pill ${esc(h.status)}">${esc(h.status)}</span>
    <h2 style="margin-top:8px">${esc(h.title)}</h2>
    <p class="muted">${esc(h.subject)} · Assigned by <b>${esc(h.assignedBy)}</b> · Due: <b>${esc(h.dueDate)}</b> · Max Marks: <b>${esc(h.maxMarks)}</b></p>
    <div class="panel" style="font-size:12px;line-height:1.7">
      <b>Teacher Instructions:</b><br>${esc(h.instructions)}
      ${h.feedback ? `<div style="margin-top:8px;color:var(--green)"><b>Evaluation Feedback:</b> ${esc(h.feedback)}</div>` : ''}
    </div>
    <form onsubmit="submitStudentHomeworkForm(event,'${h.id}')">
      <div class="field">
        <label>Your Written Answer / Submission Notes *</label>
        <textarea name="submissionText" rows="3" required placeholder="Type your solution summary, link, or notes for ${esc(h.assignedBy)}...">${esc(h.submissionText || '')}</textarea>
      </div>
      <div class="field">
        <label>Attach Assignment File (PDF / Image / ZIP Simulation) *</label>
        <input name="submissionFile" required value="${esc(h.submissionFile || (h.id + '_Solution_Upload.pdf'))}">
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">📤 Submit Homework to Teacher →</button>
      </footer>
    </form>
  `);
}

function submitStudentHomeworkForm(e, hwId) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const h = (p.homework || []).find(x => x.id === hwId);
  if (!h) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  h.submissionText = d.submissionText.trim();
  h.submissionFile = d.submissionFile.trim();
  h.submittedAt = today();
  if (h.status === 'Pending') {
    h.status = 'Submitted';
    h.feedback = 'Submitted on ' + h.submittedAt + ' — awaiting teacher grading.';
  }
  persist(`Homework "${h.title}" submitted by student at ${p.institutionName}`);
  closeModal();
  refresh();
  notify('Homework submitted successfully!');
}

function openLiveClassSimModal(subject, teacher, mode) {
  modal(`
    <div style="text-align:center;padding:10px">
      <span class="modeBadge ${esc(mode)}">● ${esc(mode)} Live Classroom</span>
      <h2 style="margin:10px 0 4px">${esc(subject)}</h2>
      <p class="muted">Instructor: <b>${esc(teacher)}</b> · Interactive Virtual Classroom Simulation</p>
      <div class="panel" style="background:#0a362e;color:#fff;padding:28px;border-radius:14px;margin:14px 0">
        <div style="font-size:38px;margin-bottom:8px">🎥</div>
        <b>Live Stream Active · Screen Sharing Enabled</b>
        <div style="font-size:11px;color:#b2dfd0;margin-top:6px">Audio: Connected · Attendance: Automatically Recorded ✓</div>
      </div>
      <div class="btnrow" style="justify-content:center">
        <button class="button ghost" onclick="notify('Hand raised in live session')">✋ Raise Hand</button>
        <button class="button" onclick="closeModal();notify('Attendance logged for live session')">Leave Classroom</button>
      </div>
    </div>
  `);
}

function openMaterialPreviewModal(matId) {
  const ctx = getActiveStudentContext();
  const m = (ctx.portalData.materials || []).find(x => x.id === matId);
  if (!m) return;
  modal(`
    <span class="verifiedBadge">${esc(m.type)}</span>
    <h2 style="margin-top:8px">${esc(m.title)}</h2>
    <p class="muted">${esc(m.subject)} · Uploaded by <b>${esc(m.teacher)}</b> · ${esc(m.date)} (${esc(m.size)})</p>
    <div class="panel" style="font-size:12px;line-height:1.75">
      <b>Resource Summary:</b><br>${esc(m.summary)}
      <div style="margin-top:12px;padding:12px;background:#f4faf7;border-radius:10px;border:1px solid var(--line)">
        📄 <b>Preview Ready:</b> Full study resource is available for offline reading in this demo.
      </div>
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="closeModal();notify('Downloaded ' + '${esc(m.title)}')">⬇ Download Resource (${esc(m.size)})</button>
    </footer>
  `);
}

function openStudentAdmitCardModal() {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  modal(`
    <div class="certPreviewFrame" style="text-align:left">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--green);padding-bottom:10px;margin-bottom:12px">
        <div>
          <b style="font-size:17px;color:var(--deep)">${iconFor[p.institutionType] || '🏫'} ${esc(p.institutionName)}</b>
          <div class="muted">EXAMINATION ADMIT CARD · SESSION ${esc(p.session)}</div>
        </div>
        <span class="verifiedBadge">✓ Cleared for Exam</span>
      </div>
      <div class="formgrid" style="font-size:12px;line-height:1.8">
        <div><b>Examinee Name:</b> ${esc(acc.name)}</div>
        <div><b>Student ID:</b> ${esc(p.studentId)}</div>
        <div><b>Program / Class:</b> ${esc(p.programLabel)}</div>
        <div><b>Personal Account ID:</b> ${esc(acc.id)}</div>
      </div>
      <h4 style="font-size:12px;margin:12px 0 6px">Registered Examination Papers</h4>
      ${table(
    ['Subject / Paper', 'Date & Time', 'Venue / Seat'],
    (p.exams || []).map(x => `<tr><td><b>${esc(x.subject)}</b></td><td>${esc(x.date)} · ${esc(x.time)}</td><td>${esc(x.room)}</td></tr>`)
  )}
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Print Admit Card</button>
    </footer>
  `);
}

function openStudentReportCardModal(resId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  const res = (p.results || []).find(r => r.id === resId) || p.results?.[0];
  if (!res) return;
  modal(`
    <div class="certPreviewFrame" style="text-align:left">
      <div style="text-align:center;border-bottom:2px solid var(--green);padding-bottom:10px;margin-bottom:12px">
        <b style="font-size:18px;color:var(--deep)">${iconFor[p.institutionType] || '🏫'} ${esc(p.institutionName)}</b>
        <div class="muted">OFFICIAL ACADEMIC REPORT CARD / TRANSCRIPT · ${esc(res.examName)}</div>
      </div>
      <div class="formgrid" style="font-size:12px;margin-bottom:10px">
        <div><b>Student:</b> ${esc(acc.name)} (${esc(p.studentId)})</div>
        <div><b>Program:</b> ${esc(p.programLabel)}</div>
        <div><b>GPA / Result:</b> <b>${esc(res.gpa)} (${esc(res.grade)})</b></div>
        <div><b>Merit Standing:</b> ${esc(res.position)}</div>
      </div>
      ${table(
    ['Code', 'Subject', 'Total Marks', 'Letter Grade', 'GP'],
    (res.Breakdown || []).map(b => `<tr><td>${esc(b.code)}</td><td><b>${esc(b.subject)}</b></td><td>${esc(b.total)} / ${esc(b.max)}</td><td>${esc(b.letter)}</td><td><b>${esc(b.gp)}</b></td></tr>`)
  )}
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Print Transcript</button>
    </footer>
  `);
}

function openCertificatePreviewModal(certId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  const c = (p.certificates || []).find(x => x.id === certId);
  if (!c) return;
  modal(`
    <div class="certPreviewFrame">
      <div style="font-size:36px;margin-bottom:6px">🏅</div>
      <span class="eyebrow">EDUCATION.BD VERIFIED ACADEMIC CREDENTIAL</span>
      <h2 style="color:var(--deep);margin:8px 0 4px">${esc(p.institutionName)}</h2>
      <div class="muted" style="margin-bottom:14px">Serial No: <b>${esc(c.serialNo)}</b> · Issued: ${esc(c.issueDate)}</div>
      <p style="font-size:12px">This is to certify that</p>
      <h3 style="font-size:22px;color:var(--green);margin:6px 0">${esc(acc.name)}</h3>
      <p style="font-size:12px;color:#395449;max-width:460px;margin:8px auto 16px;line-height:1.7">${esc(c.description)}</p>
      <div style="border-top:1px solid var(--line);padding-top:10px;font-size:11px;color:var(--muted)">
        Authorized Signatory: <b>${esc(c.signatory)}</b>
      </div>
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Download / Print Certificate</button>
    </footer>
  `);
}

function openStudentFeePayModal(feeId) {
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const f = (p.fees || []).find(x => x.id === feeId);
  if (!f) return;
  const due = Math.max(0, Number(f.amount) - Number(f.paid));

  modal(`
    <h2>Pay Student Fee Online (Simulated)</h2>
    <p class="muted">${esc(p.institutionName)} · Invoice <b>${esc(f.id)}</b></p>
    <div class="panel" style="font-size:12px;line-height:1.8">
      <div><b>Fee Head:</b> ${esc(f.title)}</div>
      <div><b>Total Amount:</b> ${money(f.amount)} · <b>Already Paid:</b> ${money(f.paid)}</div>
      <div><b>Remaining Due:</b> <b style="color:var(--green)">${money(due)}</b></div>
    </div>
    <form onsubmit="submitStudentFeePayment(event,'${f.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Payment Amount (BDT) *</label>
          <input name="amount" type="number" min="1" max="${due}" value="${due}" required>
        </div>
        <div class="field">
          <label>Simulated Payment Method *</label>
          <select name="method">
            <option>bKash (demo)</option>
            <option>Nagad (demo)</option>
            <option>Bank Transfer / Card (demo)</option>
          </select>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Confirm Simulated Payment (${money(due)}) →</button>
      </footer>
    </form>
  `);
}

function submitStudentFeePayment(e, feeId) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const f = (p.fees || []).find(x => x.id === feeId);
  if (!f) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const amt = Number(d.amount || 0);
  f.paid = Math.min(Number(f.amount), Number(f.paid) + amt);
  f.status = f.paid >= Number(f.amount) ? 'Paid' : 'Partial';
  f.method = d.method;
  f.paidDate = today();

  // Also record in shared db.payments for cross-dashboard consistency
  db.payments.unshift({
    id: uid('PAY'),
    invoiceId: f.id,
    amount: amt,
    method: d.method,
    date: today()
  });

  persist(`Student paid ${money(amt)} for ${f.title} (${f.id}) at ${p.institutionName}`);
  closeModal();
  refresh();
  notify(`Payment of ${money(amt)} confirmed! Receipt generated.`);
}

function openStudentFeeReceiptModal(feeId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  const f = (p.fees || []).find(x => x.id === feeId);
  if (!f) return;
  modal(`
    <h2>Student Payment Receipt</h2>
    <p class="muted">${esc(p.institutionName)} · Official Digital Receipt</p>
    <div class="panel" style="font-size:12px;line-height:1.9">
      <div><b>Invoice ID:</b> ${esc(f.id)}</div>
      <div><b>Student:</b> ${esc(acc.name)} (${esc(p.studentId)})</div>
      <div><b>Description:</b> ${esc(f.title)}</div>
      <div><b>Amount Paid:</b> <b>${money(f.paid)}</b></div>
      <div><b>Payment Method:</b> ${esc(f.method || 'Online')}</div>
      <div><b>Payment Date:</b> ${esc(f.paidDate || today())}</div>
      <div><b>Status:</b> <span class="pill">${esc(f.status)}</span></div>
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Print Receipt</button>
    </footer>
  `);
}

function openNewTeacherMessageModal() {
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const teachers = [...new Set((p.classes || []).map(c => c.teacher))];
  modal(`
    <h2>Send Message to Teacher</h2>
    <p class="muted">${esc(p.institutionName)} · Direct Academic Communication</p>
    <form onsubmit="submitNewTeacherMessage(event)">
      <div class="field">
        <label>Select Teacher / Instructor *</label>
        <select name="teacher" required>
          ${teachers.map(t => `<option>${esc(t)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Subject / Topic *</label>
        <input name="subject" required placeholder="e.g. Question about upcoming lab assignment">
      </div>
      <div class="field">
        <label>Message *</label>
        <textarea name="text" rows="3" required placeholder="Write your question clearly..."></textarea>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Send Message →</button>
      </footer>
    </form>
  `);
}

function submitNewTeacherMessage(e) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  p.messages.unshift({
    id: uid('MSG'),
    teacher: d.teacher,
    role: 'Course Instructor',
    subject: d.subject.trim(),
    updatedAt: today() + ' Just now',
    thread: [
      { sender: 'student', author: ctx.account.name, text: d.text.trim(), time: today() + ' Just now' }
    ]
  });
  persist(`Sent message to ${d.teacher} at ${p.institutionName}`);
  closeModal();
  refresh();
  notify('Message sent to ' + d.teacher);
}

function submitStudentMessageReply(e, msgId) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const m = (p.messages || []).find(x => x.id === msgId);
  if (!m) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  m.thread.push({
    sender: 'student',
    author: ctx.account.name,
    text: d.replyText.trim(),
    time: today() + ' Just now'
  });
  m.updatedAt = today() + ' Just now';
  persist(`Replied to ${m.teacher} in Teacher Communication`);
  refresh();
  notify('Reply posted');
}

function openStudentAdmissionTrackModal(appId) {
  const a = by(db.admissions, appId);
  if (!a) return;
  const inv = a.invoiceId ? by(db.invoices, a.invoiceId) : null;
  const paid = inv ? paidFor(inv.id) : 0;
  const due = inv ? Math.max(0, Number(inv.amount) - paid) : 0;
  modal(`
    <h2>Admission Application Tracker</h2>
    <p class="muted">Application ID: <b>${esc(a.id)}</b> · ${esc(a.institutionName || db.institute.name)}</p>
    <div class="panel" style="font-size:12px;line-height:1.9">
      <div><b>Applicant Name:</b> ${esc(a.name)}</div>
      <div><b>Applied Class / Program:</b> ${esc(a.class)}</div>
      <div><b>Guardian:</b> ${esc(a.guardian)} (${esc(a.phone)})</div>
      <div><b>Current Status:</b> ${status(a.status)}</div>
      ${inv ? `<div><b>Admission Invoice:</b> ${esc(inv.id)} · Total: ${money(inv.amount)} · Paid: ${money(paid)} · Due: <b>${money(due)}</b></div>` : ''}
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      ${(inv && due > 0) ? `<button class="button" onclick="openPayment('${inv.id}')">Pay Admission Fee (${money(due)}) →</button>` : ''}
    </footer>
  `);
}

// Re-render homepage portals and header context bar now that Step 3 overrides are registered
renderPortals();
renderTopHeaderAuthAndContextBar();

// ==================== STEP 04: INDEPENDENT TEACHER DASHBOARD (19 MODULES) ====================

const TEACHER_MODULES = [
  ['📊', 'Overview', 'TEACHING WORKSPACE'],
  ['🏛️', 'My Institutions', 'TEACHING WORKSPACE'],
  ['🏫', 'My Classes', 'TEACHING WORKSPACE'],
  ['📚', 'My Subjects', 'TEACHING WORKSPACE'],
  ['🎓', 'My Students', 'TEACHING WORKSPACE'],
  ['🗓️', 'Class Schedule', 'CLASSROOM OPERATIONS'],
  ['✅', 'Attendance Management', 'CLASSROOM OPERATIONS'],
  ['➕', 'Homework Creation', 'CLASSROOM OPERATIONS'],
  ['📝', 'Assignment Management', 'CLASSROOM OPERATIONS'],
  ['📥', 'Submission Review', 'CLASSROOM OPERATIONS'],
  ['📂', 'Learning Materials', 'CLASSROOM OPERATIONS'],
  ['🧪', 'Examination Management', 'EXAMS & EVALUATION'],
  ['✍️', 'Marks Entry', 'EXAMS & EVALUATION'],
  ['🏆', 'Result Management', 'EXAMS & EVALUATION'],
  ['👪', 'Guardian Communication', 'ENGAGEMENT & RECORDS'],
  ['📅', 'Academic Calendar', 'ENGAGEMENT & RECORDS'],
  ['📜', 'Teaching History', 'ENGAGEMENT & RECORDS'],
  ['🔔', 'Notifications', 'ACCOUNT'],
  ['🪪', 'Personal Profile', 'ACCOUNT']
];

const INITIAL_TEACHER_PORTAL_DATA = {
  byInstitution: {
    'INST-101': {
      institutionId: 'INST-101',
      institutionName: 'Green Valley Academy',
      institutionType: 'School',
      employeeId: 'EMP-201',
      designation: 'Senior Mathematics & ICT Teacher',
      department: 'Department of Mathematics & Science',
      session: '2026–2027',
      assignedClasses: [
        { id: 'TCLS-101', name: 'Grade 8 · Section A', subjectCode: 'MAT-801', subjectName: 'General Mathematics', studentsCount: 38, schedule: 'Sun, Tue, Thu · 09:00 AM', room: 'Room 302', mode: 'Offline', avgAttendance: '95%' },
        { id: 'TCLS-102', name: 'Grade 8 · Section A', subjectCode: 'ICT-804', subjectName: 'Information & Communication Technology', studentsCount: 38, schedule: 'Tue, Thu · 12:15 PM', room: 'ICT Lab / Hybrid', mode: 'Hybrid', avgAttendance: '96%' },
        { id: 'TCLS-103', name: 'Grade 9 · Section B', subjectCode: 'MAT-901', subjectName: 'Higher Mathematics', studentsCount: 34, schedule: 'Sun, Mon, Wed · 11:00 AM', room: 'Room 405', mode: 'Offline', avgAttendance: '93%' }
      ],
      assignedSubjects: [
        { code: 'MAT-801', name: 'General Mathematics', classGroup: 'Grade 8 · Section A', weeklyClasses: 3, syllabusProgress: 78, topicsCovered: 'Algebraic Formulae, Circle Theorems (Ex 8.1–8.2), Practical Geometry', nextTopic: 'Trigonometric Ratios Introduction' },
        { code: 'ICT-804', name: 'Information & Communication Technology', classGroup: 'Grade 8 · Section A', weeklyClasses: 2, syllabusProgress: 84, topicsCovered: 'Computer Networks, Cyber Safety, HTML & Web Tables', nextTopic: 'Spreadsheet Formulas & Charts' },
        { code: 'MAT-901', name: 'Higher Mathematics', classGroup: 'Grade 9 · Section B', weeklyClasses: 3, syllabusProgress: 70, topicsCovered: 'Set & Functions, Algebraic Expressions, Planar Vector Geometry', nextTopic: 'Infinite Series & Logarithms' }
      ],
      students: [
        { id: 'STD-1001', name: 'Ayesha Rahman', classGroup: 'Grade 8 · Section A', roll: '12', attendanceRate: '96%', currentGrade: 'A+ (96%)', guardianName: 'Khaled Rahman', guardianPhone: '01700-000001', status: 'Active', teacherNote: 'Consistently top performer in geometry and analytical riders.' },
        { id: 'STD-1004', name: 'Rafiul Karim', classGroup: 'Grade 8 · Section A', roll: '05', attendanceRate: '92%', currentGrade: 'A (84%)', guardianName: 'Fazlul Karim', guardianPhone: '01711-334499', status: 'Active', teacherNote: 'Strong in algebra; needs extra practice in circle proofs.' },
        { id: 'STD-1005', name: 'Sumaiya Akter', classGroup: 'Grade 8 · Section A', roll: '08', attendanceRate: '94%', currentGrade: 'A+ (91%)', guardianName: 'Rehana Akter', guardianPhone: '01819-221100', status: 'Active', teacherNote: 'Excellent HTML coding lab assignments.' },
        { id: 'STD-1002', name: 'Tanvir Hasan', classGroup: 'Grade 9 · Section B', roll: '07', attendanceRate: '91%', currentGrade: 'A (82%)', guardianName: 'Samira Hasan', guardianPhone: '01700-000002', status: 'Active', teacherNote: 'Good vector geometry problem solver.' },
        { id: 'STD-1006', name: 'Nabil Chowdhury', classGroup: 'Grade 9 · Section B', roll: '03', attendanceRate: '89%', currentGrade: 'A- (75%)', guardianName: 'Imran Chowdhury', guardianPhone: '01911-887766', status: 'Active', teacherNote: 'Improving steadily in weekly quizzes.' }
      ],
      schedule: [
        { day: 'Sunday', time: '09:00 AM – 09:50 AM', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics (MAT-801)', room: 'Room 302', mode: 'Offline' },
        { day: 'Sunday', time: '11:00 AM – 11:50 AM', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics (MAT-901)', room: 'Room 405', mode: 'Offline' },
        { day: 'Monday', time: '11:00 AM – 11:50 AM', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics (MAT-901)', room: 'Room 405', mode: 'Offline' },
        { day: 'Tuesday', time: '09:00 AM – 09:50 AM', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics (MAT-801)', room: 'Room 302', mode: 'Offline' },
        { day: 'Tuesday', time: '12:15 PM – 01:05 PM', classGroup: 'Grade 8 · Section A', subject: 'ICT & Coding Lab (ICT-804)', room: 'ICT Lab + Live Stream', mode: 'Hybrid' },
        { day: 'Wednesday', time: '11:00 AM – 11:50 AM', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics (MAT-901)', room: 'Room 405', mode: 'Offline' },
        { day: 'Thursday', time: '09:00 AM – 09:50 AM', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics Weekly Quiz', room: 'Room 302', mode: 'Offline' },
        { day: 'Thursday', time: '12:15 PM – 01:05 PM', classGroup: 'Grade 8 · Section A', subject: 'ICT Digital Citizenship (ICT-804)', room: 'Online Virtual Room', mode: 'Online' }
      ],
      attendanceRecords: {
        '2026-11-24__Grade 8 · Section A': {
          date: '2026-11-24',
          classGroup: 'Grade 8 · Section A',
          subject: 'General Mathematics',
          entries: {
            'STD-1001': { status: 'Present', remark: 'On time' },
            'STD-1004': { status: 'Present', remark: 'On time' },
            'STD-1005': { status: 'Late', remark: '5 mins late' }
          }
        }
      },
      assignments: [
        { id: 'SHW-101', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', title: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', dueDate: '2026-11-28', maxMarks: 20, status: 'Active', instructions: 'Solve questions 1 to 6 with neat geometric diagrams and upload a clear scan or text proof.', submissionsCount: 2 },
        { id: 'THW-102', classGroup: 'Grade 8 · Section A', subject: 'Information & Communication Technology', title: 'Practical Lab: Build an HTML Student Routine Table', dueDate: '2026-11-27', maxMarks: 25, status: 'Active', instructions: 'Use table, thead, tbody, tr, th, td tags with clean border styling.', submissionsCount: 2 },
        { id: 'THW-103', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics', title: 'Planar Vector Proofs & Section Formula Problems', dueDate: '2026-11-25', maxMarks: 20, status: 'Active', instructions: 'Complete Exercise 12.1 problems 4 through 10.', submissionsCount: 1 }
      ],
      submissions: [
        { id: 'SUBM-1', assignmentId: 'SHW-101', assignmentTitle: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', studentId: 'STD-1001', studentName: 'Ayesha Rahman', submittedAt: '2026-11-24', file: 'Ayesha_Circle_Theorems_Ex8_2.pdf', answerText: 'Completed all 6 riders using cyclic quadrilateral and chord bisector theorems.', maxMarks: 20, marksObtained: null, status: 'Submitted', feedback: '' },
        { id: 'SUBM-2', assignmentId: 'SHW-101', assignmentTitle: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', studentId: 'STD-1005', studentName: 'Sumaiya Akter', submittedAt: '2026-11-24', file: 'Sumaiya_Geometry_Riders.pdf', answerText: 'Solved questions 1 to 5 with compass diagrams.', maxMarks: 20, marksObtained: 18, status: 'Evaluated', feedback: 'Very neat geometric constructions! Review rider #6.' },
        { id: 'SUBM-3', assignmentId: 'THW-102', assignmentTitle: 'Practical Lab: Build an HTML Student Routine Table', classGroup: 'Grade 8 · Section A', subject: 'Information & Communication Technology', studentId: 'STD-1001', studentName: 'Ayesha Rahman', submittedAt: '2026-11-23', file: 'Ayesha_Routine_Table.html', answerText: 'Created semantic HTML5 table for Grade 8 class routine.', maxMarks: 25, marksObtained: 24, status: 'Evaluated', feedback: 'Clean HTML structure and proper colspan usage!' },
        { id: 'SUBM-4', assignmentId: 'THW-103', assignmentTitle: 'Planar Vector Proofs & Section Formula Problems', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics', studentId: 'STD-1002', studentName: 'Tanvir Hasan', submittedAt: '2026-11-23', file: 'Tanvir_Vectors_Ex12.pdf', answerText: 'Solved vector midpoint and centroid proofs.', maxMarks: 20, marksObtained: null, status: 'Submitted', feedback: '' }
      ],
      exams: [
        {
          id: 'TEX-101',
          name: 'Annual Final Examination 2026',
          classGroup: 'Grade 8 · Section A',
          subject: 'General Mathematics (MAT-801)',
          date: '2026-12-05',
          maxWritten: 70,
          maxMcq: 30,
          maxTotal: 100,
          status: 'Published',
          marks: {
            'STD-1001': { written: 67, mcq: 29 },
            'STD-1004': { written: 58, mcq: 26 },
            'STD-1005': { written: 63, mcq: 28 }
          }
        },
        {
          id: 'TEX-102',
          name: 'Class Test 3 — HTML & Cyber Safety',
          classGroup: 'Grade 8 · Section A',
          subject: 'Information & Communication Technology (ICT-804)',
          date: '2026-11-26',
          maxWritten: 30,
          maxMcq: 20,
          maxTotal: 50,
          status: 'Draft',
          marks: {
            'STD-1001': { written: 28, mcq: 19 },
            'STD-1004': { written: 24, mcq: 17 },
            'STD-1005': { written: 27, mcq: 18 }
          }
        },
        {
          id: 'TEX-103',
          name: 'Pre-Final Assessment — Vector Geometry',
          classGroup: 'Grade 9 · Section B',
          subject: 'Higher Mathematics (MAT-901)',
          date: '2026-12-02',
          maxWritten: 70,
          maxMcq: 30,
          maxTotal: 100,
          status: 'Draft',
          marks: {
            'STD-1002': { written: 60, mcq: 25 },
            'STD-1006': { written: 54, mcq: 22 }
          }
        }
      ],
      materials: [
        { id: 'TMAT-101', title: 'Grade 8 Geometry Theorem Formula Sheet (PDF)', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', type: 'PDF Note', date: '2026-11-20', size: '1.8 MB', summary: 'Complete visual summary of circle theorems, congruency rules, and algebraic identities.' },
        { id: 'TMAT-102', title: 'Recorded Class: Introduction to HTML & Web Tables', classGroup: 'Grade 8 · Section A', subject: 'Information & Communication Technology', type: 'Video Lecture', date: '2026-11-15', size: '38 mins', summary: 'Step-by-step walkthrough of creating structured HTML pages.' },
        { id: 'TMAT-103', title: 'Higher Math Chapter 12 Vector Proof Worked Examples', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics', type: 'PDF Note', date: '2026-11-18', size: '2.4 MB', summary: 'Solved board creative questions on planar vectors.' }
      ],
      guardianMessages: [
        {
          id: 'GMSG-101',
          studentId: 'STD-1001',
          studentName: 'Ayesha Rahman (Grade 8 · Sec A)',
          guardianName: 'Khaled Rahman (Father)',
          phone: '01700-000001',
          subject: 'Appreciation & Olympiad Preparation Update',
          updatedAt: '2026-11-23 05:10 PM',
          thread: [
            { sender: 'teacher', author: 'Teacher', text: 'Assalamu Alaikum! Ayesha scored 96% in the latest Mathematics assessment and has been nominated for the Regional Math Olympiad camp.', time: '2026-11-23 04:30 PM' },
            { sender: 'guardian', author: 'Khaled Rahman', text: 'Wa Alaikum Assalam! Alhamdulillah, thank you so much for your guidance and encouragement.', time: '2026-11-23 05:10 PM' }
          ]
        },
        {
          id: 'GMSG-102',
          studentId: 'STD-1002',
          studentName: 'Tanvir Hasan (Grade 9 · Sec B)',
          guardianName: 'Samira Hasan (Mother)',
          phone: '01700-000002',
          subject: 'Higher Mathematics Practice Schedule',
          updatedAt: '2026-11-21 06:00 PM',
          thread: [
            { sender: 'teacher', author: 'Teacher', text: 'Greetings! Please ensure Tanvir completes the Chapter 12 Vector worksheet before Wednesday’s class.', time: '2026-11-21 06:00 PM' }
          ]
        }
      ],
      calendar: [
        { date: '2026-11-26', title: 'Grade 8 ICT Class Test 3', type: 'Assessment' },
        { date: '2026-11-28', title: 'Circle Theorem Homework Grading Deadline', type: 'Academic' },
        { date: '2026-12-03', title: 'Department of Mathematics Moderation Meeting', type: 'Faculty Meeting' },
        { date: '2026-12-05', title: 'Annual Final Examination Commences', type: 'Examination' }
      ]
    },

    'INST-102': {
      institutionId: 'INST-102',
      institutionName: 'Dhaka Imperial College',
      institutionType: 'College',
      employeeId: 'FAC-DIC-114',
      designation: 'Adjunct Lecturer in Higher Mathematics',
      department: 'HSC Science Division',
      session: '2026–2027',
      assignedClasses: [
        { id: 'TCLS-201', name: 'HSC 1st Year · Science Sec A', subjectCode: 'HMAT-101', subjectName: 'HSC Higher Mathematics 1st Paper', studentsCount: 65, schedule: 'Mon, Wed · 02:30 PM', room: 'Room 204', mode: 'Offline', avgAttendance: '94%' },
        { id: 'TCLS-202', name: 'HSC 2nd Year · Science Sec B', subjectCode: 'HMAT-202', subjectName: 'HSC Higher Mathematics 2nd Paper (Calculus & Conics)', studentsCount: 60, schedule: 'Fri, Sat · 04:00 PM', room: 'Online Live Studio', mode: 'Online', avgAttendance: '97%' }
      ],
      assignedSubjects: [
        { code: 'HMAT-101', name: 'HSC Higher Mathematics 1st Paper', classGroup: 'HSC 1st Year · Science Sec A', weeklyClasses: 2, syllabusProgress: 82, topicsCovered: 'Matrices, Determinants, Straight Lines, Circle & Permutations', nextTopic: 'Differential Calculus Limits & Continuity' },
        { code: 'HMAT-202', name: 'HSC Higher Mathematics 2nd Paper', classGroup: 'HSC 2nd Year · Science Sec B', weeklyClasses: 2, syllabusProgress: 90, topicsCovered: 'Complex Numbers, Conic Sections, Inverse Trigonometry, Statics', nextTopic: 'BUET & Board CQ Model Paper Review' }
      ],
      students: [
        { id: 'STD-DIC-301', name: 'Samiul Haque', classGroup: 'HSC 1st Year · Science Sec A', roll: '101', attendanceRate: '97%', currentGrade: 'A+ (94%)', guardianName: 'Anisul Haque', guardianPhone: '01712-909011', status: 'Active', teacherNote: 'Exceptional calculus and matrix problem speed.' },
        { id: 'STD-DIC-302', name: 'Farzana Yasmin', classGroup: 'HSC 1st Year · Science Sec A', roll: '104', attendanceRate: '95%', currentGrade: 'A+ (90%)', guardianName: 'Lutfur Rahman', guardianPhone: '01715-223311', status: 'Active', teacherNote: 'Very consistent in weekly CQ model tests.' },
        { id: 'STD-DIC-303', name: 'Mahir Labib', classGroup: 'HSC 2nd Year · Science Sec B', roll: '209', attendanceRate: '98%', currentGrade: 'A+ (95%)', guardianName: 'Shafiqul Alam', guardianPhone: '01817-445599', status: 'Active', teacherNote: 'Engineering admission aspirant with strong conics mastery.' }
      ],
      schedule: [
        { day: 'Monday', time: '02:30 PM – 04:00 PM', classGroup: 'HSC 1st Year · Science Sec A', subject: 'Higher Mathematics 1st Paper (HMAT-101)', room: 'Room 204', mode: 'Offline' },
        { day: 'Wednesday', time: '02:30 PM – 04:00 PM', classGroup: 'HSC 1st Year · Science Sec A', subject: 'Higher Mathematics 1st Paper (HMAT-101)', room: 'Room 204', mode: 'Offline' },
        { day: 'Friday', time: '04:00 PM – 06:00 PM', classGroup: 'HSC 2nd Year · Science Sec B', subject: 'Higher Mathematics 2nd Paper Crash (HMAT-202)', room: 'Online Live Studio', mode: 'Online' },
        { day: 'Saturday', time: '04:00 PM – 06:00 PM', classGroup: 'HSC 2nd Year · Science Sec B', subject: 'HSC Board CQ Solving Workshop', room: 'Online Live Studio', mode: 'Online' }
      ],
      attendanceRecords: {},
      assignments: [
        { id: 'THW-201', classGroup: 'HSC 1st Year · Science Sec A', subject: 'HSC Higher Mathematics 1st Paper', title: 'Differential Calculus: Limits & First Principles (Sheet #7)', dueDate: '2026-11-29', maxMarks: 30, status: 'Active', instructions: 'Solve all 10 Dhaka Board creative questions on limits and derivatives.', submissionsCount: 1 }
      ],
      submissions: [
        { id: 'SUBM-201', assignmentId: 'THW-201', assignmentTitle: 'Differential Calculus: Limits & First Principles (Sheet #7)', classGroup: 'HSC 1st Year · Science Sec A', subject: 'HSC Higher Mathematics 1st Paper', studentId: 'STD-DIC-301', studentName: 'Samiul Haque', submittedAt: '2026-11-24', file: 'Samiul_Calculus_Sheet7.pdf', answerText: 'Solved all 10 board CQs including L’Hopital verification.', maxMarks: 30, marksObtained: null, status: 'Submitted', feedback: '' }
      ],
      exams: [
        {
          id: 'TEX-201',
          name: 'HSC Pre-Test Model Examination 2026',
          classGroup: 'HSC 1st Year · Science Sec A',
          subject: 'HSC Higher Mathematics 1st Paper',
          date: '2026-12-07',
          maxWritten: 75,
          maxMcq: 25,
          maxTotal: 100,
          status: 'Published',
          marks: {
            'STD-DIC-301': { written: 71, mcq: 24 },
            'STD-DIC-302': { written: 68, mcq: 22 }
          }
        }
      ],
      materials: [
        { id: 'TMAT-201', title: 'HSC Calculus & Conic Sections Master Formula Handbook', classGroup: 'HSC 2nd Year · Science Sec B', subject: 'HSC Higher Mathematics 2nd Paper', type: 'PDF Note', date: '2026-11-19', size: '3.4 MB', summary: 'Quick revision handbook for HSC board exams and engineering admission.' }
      ],
      guardianMessages: [
        {
          id: 'GMSG-201',
          studentId: 'STD-DIC-301',
          studentName: 'Samiul Haque (HSC 1st Year · Sec A)',
          guardianName: 'Anisul Haque',
          phone: '01712-909011',
          subject: 'HSC Pre-Test Mathematics Distinction',
          updatedAt: '2026-11-22 07:30 PM',
          thread: [
            { sender: 'teacher', author: 'Teacher', text: 'Samiul achieved 95/100 in the HSC Higher Math Pre-Test Model Exam.', time: '2026-11-22 07:30 PM' }
          ]
        }
      ],
      calendar: [
        { date: '2026-12-07', title: 'HSC 1st Year Term Final Examination', type: 'Examination' },
        { date: '2026-12-15', title: 'HSC Science Faculty Moderation Committee', type: 'Faculty Meeting' }
      ]
    }
  },

  teachingHistory: [
    { period: '2021 – Present', institution: 'Green Valley Academy', type: 'School', role: 'Senior Mathematics & ICT Teacher', subjects: 'General Mathematics, Higher Mathematics, ICT (Grade 8–10)', achievement: 'Best STEM Mentor Award 2025 & 100% SSC A+ Batch' },
    { period: '2024 – Present', institution: 'Dhaka Imperial College', type: 'College', role: 'Adjunct Lecturer (Part-Time)', subjects: 'HSC Higher Mathematics 1st & 2nd Paper', achievement: 'Mentored 45+ BUET & Medical Qualifiers' },
    { period: '2018 – 2021', institution: 'Rajshahi Collegiate Model School', type: 'School', role: 'Assistant Teacher of Mathematics', subjects: 'Secondary Algebra & Geometry', achievement: 'Regional Math Olympiad Coach' }
  ]
};

let teacherModule = 'Overview';
let teacherScheduleDay = 'All';
let teacherStudentClassFilter = 'All';
let teacherStudentSearch = '';
let teacherAttClass = '';
let teacherAttDate = '';
let teacherSelectedExamId = '';

function ensureStep4Data() {
  ensureStep3Data();
  if (!db.teacherPortal || !db.teacherPortal.byInstitution) {
    db.teacherPortal = clone(INITIAL_TEACHER_PORTAL_DATA);
  }
  // Ensure Dr. Rafiqul Islam (USR-1001) has approved Teacher memberships at both INST-101 (Green Valley Academy) and INST-102 (Dhaka Imperial College) so multi-institution switching in Teacher Dashboard works out of the box
  const u1 = db.personalAccounts.find(a => a.id === 'USR-1001');
  if (u1 && !u1.memberships.some(m => m.institutionId === 'INST-102' && m.role === 'Teacher')) {
    u1.memberships.push({
      id: 'MEM-108',
      institutionId: 'INST-102',
      institutionName: 'Dhaka Imperial College',
      institutionType: 'College',
      role: 'Teacher',
      title: 'Adjunct Lecturer in Higher Mathematics (HSC Science)',
      referenceId: 'FAC-DIC-114',
      status: 'Approved',
      joinedAt: '2026-04-01'
    });
  }
}
ensureStep4Data();

function getTeacherMembershipsForAccount(acc) {
  if (!acc) return [];
  return (acc.memberships || []).filter(m => m.role === 'Teacher' && m.status === 'Approved');
}

function getActiveTeacherContext() {
  ensureStep4Data();
  let acc = getCurrentAccount();
  if (!acc || !getTeacherMembershipsForAccount(acc).length) {
    // Auto-select Dr. Rafiqul Islam (who holds approved Teacher memberships) if current user has none
    acc = db.personalAccounts.find(a => a.id === 'USR-1001') || db.personalAccounts[0];
    db.currentAccountId = acc.id;
    session = acc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
  }
  const teacherMems = getTeacherMembershipsForAccount(acc);
  let activeMem = teacherMems.find(m => m.id === acc.activeMembershipId);
  if (!activeMem && teacherMems.length) {
    activeMem = teacherMems[0];
    acc.activeMembershipId = activeMem.id;
  }
  const instId = activeMem ? activeMem.institutionId : 'INST-101';
  if (!db.teacherPortal.byInstitution[instId]) {
    const instObj = by(db.institutions, instId) || db.institutions[0];
    const template = clone(INITIAL_TEACHER_PORTAL_DATA.byInstitution['INST-101']);
    template.institutionId = instId;
    template.institutionName = instObj.name;
    template.institutionType = instObj.type;
    template.designation = activeMem?.title || 'Faculty Member';
    template.employeeId = activeMem?.referenceId || 'EMP-299';
    db.teacherPortal.byInstitution[instId] = template;
  }
  return {
    account: acc,
    teacherMemberships: teacherMems,
    activeMembership: activeMem,
    portalData: db.teacherPortal.byInstitution[instId]
  };
}

function openTeacherDashboard(modName) {
  ensureStep4Data();
  if (modName) teacherModule = modName;
  let acc = getCurrentAccount();
  if (!acc || !getTeacherMembershipsForAccount(acc).length) {
    const teacherAcc = db.personalAccounts.find(a => a.id === 'USR-1001') || db.personalAccounts[0];
    db.currentAccountId = teacherAcc.id;
    session = teacherAcc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
    acc = teacherAcc;
  }
  const teacherMems = getTeacherMembershipsForAccount(acc);
  if (teacherMems.length && !teacherMems.some(m => m.id === acc.activeMembershipId)) {
    acc.activeMembershipId = teacherMems[0].id;
  }
  changePage('teacher');
}

function switchTeacherInstitution(memIdOrInstId) {
  const ctx = getActiveTeacherContext();
  const acc = ctx.account;
  const targetMem = ctx.teacherMemberships.find(m => m.id === memIdOrInstId || m.institutionId === memIdOrInstId);
  if (targetMem) {
    acc.activeMembershipId = targetMem.id;
    teacherStudentClassFilter = 'All';
    teacherAttClass = '';
    teacherSelectedExamId = '';
    syncActiveInstitutionToDemo(targetMem);
    persist(`Teacher switched active institution to ${targetMem.institutionName}`);
    refresh();
    notify(`Switched Teacher Dashboard to ${targetMem.institutionName}`);
  }
}

function navigateTeacherModule(modName) {
  teacherModule = modName;
  renderTeacherDashboard();
  window.scrollTo(0, 0);
}

// Hook changePage, refresh, switchActiveInstitution, switchActiveMembership, launchActiveRoleWorkspace & renderPortals for Step 4
changePage = function (next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('accountPage')?.classList.toggle('hidden', next !== 'account');
  $('studentPage')?.classList.toggle('hidden', next !== 'student');
  $('teacherPage')?.classList.toggle('hidden', next !== 'teacher');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderTopHeaderAuthAndContextBar();
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'account') renderPersonalAccountDashboard();
  if (next === 'student') renderStudentDashboard();
  if (next === 'teacher') renderTeacherDashboard();
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
};

refresh = function () {
  renderTopHeaderAuthAndContextBar();
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'account') renderPersonalAccountDashboard();
  if (page === 'student') renderStudentDashboard();
  if (page === 'teacher') renderTeacherDashboard();
  if (page === 'demo') renderDemo();
};

const _step3LaunchWorkspace = launchActiveRoleWorkspace;
launchActiveRoleWorkspace = function () {
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }
  const mem = getActiveMembership(acc);
  if (mem && mem.role === 'Teacher') {
    openTeacherDashboard('Overview');
    notify(`Opened Teacher Dashboard for ${mem.institutionName}`);
    return;
  }
  _step3LaunchWorkspace();
};

const _step3SwitchActiveInst = switchActiveInstitution;
switchActiveInstitution = function (instId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const approved = (acc.memberships || []).filter(m => m.institutionId === instId && m.status === 'Approved');
  if (page === 'teacher') {
    const tMem = approved.find(m => m.role === 'Teacher');
    if (tMem) {
      switchTeacherInstitution(tMem.id);
      return;
    }
  }
  _step3SwitchActiveInst(instId);
};

const _step3SwitchActiveMem = switchActiveMembership;
switchActiveMembership = function (memId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const mem = (acc.memberships || []).find(m => m.id === memId && m.status === 'Approved');
  if (!mem) {
    notify('Only Approved memberships can be activated');
    return;
  }
  acc.activeMembershipId = mem.id;
  syncActiveInstitutionToDemo(mem);
  persist(`Switched role to ${mem.role} at ${mem.institutionName}`);
  if ((page === 'student' && mem.role !== 'Student') || (page === 'teacher' && mem.role !== 'Teacher')) {
    launchActiveRoleWorkspace();
    return;
  }
  refresh();
  notify(`Switched active role to ${mem.role} at ${mem.institutionName}`);
};

renderPortals = function () {
  const el = $('portalCards');
  if (!el) return;
  const roles = [
    ['🌐', 'Public Visitor', 'Browse verified institutions, courses, scholarships and public profiles.', "showPage('directory')", 'Browse Directory →'],
    ['🎓', 'Student', 'Track classes, courses, routine, attendance, homework, exams, results & fees.', "openStudentDashboard('Overview')", 'Open Student Dashboard →'],
    ['👩‍🏫', 'Teacher', 'Manage assigned classes, attendance, homework, submissions, exams & marks.', "openTeacherDashboard('Overview')", 'Open Teacher Dashboard →'],
    ['👪', 'Parent / Guardian', 'Monitor children’s attendance, routine, results and fee payments.', "openAuth('login')", 'Parent Access →'],
    ['💼', 'Staff', 'Role-based workspaces for accounts, library, admission & office tasks.', "openAuth('login')", 'Staff Access →'],
    ['🏛️', 'Institution Owner', 'Register and govern one or multiple campuses on Education.bd.', "openCreateInstitutionFlow()", 'Create Institution →'],
    ['👔', 'Institution Administrator', 'Full ERP dashboard for admissions, academics, HR and finance.', "showPage('demo')", 'Open Admin Demo →'],
    ['🛡️', 'Education.bd Super Admin', 'Platform-wide verification, moderation, subscriptions and analytics.', "notify('Super Admin workspace is scheduled in upcoming steps')", 'Platform Governance →']
  ];
  el.innerHTML = roles.map(p => `<div class="feature" onclick="${p[3]}"><div class="ficon">${p[0]}</div><b>${p[1]}</b><p>${p[2]}</p><a>${p[4]}</a></div>`).join('');
};

const _step3ResetDemo = resetDemo;
resetDemo = function () {
  if (!confirm('Reset all local demo records?')) return;
  db = clone(SEED);
  if (typeof ensureStep2Data === 'function') ensureStep2Data();
  if (typeof ensureStep3Data === 'function') ensureStep3Data();
  if (typeof ensureStep4Data === 'function') ensureStep4Data();
  persist('Demo reset');
  refresh();
  notify('Sample data restored');
};

function calcGradeFromPercent(pct) {
  if (pct >= 80) return { letter: 'A+', gp: '5.00' };
  if (pct >= 70) return { letter: 'A', gp: '4.00' };
  if (pct >= 60) return { letter: 'A-', gp: '3.50' };
  if (pct >= 50) return { letter: 'B', gp: '3.00' };
  if (pct >= 40) return { letter: 'C', gp: '2.00' };
  if (pct >= 33) return { letter: 'D', gp: '1.00' };
  return { letter: 'F', gp: '0.00' };
}

// ==================== RENDER TEACHER DASHBOARD & ALL 19 MODULES ====================

function renderTeacherDashboard() {
  const root = $('teacherDashboardContainer');
  if (!root) return;
  const ctx = getActiveTeacherContext();
  const acc = ctx.account;
  const mems = ctx.teacherMemberships;
  const activeMem = ctx.activeMembership;
  const p = ctx.portalData;

  const assignedClassNames = [...new Set((p.assignedClasses || []).map(c => c.name))];
  const pendingReviewCount = (p.submissions || []).filter(s => s.status === 'Submitted').length;
  const unreadNotifs = (acc.notifications || []).filter(n => !n.read).length;

  const groups = ['TEACHING WORKSPACE', 'CLASSROOM OPERATIONS', 'EXAMS & EVALUATION', 'ENGAGEMENT & RECORDS', 'ACCOUNT'];
  const sidebarHTML = groups.map(grp => {
    const items = TEACHER_MODULES.filter(m => m[2] === grp);
    return `<small>${grp}</small>` + items.map(([ico, label]) => {
      let badge = '';
      if (label === 'My Institutions') badge = mems.length;
      if (label === 'Submission Review' && pendingReviewCount) badge = pendingReviewCount;
      if (label === 'Notifications' && unreadNotifs) badge = unreadNotifs;
      return `
        <button class="studentNavBtn ${teacherModule === label ? 'active' : ''}" onclick="navigateTeacherModule('${label}')">
          <span style="display:flex;align-items:center"><span class="sico">${ico}</span>${esc(label)}</span>
          ${badge !== '' ? `<span class="pill ${label === 'Submission Review' ? 'Pending' : ''}">${esc(badge)}</span>` : ''}
        </button>
      `;
    }).join('');
  }).join('');

  let modContent = '';

  if (teacherModule === 'Overview') {
    modContent = `
      <div class="scopeNoticeBar">
        <span>🔒 <b>Role-Scoped Academic Access:</b> Showing only classes, subjects, students, assessments and materials assigned to <b>${esc(acc.name)} (${esc(p.employeeId)})</b> at <b>${esc(p.institutionName)}</b>.</span>
        <span class="verifiedBadge">${(p.assignedClasses || []).length} Assigned Class Groups</span>
      </div>

      <div class="stats-grid">
        ${stat('Assigned Classes', (p.assignedClasses || []).length, assignedClassNames.join(' · '))}
        ${stat('Assigned Subjects', (p.assignedSubjects || []).length, p.department)}
        ${stat('Assigned Students', (p.students || []).length, 'In your class sections')}
        ${stat('Submissions to Grade', pendingReviewCount, `${(p.submissions || []).length} total submissions`)}
      </div>

      <div class="two-col" style="margin-top:14px">
        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>🗓️ Teaching Schedule &amp; Live Sessions</h3>
            <button class="linkbtn" onclick="navigateTeacherModule('Class Schedule')">Full schedule →</button>
          </div>
          ${table(
      ['Day & Time', 'Class / Section', 'Subject', 'Mode', 'Action'],
      (p.schedule || []).slice(0, 4).map(s => `<tr>
              <td><b>${esc(s.day)}</b><div class="muted">${esc(s.time)}</div></td>
              <td><b>${esc(s.classGroup)}</b><div class="muted">${esc(s.room)}</div></td>
              <td>${esc(s.subject)}</td>
              <td><span class="modeBadge ${esc(s.mode)}">${esc(s.mode)}</span></td>
              <td>
                <div class="btnrow">
                  <button class="table-button" onclick="teacherAttClass='${esc(s.classGroup)}';navigateTeacherModule('Attendance Management')">Attendance</button>
                  ${s.mode !== 'Offline' ? `<button class="table-button" onclick="openLiveClassSimModal('${esc(s.subject)}','${esc(acc.name)}','${esc(s.mode)}')">Host Live</button>` : ''}
                </div>
              </td>
            </tr>`)
    )}
        </div>

        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>📥 Homework Submissions Queue</h3>
            <button class="linkbtn" onclick="navigateTeacherModule('Submission Review')">Review all →</button>
          </div>
          ${table(
      ['Student', 'Assignment', 'Status', 'Action'],
      (p.submissions || []).slice(0, 4).map(sub => `<tr>
              <td><b>${esc(sub.studentName)}</b><div class="muted">${esc(sub.classGroup)}</div></td>
              <td>${esc(sub.assignmentTitle)}</td>
              <td>${status(sub.status)}</td>
              <td><button class="table-button" onclick="openTeacherGradeSubmissionModal('${sub.id}')">${sub.status === 'Submitted' ? 'Grade Now' : 'Edit Grade'}</button></td>
            </tr>`)
    )}
        </div>
      </div>

      <div class="panel" style="margin-top:14px">
        <div class="panel-head">
          <h3>⚡ Quick Faculty Actions</h3>
        </div>
        <div class="btnrow">
          <button class="button sm" onclick="navigateTeacherModule('Attendance Management')">✅ Record Class Attendance</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Homework Creation')">➕ Create New Homework</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Submission Review')">📥 Grade Student Submissions</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Marks Entry')">✍️ Enter Exam Marks</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Learning Materials')">📂 Upload Study Material</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Guardian Communication')">👪 Message Guardian</button>
        </div>
      </div>
    `;
  } else if (teacherModule === 'My Institutions') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Teaching Institutions (${mems.length})</h3>
            <p class="muted" style="margin:4px 0 0">Switch between the campuses where you hold an approved Teacher / Faculty role under your personal account.</p>
          </div>
          <button class="button sm" onclick="accountTab='Join';openPersonalAccountDashboard()">+ Join Another Institution as Faculty</button>
        </div>
        <div class="membershipGrid">
          ${mems.map(m => {
      const isCurrent = activeMem && activeMem.id === m.id;
      const instData = db.teacherPortal.byInstitution[m.institutionId];
      return `
              <div class="membershipCard ${isCurrent ? 'activeContext' : ''}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                    <span class="eyebrow">${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionType.toUpperCase())}</span>
                    ${isCurrent ? '<span class="verifiedBadge">● Active Teaching Campus</span>' : '<span class="pill">Approved</span>'}
                  </div>
                  <h3 style="font-size:16px;margin:0 0 5px">${esc(m.institutionName)}</h3>
                  <div class="muted" style="font-size:12px;margin-bottom:8px">${esc(m.title)} · Faculty ID: <b>${esc(m.referenceId)}</b></div>
                  ${instData ? `
                    <div class="instTags">
                      <span class="instTag">🏫 ${(instData.assignedClasses || []).length} Assigned Classes</span>
                      <span class="instTag">📚 ${(instData.assignedSubjects || []).length} Subjects</span>
                      <span class="instTag">🎓 ${(instData.students || []).length} Students</span>
                    </div>
                  ` : ''}
                </div>
                <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                  ${!isCurrent
          ? `<button class="button sm" onclick="switchTeacherInstitution('${m.id}')">Switch to ${esc(m.institutionName)} →</button>`
          : `<button class="button sm" onclick="navigateTeacherModule('Overview')">Active Campus ✓</button>`}
                  <button class="table-button" onclick="openPublicProfile('${m.institutionId}')">Campus Profile</button>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  } else if (teacherModule === 'My Classes') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Assigned Classes &amp; Sections — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Only classes and sections assigned to ${esc(acc.name)} (${esc(p.employeeId)}) are accessible here.</p>
          </div>
        </div>
        ${table(
      ['Class / Section', 'Assigned Subject', 'Students', 'Schedule & Room', 'Mode', 'Avg Attendance', 'Actions'],
      (p.assignedClasses || []).map(c => `<tr>
            <td><b>${esc(c.name)}</b></td>
            <td><b>${esc(c.subjectName)}</b><div class="muted">${esc(c.subjectCode)}</div></td>
            <td>${esc(c.studentsCount)} students</td>
            <td>${esc(c.schedule)}<div class="muted">${esc(c.room)}</div></td>
            <td><span class="modeBadge ${esc(c.mode)}">${esc(c.mode)}</span></td>
            <td><span class="pill">${esc(c.avgAttendance)}</span></td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="teacherAttClass='${esc(c.name)}';navigateTeacherModule('Attendance Management')">Attendance</button>
                <button class="table-button" onclick="teacherStudentClassFilter='${esc(c.name)}';navigateTeacherModule('My Students')">Students</button>
                <button class="table-button" onclick="navigateTeacherModule('Homework Creation')">+ Homework</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'My Subjects') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Assigned Subjects &amp; Syllabus Tracker — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Track curriculum completion and upcoming lesson topics for your assigned subjects.</p>
          </div>
        </div>
        <div class="membershipGrid">
          ${(p.assignedSubjects || []).map(sub => `
            <div class="membershipCard">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                  <span class="verifiedBadge">${esc(sub.code)}</span>
                  <span class="muted" style="font-size:11px">${esc(sub.weeklyClasses)} sessions / week</span>
                </div>
                <h3 style="font-size:16px;margin:0 0 4px">${esc(sub.name)}</h3>
                <div class="muted" style="font-size:12px;margin-bottom:10px">Assigned Group: <b>${esc(sub.classGroup)}</b></div>
                <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700">
                  <span>Syllabus Completion</span>
                  <span>${esc(sub.syllabusProgress)}%</span>
                </div>
                <div class="progressTrack"><div class="progressFill" style="width:${Number(sub.syllabusProgress)}%"></div></div>
                <div style="font-size:11px;line-height:1.6;margin-top:8px;color:#395449">
                  <div><b>Completed Topics:</b> ${esc(sub.topicsCovered)}</div>
                  <div><b>Next Lesson Topic:</b> <span style="color:var(--green)">${esc(sub.nextTopic)}</span></div>
                </div>
              </div>
              <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                <button class="button sm" onclick="openUpdateSyllabusModal('${esc(sub.code)}')">Update Progress</button>
                <button class="table-button" onclick="navigateTeacherModule('Learning Materials')">Materials</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (teacherModule === 'My Students') {
    const classOpts = ['All', ...assignedClassNames];
    const filteredStudents = (p.students || []).filter(s => {
      const mCls = teacherStudentClassFilter === 'All' || s.classGroup === teacherStudentClassFilter;
      const mQ = !teacherStudentSearch || [s.name, s.id, s.roll, s.guardianName].join(' ').toLowerCase().includes(teacherStudentSearch.toLowerCase());
      return mCls && mQ;
    });

    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Students in My Assigned Classes (${filteredStudents.length})</h3>
            <p class="muted" style="margin:4px 0 0">Scoped strictly to students enrolled in your assigned sections at ${esc(p.institutionName)}.</p>
          </div>
        </div>
        <div class="inputrow">
          <input placeholder="Search student by name, ID, roll or guardian..." value="${esc(teacherStudentSearch)}" oninput="teacherStudentSearch=this.value;renderTeacherDashboard()">
          <select onchange="teacherStudentClassFilter=this.value;renderTeacherDashboard()">
            ${classOpts.map(c => `<option value="${esc(c)}" ${teacherStudentClassFilter === c ? 'selected' : ''}>${c === 'All' ? 'All My Assigned Classes' : esc(c)}</option>`).join('')}
          </select>
        </div>
        ${table(
      ['Student Name & ID', 'Class / Section', 'Roll', 'Attendance', 'Current Performance', 'Guardian Contact', 'Action'],
      filteredStudents.map(s => `<tr>
            <td><b>${esc(s.name)}</b><div class="muted">${esc(s.id)}</div></td>
            <td>${esc(s.classGroup)}</td>
            <td><b>${esc(s.roll)}</b></td>
            <td><span class="pill">${esc(s.attendanceRate)}</span></td>
            <td><b>${esc(s.currentGrade)}</b><div class="muted">${esc(s.teacherNote)}</div></td>
            <td>${esc(s.guardianName)}<div class="muted">${esc(s.guardianPhone)}</div></td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="openTeacherStudentDetailModal('${s.id}')">Academic Card</button>
                <button class="table-button" onclick="openMessageGuardianForStudentModal('${s.id}')">Message Parent</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Class Schedule') {
    const days = ['All', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const list = (p.schedule || []).filter(s => teacherScheduleDay === 'All' || s.day === teacherScheduleDay);
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Weekly Teaching Schedule — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Filter by day, launch online/hybrid sessions, or jump directly to class attendance.</p>
          </div>
        </div>
        <div class="routineDayTabs">
          ${days.map(d => `<button class="chip ${teacherScheduleDay === d ? 'active' : ''}" onclick="teacherScheduleDay='${d}';renderTeacherDashboard()">${d}</button>`).join('')}
        </div>
        ${table(
      ['Day', 'Time Slot', 'Assigned Class / Section', 'Subject', 'Room / Venue', 'Mode', 'Actions'],
      list.map(s => `<tr>
            <td><b>${esc(s.day)}</b></td>
            <td>${esc(s.time)}</td>
            <td><b>${esc(s.classGroup)}</b></td>
            <td><b>${esc(s.subject)}</b></td>
            <td>${esc(s.room)}</td>
            <td><span class="modeBadge ${esc(s.mode)}">${esc(s.mode)}</span></td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="teacherAttClass='${esc(s.classGroup)}';navigateTeacherModule('Attendance Management')">Take Attendance</button>
                ${s.mode !== 'Offline' ? `<button class="button sm" onclick="openLiveClassSimModal('${esc(s.subject)}','${esc(acc.name)}','${esc(s.mode)}')">Host Live ↗</button>` : ''}
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Attendance Management') {
    if (!teacherAttClass || !assignedClassNames.includes(teacherAttClass)) {
      teacherAttClass = assignedClassNames[0] || 'Grade 8 · Section A';
    }
    if (!teacherAttDate) teacherAttDate = today();

    const classStudents = (p.students || []).filter(s => s.classGroup === teacherAttClass);
    const recKey = `${teacherAttDate}__${teacherAttClass}`;
    const savedRec = p.attendanceRecords?.[recKey]?.entries || {};

    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Class Attendance Management — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Record daily student attendance for your assigned classes. Saved attendance automatically syncs with the Student Dashboard.</p>
          </div>
          <div class="btnrow">
            <button type="button" class="attQuickBtn" onclick="markAllTeacherAttendance('Present')">✓ Mark All Present</button>
          </div>
        </div>

        <div class="inputrow">
          <label class="muted">Assigned Class
            <select onchange="teacherAttClass=this.value;renderTeacherDashboard()">
              ${assignedClassNames.map(c => `<option value="${esc(c)}" ${teacherAttClass === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </label>
          <label class="muted">Attendance Date
            <input type="date" value="${esc(teacherAttDate)}" onchange="teacherAttDate=this.value;renderTeacherDashboard()">
          </label>
        </div>

        ${table(
      ['Roll', 'Student Name & ID', 'Class / Section', 'Attendance Status', 'Teacher Remark'],
      classStudents.map(s => {
        const st = savedRec[s.id]?.status || 'Present';
        const rm = savedRec[s.id]?.remark || 'On time';
        return `<tr>
              <td><b>${esc(s.roll)}</b></td>
              <td><b>${esc(s.name)}</b><div class="muted">${esc(s.id)}</div></td>
              <td>${esc(s.classGroup)}</td>
              <td>
                <select data-tatt-student="${esc(s.id)}" style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;font-weight:700">
                  <option value="Present" ${st === 'Present' ? 'selected' : ''}>Present</option>
                  <option value="Absent" ${st === 'Absent' ? 'selected' : ''}>Absent</option>
                  <option value="Late" ${st === 'Late' ? 'selected' : ''}>Late</option>
                </select>
              </td>
              <td>
                <input data-tatt-remark="${esc(s.id)}" value="${esc(rm)}" placeholder="Optional note..." style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;width:100%">
              </td>
            </tr>`;
      })
    )}

        <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <span class="muted">Showing ${classStudents.length} students in <b>${esc(teacherAttClass)}</b> for <b>${esc(teacherAttDate)}</b></span>
          <button class="button" onclick="saveTeacherClassAttendance()">Save Class Attendance ✓</button>
        </div>
      </div>
    `;
  } else if (teacherModule === 'Homework Creation') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Create New Homework / Assignment — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Publish homework for your assigned classes. New homework immediately appears in the Student Dashboard.</p>
          </div>
          <button class="button ghost sm" onclick="navigateTeacherModule('Assignment Management')">View All Assignments (${(p.assignments || []).length}) →</button>
        </div>

        <form onsubmit="submitTeacherHomeworkCreate(event)">
          <div class="formgrid">
            <div class="field">
              <label>Target Assigned Class / Section *</label>
              <select name="classGroup" required>
                ${assignedClassNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Assigned Subject *</label>
              <select name="subject" required>
                ${(p.assignedSubjects || []).map(sub => `<option value="${esc(sub.name)}">${esc(sub.name)} (${esc(sub.code)})</option>`).join('')}
              </select>
            </div>
            <div class="field wide">
              <label>Homework / Assignment Title *</label>
              <input name="title" required placeholder="e.g. Chapter 9: Trigonometric Ratios Problem Set">
            </div>
            <div class="field">
              <label>Submission Due Date *</label>
              <input name="dueDate" type="date" value="2026-12-01" required>
            </div>
            <div class="field">
              <label>Maximum Marks *</label>
              <input name="maxMarks" type="number" min="5" max="100" value="20" required>
            </div>
            <div class="field wide">
              <label>Detailed Instructions &amp; Evaluation Rubric *</label>
              <textarea name="instructions" rows="3" required placeholder="Provide clear instructions, chapter references, and file format requirements..."></textarea>
            </div>
          </div>
          <div class="btnrow" style="margin-top:12px">
            <button class="button" type="submit">Publish Homework to Students →</button>
          </div>
        </form>
      </div>
    `;
  } else if (teacherModule === 'Assignment Management') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Assignment Management (${(p.assignments || []).length}) — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Manage active homework assignments, edit due dates, or open student submissions.</p>
          </div>
          <button class="button sm" onclick="navigateTeacherModule('Homework Creation')">+ Create Homework</button>
        </div>
        ${table(
      ['ID', 'Class / Section', 'Subject', 'Assignment Title', 'Due Date', 'Max Marks', 'Submissions', 'Status', 'Actions'],
      (p.assignments || []).map(a => `<tr>
            <td><b>${esc(a.id)}</b></td>
            <td>${esc(a.classGroup)}</td>
            <td>${esc(a.subject)}</td>
            <td><b>${esc(a.title)}</b><div class="muted">${esc(a.instructions)}</div></td>
            <td>${esc(a.dueDate)}</td>
            <td>${esc(a.maxMarks)}</td>
            <td><span class="pill">${esc(a.submissionsCount || 0)} received</span></td>
            <td>${status(a.status)}</td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="navigateTeacherModule('Submission Review')">Submissions</button>
                <button class="table-button" onclick="toggleTeacherAssignmentStatus('${a.id}')">${a.status === 'Active' ? 'Close' : 'Reopen'}</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Submission Review') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Student Homework Submission Review (${(p.submissions || []).length})</h3>
            <p class="muted" style="margin:4px 0 0">Inspect student answers and attachments, award marks, and send evaluation feedback to the Student Dashboard.</p>
          </div>
        </div>
        ${table(
      ['Student', 'Class', 'Assignment & Answer Summary', 'Attachment', 'Submitted', 'Status', 'Score', 'Action'],
      (p.submissions || []).map(sub => `<tr>
            <td><b>${esc(sub.studentName)}</b><div class="muted">${esc(sub.studentId)}</div></td>
            <td>${esc(sub.classGroup)}</td>
            <td>
              <b>${esc(sub.assignmentTitle)}</b>
              <div class="muted">📝 "${esc(sub.answerText)}"</div>
              ${sub.feedback ? `<div style="font-size:11px;color:var(--green);margin-top:3px">✓ <b>Feedback:</b> ${esc(sub.feedback)}</div>` : ''}
            </td>
            <td><span class="verifiedBadge">📎 ${esc(sub.file)}</span></td>
            <td>${esc(sub.submittedAt)}</td>
            <td>${status(sub.status)}</td>
            <td><b>${sub.marksObtained !== null ? `${sub.marksObtained} / ${sub.maxMarks}` : `— / ${sub.maxMarks}`}</b></td>
            <td>
              <button class="${sub.status === 'Submitted' ? 'button sm' : 'table-button'}" onclick="openTeacherGradeSubmissionModal('${sub.id}')">
                ${sub.status === 'Submitted' ? '✍️ Grade & Feedback' : 'Edit Grade'}
              </button>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Examination Management') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Examination Management — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Schedule class tests, quizzes, and term assessments for your assigned classes and subjects.</p>
          </div>
          <button class="button sm" onclick="openCreateTeacherExamModal()">+ Schedule Exam / Class Test</button>
        </div>
        ${table(
      ['Exam ID', 'Examination Title', 'Assigned Class', 'Subject', 'Exam Date', 'Marks Distribution', 'Status', 'Actions'],
      (p.exams || []).map(ex => `<tr>
            <td><b>${esc(ex.id)}</b></td>
            <td><b>${esc(ex.name)}</b></td>
            <td>${esc(ex.classGroup)}</td>
            <td>${esc(ex.subject)}</td>
            <td>${esc(ex.date)}</td>
            <td>Written: ${esc(ex.maxWritten)} + MCQ: ${esc(ex.maxMcq)} = <b>${esc(ex.maxTotal)}</b></td>
            <td>${status(ex.status)}</td>
            <td>
              <div class="btnrow">
                <button class="button sm" onclick="teacherSelectedExamId='${ex.id}';navigateTeacherModule('Marks Entry')">✍️ Enter Marks</button>
                <button class="table-button" onclick="teacherSelectedExamId='${ex.id}';navigateTeacherModule('Result Management')">Results</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Marks Entry') {
    const exams = p.exams || [];
    const currentExam = exams.find(x => x.id === teacherSelectedExamId) || exams[0];
    if (currentExam) teacherSelectedExamId = currentExam.id;
    const examStudents = currentExam ? (p.students || []).filter(s => s.classGroup === currentExam.classGroup) : [];

    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Subject-wise Examination Marks Entry — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Enter Written and MCQ/Practical scores for students in your assigned class. Grades &amp; GP calculate automatically.</p>
          </div>
        </div>

        <div class="inputrow">
          <label class="muted" style="flex:1">Select Examination / Assessment
            <select onchange="teacherSelectedExamId=this.value;renderTeacherDashboard()" style="width:100%;margin-top:4px">
              ${exams.map(ex => `<option value="${esc(ex.id)}" ${currentExam && ex.id === currentExam.id ? 'selected' : ''}>${esc(ex.name)} — ${esc(ex.classGroup)} · ${esc(ex.subject)} (Max ${esc(ex.maxTotal)})</option>`).join('')}
            </select>
          </label>
        </div>

        ${currentExam ? `
          <form onsubmit="saveTeacherExamMarks(event,'${currentExam.id}')">
            ${table(
      ['Roll', 'Student Name & ID', `Written (Max ${currentExam.maxWritten})`, `MCQ / Lab (Max ${currentExam.maxMcq})`, `Total (${currentExam.maxTotal})`, 'Letter Grade', 'GP'],
      examStudents.map(s => {
        const m = currentExam.marks?.[s.id] || { written: 0, mcq: 0 };
        const total = Number(m.written || 0) + Number(m.mcq || 0);
        const pct = currentExam.maxTotal ? Math.round((total / currentExam.maxTotal) * 100) : 0;
        const g = calcGradeFromPercent(pct);
        return `<tr>
                  <td><b>${esc(s.roll)}</b></td>
                  <td><b>${esc(s.name)}</b><div class="muted">${esc(s.id)}</div></td>
                  <td><input class="marksInput" type="number" min="0" max="${currentExam.maxWritten}" data-tmark-w="${esc(s.id)}" value="${esc(m.written)}" required></td>
                  <td><input class="marksInput" type="number" min="0" max="${currentExam.maxMcq}" data-tmark-m="${esc(s.id)}" value="${esc(m.mcq)}" required></td>
                  <td><b>${total} / ${currentExam.maxTotal}</b> (${pct}%)</td>
                  <td><span class="pill">${g.letter}</span></td>
                  <td><b>${g.gp}</b></td>
                </tr>`;
      })
    )}
            <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
              <span class="muted">Exam Status: ${status(currentExam.status)}</span>
              <div class="btnrow">
                <button class="button" type="submit">Save Exam Marks ✓</button>
                <button class="button ghost" type="button" onclick="navigateTeacherModule('Result Management')">Go to Result Publishing →</button>
              </div>
            </div>
          </form>
        ` : '<div class="empty-state">No exams scheduled yet.</div>'}
      </div>
    `;
  } else if (teacherModule === 'Result Management') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Subject Result Processing &amp; Publishing — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Review grade distribution and publish subject results to student report cards.</p>
          </div>
        </div>
        ${(p.exams || []).map(ex => {
      const examStudents = (p.students || []).filter(s => s.classGroup === ex.classGroup);
      const rows = examStudents.map(s => {
        const m = ex.marks?.[s.id] || { written: 0, mcq: 0 };
        const total = Number(m.written || 0) + Number(m.mcq || 0);
        const pct = ex.maxTotal ? Math.round((total / ex.maxTotal) * 100) : 0;
        const g = calcGradeFromPercent(pct);
        return `<tr>
              <td><b>${esc(s.roll)}</b></td>
              <td><b>${esc(s.name)}</b> (${esc(s.id)})</td>
              <td>${esc(m.written)}</td>
              <td>${esc(m.mcq)}</td>
              <td><b>${total} / ${ex.maxTotal}</b></td>
              <td><span class="pill">${g.letter}</span></td>
              <td><b>${g.gp}</b></td>
            </tr>`;
      });
      return `
            <div class="panel" style="background:#f9fdfb">
              <div class="panel-head">
                <div>
                  <h4>🏆 ${esc(ex.name)} — ${esc(ex.subject)}</h4>
                  <div class="muted">Class: <b>${esc(ex.classGroup)}</b> · Exam Date: ${esc(ex.date)} · Candidates: ${examStudents.length}</div>
                </div>
                <div class="btnrow">
                  ${status(ex.status)}
                  <button class="button ghost sm" onclick="teacherSelectedExamId='${ex.id}';navigateTeacherModule('Marks Entry')">Edit Marks</button>
                  <button class="button sm" onclick="toggleTeacherResultPublish('${ex.id}')">
                    ${ex.status === 'Published' ? 'Unpublish Result' : 'Publish Result to Students ✓'}
                  </button>
                </div>
              </div>
              ${table(['Roll', 'Student', 'Written', 'MCQ / Lab', 'Total Score', 'Letter Grade', 'Grade Point'], rows)}
            </div>
          `;
    }).join('')}
      </div>
    `;
  } else if (teacherModule === 'Learning Materials') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Learning Materials &amp; Lecture Resources (${(p.materials || []).length})</h3>
            <p class="muted" style="margin:4px 0 0">Upload study notes, slides, and recorded video lectures for your assigned classes. Uploaded resources sync with the Student Dashboard.</p>
          </div>
          <button class="button sm" onclick="openTeacherUploadMaterialModal()">+ Upload Learning Material</button>
        </div>
        ${table(
      ['Resource Title', 'Assigned Class', 'Subject', 'Format', 'Date & Size', 'Action'],
      (p.materials || []).map(m => `<tr>
            <td><b>${esc(m.title)}</b><div class="muted">${esc(m.summary)}</div></td>
            <td>${esc(m.classGroup)}</td>
            <td>${esc(m.subject)}</td>
            <td><span class="verifiedBadge">${esc(m.type)}</span></td>
            <td>${esc(m.date)} · ${esc(m.size)}</td>
            <td><button class="table-button" onclick="notify('Previewing ' + '${esc(m.title)}')">Preview</button></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Guardian Communication') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Parent / Guardian Communication — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Send academic progress updates, attendance notices, or appreciation messages to guardians of students in your assigned classes.</p>
          </div>
          <button class="button sm" onclick="openMessageGuardianForStudentModal('')">+ Message Parent / Guardian</button>
        </div>
        ${(p.guardianMessages || []).map(gm => `
          <div class="msgThreadBox">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <div>
                <b style="font-size:14px">${esc(gm.subject)}</b>
                <div class="muted">Guardian: <b>${esc(gm.guardianName)}</b> (${esc(gm.phone)}) · Student: <b>${esc(gm.studentName)}</b></div>
              </div>
              <small class="muted">Updated: ${esc(gm.updatedAt)}</small>
            </div>
            <div>
              ${(gm.thread || []).map(t => `
                <div class="msgBubble ${t.sender === 'teacher' ? 'student' : 'teacher'}">
                  <b>${esc(t.author)}:</b> ${esc(t.text)}
                  <div class="muted" style="font-size:10px;margin-top:3px">${esc(t.time)}</div>
                </div>
              `).join('')}
            </div>
            <form onsubmit="submitTeacherGuardianReply(event,'${gm.id}')" style="display:flex;gap:8px;margin-top:10px">
              <input name="replyText" required placeholder="Write a follow-up message to ${esc(gm.guardianName)}..." style="flex:1;padding:9px 12px;border:1px solid var(--line);border-radius:9px;font-size:12px">
              <button class="button sm" type="submit">Send Update</button>
            </form>
          </div>
        `).join('')}
      </div>
    `;
  } else if (teacherModule === 'Academic Calendar') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Faculty &amp; Academic Calendar — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Upcoming assessments, marks submission deadlines, faculty meetings, and institutional holidays.</p>
          </div>
        </div>
        ${table(
      ['Date', 'Event / Academic Milestone', 'Category'],
      (p.calendar || []).map(c => `<tr>
            <td><b>${esc(c.date)}</b></td>
            <td><b>${esc(c.title)}</b></td>
            <td><span class="pill">${esc(c.type)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Teaching History') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Multi-Institution Teaching &amp; Career History</h3>
            <p class="muted" style="margin:4px 0 0">Verified academic teaching record across institutions linked to your Unified Personal Account (${esc(acc.name)}).</p>
          </div>
        </div>
        ${table(
      ['Tenure Period', 'Institution Name', 'Category', 'Designation / Role', 'Subjects Taught', 'Key Achievements'],
      (db.teacherPortal.teachingHistory || []).map(th => `<tr>
            <td><b>${esc(th.period)}</b></td>
            <td><b>${esc(th.institution)}</b></td>
            <td><span class="verifiedBadge">${iconFor[th.type] || '🏫'} ${esc(th.type)}</span></td>
            <td><b>${esc(th.role)}</b></td>
            <td>${esc(th.subjects)}</td>
            <td class="muted">${esc(th.achievement)}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Notifications') {
    const list = acc.notifications || [];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <h3>Faculty Notifications (${list.length})</h3>
          <button class="button ghost sm" onclick="markAllPersonalNotifsRead()">Mark all as read ✓</button>
        </div>
        <div class="notice-list">
          ${list.map(n => `
            <article style="background:${n.read ? '#fff' : '#f2fbf6'}">
              <div style="display:flex;justify-content:space-between">
                <b>${n.read ? '' : '🟢 '}${esc(n.title)}</b>
                <small class="muted">${esc(n.date)}</small>
              </div>
              <p>${esc(n.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  } else if (teacherModule === 'Personal Profile') {
    const avatars = ['👨‍🏫', '👩‍🏫', '🎓', '💼', '🏛️'];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Teacher Personal &amp; Faculty Profile</h3>
            <p class="muted" style="margin:4px 0 0">Connected to your Unified Personal Account (${esc(acc.id)}).</p>
          </div>
          <button class="button ghost sm" onclick="accountTab='Profile';openPersonalAccountDashboard()">Open Personal Account Hub ↗</button>
        </div>
        <div class="two-col">
          <div class="panel" style="margin:0">
            <h4>Edit Personal &amp; Contact Information</h4>
            <form onsubmit="savePersonalProfileUpdate(event)">
              <div class="field">
                <label>Faculty Avatar</label>
                <div class="avatarPickerGrid">
                  ${avatars.map(av => `<button type="button" class="avatarOption ${acc.avatar === av ? 'selected' : ''}" onclick="updateAccountAvatar('${av}')">${av}</button>`).join('')}
                </div>
              </div>
              <div class="formgrid">
                <div class="field"><label>Full Name *</label><input name="name" required value="${esc(acc.name)}"></div>
                <div class="field"><label>Date of Birth *</label><input name="dob" type="date" required value="${esc(acc.dob)}"></div>
                <div class="field"><label>Email *</label><input name="email" type="email" required value="${esc(acc.email)}"></div>
                <div class="field"><label>Mobile Phone *</label><input name="phone" required value="${esc(acc.phone)}"></div>
                <div class="field wide"><label>Address</label><input name="address" value="${esc(acc.address)}"></div>
                <div class="field wide"><label>Academic Bio</label><textarea name="bio" rows="2">${esc(acc.bio || '')}</textarea></div>
              </div>
              <button class="button sm" type="submit">Save Faculty Profile ✓</button>
            </form>
          </div>
          <div class="panel" style="margin:0">
            <h4>Current Institution Appointment Details</h4>
            <div style="font-size:12px;line-height:2.1">
              <div><b>Active Institution:</b> ${esc(p.institutionName)} (${esc(p.institutionType)})</div>
              <div><b>Faculty / Employee ID:</b> ${esc(p.employeeId)}</div>
              <div><b>Designation:</b> ${esc(p.designation)}</div>
              <div><b>Department:</b> ${esc(p.department)}</div>
              <div><b>Academic Session:</b> ${esc(p.session)}</div>
              <div><b>Assigned Class Sections:</b> ${(p.assignedClasses || []).length}</div>
              <div><b>Assigned Subjects:</b> ${(p.assignedSubjects || []).length}</div>
              <div><b>Total Teaching Institutions:</b> ${mems.length} campuses</div>
            </div>
            <div class="btnrow" style="margin-top:14px">
              <button class="button ghost sm" onclick="navigateTeacherModule('Teaching History')">View Teaching History</button>
              <button class="button ghost sm" onclick="navigateTeacherModule('My Institutions')">Switch Teaching Campus</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="teacherHeroBar">
      <div class="studentHeroIdentity">
        <div class="studentHeroAvatar">${esc(acc.avatar || '👨‍🏫')}</div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="verifiedBadge" style="background:#ffffff24;color:#fff">👩‍🏫 TEACHER DASHBOARD</span>
            <span class="verifiedBadge">Faculty ID: ${esc(p.employeeId)}</span>
            <span class="verifiedBadge" style="background:#fff4d6;color:#8c5800">${(p.assignedClasses || []).length} Assigned Classes</span>
          </div>
          <h1 style="font-size:22px;margin:5px 0 3px">${esc(acc.name)} — ${esc(p.institutionName)}</h1>
          <div style="font-size:12px;color:#d6f5e7">${esc(p.designation)} · ${esc(p.department)} · Session ${esc(p.session)}</div>
        </div>
      </div>

      <div class="studentInstSwitcherBox">
        <div>
          <label style="display:block">Switch Teaching Campus (${mems.length})</label>
          <select onchange="switchTeacherInstitution(this.value)" aria-label="Switch Teaching Institution">
            ${mems.map(m => `<option value="${esc(m.id)}" ${activeMem && m.id === activeMem.id ? 'selected' : ''}>${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionName)} (${esc(m.institutionType)})</option>`).join('')}
          </select>
        </div>
        <button class="button light sm" onclick="openPersonalAccountDashboard()">👤 Personal Account</button>
      </div>
    </div>

    <div class="studentShell">
      <aside class="studentSidebar">
        ${sidebarHTML}
      </aside>
      <div>
        <div class="demoTitle" style="margin-bottom:14px">
          <div>
            <div class="admin-crumb">Teacher Portal / ${esc(p.institutionName)} / ${esc(teacherModule)}</div>
            <h2>${esc(teacherModule)}</h2>
          </div>
          <div class="btnrow">
            <button class="button ghost sm" onclick="openPublicProfile('${p.institutionId}')">🏛️ Campus Profile</button>
            <button class="button ghost sm" onclick="navigateTeacherModule('My Institutions')">🔄 Switch Campus</button>
          </div>
        </div>
        ${modContent}
      </div>
    </div>
  `;
}

// ==================== STEP 4 INTERACTIVE TEACHER WORKFLOWS & CROSS-DASHBOARD SYNC ====================

function markAllTeacherAttendance(statusVal) {
  document.querySelectorAll('[data-tatt-student]').forEach(sel => {
    sel.value = statusVal;
  });
  notify('Marked all students in current sheet as ' + statusVal);
}

function saveTeacherClassAttendance() {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const cls = teacherAttClass || (p.assignedClasses?.[0]?.name || 'Grade 8 · Section A');
  const date = teacherAttDate || today();
  const recKey = `${date}__${cls}`;
  if (!p.attendanceRecords) p.attendanceRecords = {};

  const entries = {};
  document.querySelectorAll('[data-tatt-student]').forEach(sel => {
    const sid = sel.getAttribute('data-tatt-student');
    const remEl = document.querySelector(`[data-tatt-remark="${sid}"]`);
    const st = sel.value || 'Present';
    const rm = remEl ? remEl.value.trim() : '';
    entries[sid] = { status: st, remark: rm };

    // Sync to shared db.attendance
    const existing = db.attendance.find(a => a.studentId === sid && a.date === date);
    if (existing) existing.status = st;
    else db.attendance.push({ studentId: sid, date, status: st });
  });

  // Fallback when called programmatically in headless tests without DOM nodes
  if (!Object.keys(entries).length) {
    (p.students || []).filter(s => s.classGroup === cls).forEach(s => {
      entries[s.id] = { status: 'Present', remark: 'Recorded by teacher' };
    });
  }

  p.attendanceRecords[recKey] = { date, classGroup: cls, entries };

  // Also sync to Student Dashboard attendance log if matching institution exists
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal && entries[stuPortal.studentId]) {
    const stuEntry = entries[stuPortal.studentId];
    const subjName = (p.assignedClasses || []).find(c => c.name === cls)?.subjectName || 'Class Session';
    stuPortal.attendanceLogs.unshift({
      date,
      subject: subjName,
      status: stuEntry.status,
      remark: stuEntry.remark || 'Marked by ' + ctx.account.name
    });
  }

  persist(`Teacher recorded attendance for ${cls} (${date}) at ${p.institutionName}`);
  refresh();
  notify(`Attendance saved for ${cls} on ${date}`);
}

function submitTeacherHomeworkCreate(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const hwId = uid('HW');

  const newHw = {
    id: hwId,
    classGroup: d.classGroup,
    subject: d.subject,
    title: d.title.trim(),
    dueDate: d.dueDate,
    maxMarks: Number(d.maxMarks || 20),
    status: 'Active',
    instructions: d.instructions.trim(),
    submissionsCount: 0
  };
  p.assignments.unshift(newHw);

  // Sync to shared db.homework
  db.homework.unshift({
    id: hwId,
    class: d.classGroup,
    subject: d.subject,
    title: newHw.title,
    details: newHw.instructions,
    due: newHw.dueDate
  });

  // Sync directly to Student Dashboard for this institution
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal) {
    stuPortal.homework.unshift({
      id: hwId,
      subject: d.subject,
      title: newHw.title,
      assignedBy: ctx.account.name,
      dueDate: newHw.dueDate,
      status: 'Pending',
      maxMarks: newHw.maxMarks,
      marksObtained: null,
      instructions: newHw.instructions,
      submissionText: '',
      submissionFile: '',
      submittedAt: '',
      feedback: ''
    });
  }

  persist(`Teacher created homework "${newHw.title}" for ${newHw.classGroup} at ${p.institutionName}`);
  teacherModule = 'Assignment Management';
  refresh();
  notify('Homework published and synced to Student Dashboard!');
}

function toggleTeacherAssignmentStatus(hwId) {
  const ctx = getActiveTeacherContext();
  const a = (ctx.portalData.assignments || []).find(x => x.id === hwId);
  if (!a) return;
  a.status = a.status === 'Active' ? 'Closed' : 'Active';
  persist(`Assignment ${a.id} marked as ${a.status}`);
  refresh();
  notify(`Assignment status updated to ${a.status}`);
}

function openTeacherGradeSubmissionModal(subId) {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const sub = (p.submissions || []).find(x => x.id === subId);
  if (!sub) return;

  modal(`
    <span class="pill ${esc(sub.status)}">${esc(sub.status)}</span>
    <h2 style="margin-top:8px">Evaluate Homework Submission</h2>
    <p class="muted">Student: <b>${esc(sub.studentName)} (${esc(sub.studentId)})</b> · ${esc(sub.classGroup)}</p>
    <div class="panel" style="font-size:12px;line-height:1.75">
      <div><b>Assignment:</b> ${esc(sub.assignmentTitle)}</div>
      <div><b>Submitted Date:</b> ${esc(sub.submittedAt)} · <b>Attachment:</b> <span class="verifiedBadge">📎 ${esc(sub.file)}</span></div>
      <div style="margin-top:8px;padding:10px;background:#f4faf7;border-radius:9px;border:1px solid var(--line)">
        <b>Student Answer / Notes:</b><br>${esc(sub.answerText)}
      </div>
    </div>
    <form onsubmit="submitTeacherGradeSubmission(event,'${sub.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Marks Awarded (Out of ${esc(sub.maxMarks)}) *</label>
          <input name="marksObtained" type="number" min="0" max="${sub.maxMarks}" step="0.5" value="${esc(sub.marksObtained ?? sub.maxMarks - 1)}" required>
        </div>
        <div class="field">
          <label>Evaluation Status</label>
          <input value="Evaluated" disabled>
        </div>
        <div class="field wide">
          <label>Teacher Feedback for Student *</label>
          <textarea name="feedback" rows="3" required placeholder="Provide constructive academic feedback...">${esc(sub.feedback || 'Well structured solution and clear diagrams.')}</textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Save Grade &amp; Send Feedback →</button>
      </footer>
    </form>
  `);
}

function submitTeacherGradeSubmission(e, subId) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const sub = (p.submissions || []).find(x => x.id === subId);
  if (!sub) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  sub.marksObtained = Number(d.marksObtained);
  sub.feedback = d.feedback.trim();
  sub.status = 'Evaluated';

  // Sync evaluation back to Student Dashboard homework item if present
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal) {
    const stuHw = (stuPortal.homework || []).find(h => h.id === sub.assignmentId || h.title === sub.assignmentTitle);
    if (stuHw) {
      stuHw.status = 'Evaluated';
      stuHw.marksObtained = sub.marksObtained;
      stuHw.feedback = `${sub.feedback} (${sub.marksObtained}/${sub.maxMarks})`;
    }
  }

  persist(`Teacher graded ${sub.studentName}'s submission (${sub.marksObtained}/${sub.maxMarks})`);
  closeModal();
  refresh();
  notify(`Graded ${sub.studentName}: ${sub.marksObtained}/${sub.maxMarks}`);
}

function openCreateTeacherExamModal() {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const assignedClassNames = [...new Set((p.assignedClasses || []).map(c => c.name))];
  modal(`
    <h2>Schedule Class Test / Examination</h2>
    <p class="muted">${esc(p.institutionName)} · Assigned Academic Group</p>
    <form onsubmit="submitCreateTeacherExam(event)">
      <div class="formgrid">
        <div class="field wide">
          <label>Examination / Test Title *</label>
          <input name="name" required placeholder="e.g. Class Test 4 — Trigonometry & Mensuration">
        </div>
        <div class="field">
          <label>Assigned Class / Section *</label>
          <select name="classGroup" required>
            ${assignedClassNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Assigned Subject *</label>
          <select name="subject" required>
            ${(p.assignedSubjects || []).map(s => `<option value="${esc(s.name)} (${esc(s.code)})">${esc(s.name)} (${esc(s.code)})</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Exam Date *</label>
          <input name="date" type="date" value="2026-12-09" required>
        </div>
        <div class="field">
          <label>Max Written Marks *</label>
          <input name="maxWritten" type="number" min="10" max="100" value="30" required>
        </div>
        <div class="field">
          <label>Max MCQ / Lab Marks *</label>
          <input name="maxMcq" type="number" min="0" max="100" value="20" required>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Create Exam &amp; Open Marks Sheet →</button>
      </footer>
    </form>
  `);
}

function submitCreateTeacherExam(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const w = Number(d.maxWritten || 30);
  const m = Number(d.maxMcq || 20);
  const newEx = {
    id: uid('TEX'),
    name: d.name.trim(),
    classGroup: d.classGroup,
    subject: d.subject,
    date: d.date,
    maxWritten: w,
    maxMcq: m,
    maxTotal: w + m,
    status: 'Draft',
    marks: {}
  };
  p.exams.unshift(newEx);
  teacherSelectedExamId = newEx.id;
  persist(`Teacher scheduled exam "${newEx.name}" for ${newEx.classGroup}`);
  closeModal();
  teacherModule = 'Marks Entry';
  refresh();
  notify('Exam created — ready for marks entry');
}

function saveTeacherExamMarks(e, examId) {
  if (e && e.preventDefault) e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const ex = (p.exams || []).find(x => x.id === examId) || p.exams?.[0];
  if (!ex) return;
  if (!ex.marks) ex.marks = {};

  const wInputs = document.querySelectorAll('[data-tmark-w]');
  wInputs.forEach(inp => {
    const sid = inp.getAttribute('data-tmark-w');
    const mInp = document.querySelector(`[data-tmark-m="${sid}"]`);
    ex.marks[sid] = {
      written: Number(inp.value || 0),
      mcq: Number(mInp ? mInp.value : 0)
    };
  });

  persist(`Saved marks for ${ex.name} (${ex.classGroup})`);
  refresh();
  notify(`Marks saved for ${ex.name}`);
}

function toggleTeacherResultPublish(examId) {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const ex = (p.exams || []).find(x => x.id === examId);
  if (!ex) return;
  ex.status = ex.status === 'Published' ? 'Draft' : 'Published';
  persist(`Result for ${ex.name} marked as ${ex.status} at ${p.institutionName}`);
  refresh();
  notify(`Result status: ${ex.status}`);
}

function openTeacherUploadMaterialModal() {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const assignedClassNames = [...new Set((p.assignedClasses || []).map(c => c.name))];
  modal(`
    <h2>Upload Learning Material</h2>
    <p class="muted">${esc(p.institutionName)} · Share with your assigned class</p>
    <form onsubmit="submitTeacherMaterialUpload(event)">
      <div class="formgrid">
        <div class="field wide">
          <label>Material Title *</label>
          <input name="title" required placeholder="e.g. Chapter 9 Trigonometry Lecture Notes & Formula Sheet">
        </div>
        <div class="field">
          <label>Target Assigned Class *</label>
          <select name="classGroup" required>
            ${assignedClassNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Subject *</label>
          <select name="subject" required>
            ${(p.assignedSubjects || []).map(s => `<option value="${esc(s.name)}">${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Resource Format *</label>
          <select name="type">
            <option>PDF Note</option>
            <option>Slide Deck</option>
            <option>Video Lecture</option>
            <option>Practice Worksheet</option>
          </select>
        </div>
        <div class="field">
          <label>File Size / Duration</label>
          <input name="size" value="2.5 MB" required>
        </div>
        <div class="field wide">
          <label>Summary / Study Instructions *</label>
          <textarea name="summary" rows="2" required placeholder="Brief description of what students should study..."></textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Publish Material to Students →</button>
      </footer>
    </form>
  `);
}

function submitTeacherMaterialUpload(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const matId = uid('MAT');
  const item = {
    id: matId,
    title: d.title.trim(),
    classGroup: d.classGroup,
    subject: d.subject,
    type: d.type,
    teacher: ctx.account.name,
    date: today(),
    size: d.size.trim(),
    summary: d.summary.trim()
  };
  p.materials.unshift(item);

  // Sync to Student Dashboard materials for this institution
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal) {
    stuPortal.materials.unshift(clone(item));
  }

  persist(`Teacher uploaded material "${item.title}" for ${item.classGroup}`);
  closeModal();
  refresh();
  notify('Learning material published and synced to Student Dashboard!');
}

function openUpdateSyllabusModal(subCode) {
  const ctx = getActiveTeacherContext();
  const sub = (ctx.portalData.assignedSubjects || []).find(s => s.code === subCode);
  if (!sub) return;
  modal(`
    <h2>Update Syllabus Progress</h2>
    <p class="muted">${esc(sub.name)} (${esc(sub.code)}) · ${esc(sub.classGroup)}</p>
    <form onsubmit="submitUpdateSyllabusProgress(event,'${esc(sub.code)}')">
      <div class="field">
        <label>Syllabus Completion Percentage (0 – 100%) *</label>
        <input name="syllabusProgress" type="number" min="0" max="100" value="${esc(sub.syllabusProgress)}" required>
      </div>
      <div class="field">
        <label>Completed Topics *</label>
        <input name="topicsCovered" value="${esc(sub.topicsCovered)}" required>
      </div>
      <div class="field">
        <label>Next Lesson Topic *</label>
        <input name="nextTopic" value="${esc(sub.nextTopic)}" required>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Save Syllabus Progress →</button>
      </footer>
    </form>
  `);
}

function submitUpdateSyllabusProgress(e, subCode) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const sub = (ctx.portalData.assignedSubjects || []).find(s => s.code === subCode);
  if (!sub) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  sub.syllabusProgress = Number(d.syllabusProgress || 0);
  sub.topicsCovered = d.topicsCovered.trim();
  sub.nextTopic = d.nextTopic.trim();
  persist(`Updated syllabus progress for ${sub.code} to ${sub.syllabusProgress}%`);
  closeModal();
  refresh();
  notify('Syllabus completion updated');
}

function openTeacherStudentDetailModal(studentId) {
  const ctx = getActiveTeacherContext();
  const s = (ctx.portalData.students || []).find(x => x.id === studentId);
  if (!s) return;
  modal(`
    <h2>Student Academic Card</h2>
    <p class="muted">${esc(s.name)} (${esc(s.id)}) · ${esc(s.classGroup)} · Roll ${esc(s.roll)}</p>
    <div class="panel" style="font-size:12px;line-height:1.9">
      <div><b>Attendance Rate:</b> <span class="pill">${esc(s.attendanceRate)}</span></div>
      <div><b>Current Subject Standing:</b> <b>${esc(s.currentGrade)}</b></div>
      <div><b>Guardian:</b> ${esc(s.guardianName)} (${esc(s.guardianPhone)})</div>
    </div>
    <form onsubmit="submitTeacherStudentNote(event,'${esc(s.id)}')">
      <div class="field">
        <label>Teacher Academic Remark / Observation *</label>
        <textarea name="teacherNote" rows="2" required>${esc(s.teacherNote)}</textarea>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Close</button>
        <button class="button" type="submit">Save Teacher Remark ✓</button>
      </footer>
    </form>
  `);
}

function submitTeacherStudentNote(e, studentId) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const s = (ctx.portalData.students || []).find(x => x.id === studentId);
  if (!s) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  s.teacherNote = d.teacherNote.trim();
  persist(`Updated teacher remark for ${s.name}`);
  closeModal();
  refresh();
  notify('Student academic remark saved');
}

function openMessageGuardianForStudentModal(studentId) {
  const ctx = getActiveTeacherContext();
  const students = ctx.portalData.students || [];
  modal(`
    <h2>Message Parent / Guardian</h2>
    <p class="muted">${esc(ctx.portalData.institutionName)} · Guardian Communication</p>
    <form onsubmit="submitNewGuardianMessage(event)">
      <div class="field">
        <label>Select Student &amp; Guardian *</label>
        <select name="studentId" required>
          ${students.map(s => `<option value="${esc(s.id)}" ${s.id === studentId ? 'selected' : ''}>${esc(s.name)} (${esc(s.classGroup)}) — Guardian: ${esc(s.guardianName)} (${esc(s.guardianPhone)})</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Subject *</label>
        <input name="subject" required placeholder="e.g. Monthly Academic Progress & Attendance Update">
      </div>
      <div class="field">
        <label>Message to Parent / Guardian *</label>
        <textarea name="text" rows="3" required placeholder="Write your message for the guardian..."></textarea>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Send Guardian Message →</button>
      </footer>
    </form>
  `);
}

function submitNewGuardianMessage(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const stu = (p.students || []).find(s => s.id === d.studentId) || p.students?.[0];
  if (!stu) return;

  p.guardianMessages.unshift({
    id: uid('GMSG'),
    studentId: stu.id,
    studentName: `${stu.name} (${stu.classGroup})`,
    guardianName: stu.guardianName,
    phone: stu.guardianPhone,
    subject: d.subject.trim(),
    updatedAt: today() + ' Just now',
    thread: [
      { sender: 'teacher', author: ctx.account.name, text: d.text.trim(), time: today() + ' Just now' }
    ]
  });
  persist(`Teacher sent message to guardian ${stu.guardianName}`);
  closeModal();
  teacherModule = 'Guardian Communication';
  refresh();
  notify('Message sent to ' + stu.guardianName);
}

function submitTeacherGuardianReply(e, gmsgId) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const gm = (ctx.portalData.guardianMessages || []).find(x => x.id === gmsgId);
  if (!gm) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  gm.thread.push({
    sender: 'teacher',
    author: ctx.account.name,
    text: d.replyText.trim(),
    time: today() + ' Just now'
  });
  gm.updatedAt = today() + ' Just now';
  persist(`Teacher replied to guardian ${gm.guardianName}`);
  refresh();
  notify('Reply sent to guardian');
}

renderPortals();
renderTopHeaderAuthAndContextBar();

window.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    const gs = $('globalSearch');
    if (gs) {
      e.preventDefault();
      gs.focus();
    }
  }
});

// ==================== PUBLIC INSTITUTION NOTICE BOARD MODALS ====================

function openInstitutionNoticeDetailModal(instId, noticeId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const notices = ensureInstitutionNotices(inst);
  const n = notices.find(x => x.id === noticeId) || notices[0];
  if (!n) return;

  modal(`
    <div class="certPreviewFrame" style="text-align:left;padding:22px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--green);padding-bottom:12px;margin-bottom:14px;gap:10px;flex-wrap:wrap">
        <div>
          <span class="eyebrow">OFFICIAL INSTITUTIONAL CIRCULAR</span>
          <h2 style="margin:4px 0 2px;color:var(--deep)">${iconFor[inst.type] || '🏫'} ${esc(inst.name)}</h2>
          <div class="muted">${esc(inst.address)} · EIIN/Code: ${esc(inst.eiin)}</div>
        </div>
        <div style="text-align:right;font-size:11px">
          <div><b>Memo No:</b> ${esc(n.memoNo)}</div>
          <div><b>Date:</b> ${esc(n.date)}</div>
          <span class="noticeCatBadge ${esc(n.category)}" style="margin-top:4px">${esc(n.category)}</span>
        </div>
      </div>

      <h3 style="font-size:17px;margin:0 0 10px;color:var(--ink)">${esc(n.title)}</h3>
      <p style="font-size:13px;line-height:1.8;color:#2c463d;white-space:pre-line">${esc(n.body)}</p>

      ${n.attachment ? `
        <div style="margin:14px 0;padding:11px 14px;background:#f3faf6;border:1px solid #c5e3d4;border-radius:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span style="font-size:12px;font-weight:700;color:var(--deep)">📎 Attached Circular: ${esc(n.attachment)}</span>
          <button class="table-button" onclick="notify('Downloaded ' + '${esc(n.attachment)}')">⬇ Download PDF</button>
        </div>
      ` : ''}

      <div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--muted)">
        <span>Verified on Education.bd Notice Board</span>
        <span>Authorized by: <b style="color:var(--ink)">${esc(n.signatory)}</b></span>
      </div>
    </div>
    <footer>
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
      <button class="button" type="button" onclick="window.print()">🖨️ Print Official Circular</button>
    </footer>
  `);
}

function openPostInstitutionNoticeModal(instId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const code = (inst.name || 'INST').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 4);
  modal(`
    <h2>Post Official Institution Notice</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b> · Publish to Public Profile Notice Board</p>
    <form onsubmit="submitPostInstitutionNotice(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field wide">
          <label>Notice / Circular Title *</label>
          <input name="title" required placeholder="e.g. Scholarship & Admission Test Seat Plan Published">
        </div>
        <div class="field">
          <label>Notice Category *</label>
          <select name="category" required>
            <option value="Admission">Admission</option>
            <option value="Examination">Examination</option>
            <option value="Academic">Academic</option>
            <option value="Holiday">Holiday</option>
            <option value="General">General</option>
          </select>
        </div>
        <div class="field">
          <label>Publish Date *</label>
          <input name="date" type="date" value="${today()}" required>
        </div>
        <div class="field">
          <label>Reference Memo Number *</label>
          <input name="memoNo" value="${code}/CIR/2026/${Math.floor(100 + Math.random() * 899)}" required>
        </div>
        <div class="field">
          <label>Authorized Signatory *</label>
          <input name="signatory" value="Principal / Head of Institution, ${esc(inst.name)}" required>
        </div>
        <div class="field">
          <label>Attachment Filename (Optional PDF)</label>
          <input name="attachment" value="${code}_Official_Notice.pdf">
        </div>
        <div class="field" style="justify-content:center">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-top:18px">
            <input type="checkbox" name="pinned" checked style="width:auto"> 📌 Pin to top of Notice Board
          </label>
        </div>
        <div class="field wide">
          <label>Full Circular Details *</label>
          <textarea name="body" rows="3" required placeholder="Write the official notice instructions and details..."></textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Publish Notice to Board →</button>
      </footer>
    </form>
  `);
}

function submitPostInstitutionNotice(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const notices = ensureInstitutionNotices(inst);
  const form = e.target;
  const d = Object.fromEntries(new FormData(form).entries());
  const isPinned = form.elements?.namedItem?.('pinned') ? form.elements.namedItem('pinned').checked : true;

  const newNotice = {
    id: uid('NTC'),
    title: d.title.trim(),
    category: d.category || 'Academic',
    date: d.date || today(),
    memoNo: (d.memoNo || '').trim() || 'MEMO-2026',
    pinned: isPinned,
    attachment: (d.attachment || '').trim(),
    signatory: (d.signatory || '').trim() || `Principal, ${inst.name}`,
    body: d.body.trim()
  };

  notices.unshift(newNotice);
  db.notices.unshift({
    id: newNotice.id,
    title: `${inst.name}: ${newNotice.title}`,
    body: newNotice.body,
    date: newNotice.date
  });

  persist(`Published official notice "${newNotice.title}" for ${inst.name}`);
  closeModal();
  refresh();
  notify('Official notice published to ' + inst.name + ' Notice Board!');
}

// ==================== PUBLIC INSTITUTION CAMPUS NEWS SECTION & MODALS ====================

let profileFeaturedNewsIdx = 0;

function ensureInstitutionNews(inst) {
  if (!inst) return [];
  if (Array.isArray(inst.news) && inst.news.length) return inst.news;

  const fallbackPhotoA = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80';
  const fallbackPhotoB = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80';
  const fallbackPhotoC = 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80';

  inst.news = [
    {
      id: inst.id + '-NEWS-1',
      title: `${inst.name} conducts safeguarding awareness sessions for RS 73 cohort`,
      tag: 'NEWS',
      dayMonth: '24 Nov',
      year: '2026',
      fullDate: '24 Nov 2026',
      timeLabel: 'Tuesday, 4:30 pm',
      image: fallbackPhotoA,
      author: 'Campus Communications & Media Cell',
      summary: `${inst.name} hosted an interactive safeguarding and student well-being conference in the main auditorium, bringing together faculty mentors, department heads, and over 400 students.`,
      body: `${inst.name} successfully conducted comprehensive safeguarding and campus wellness awareness sessions for the incoming cohort.\n\nFaculty speakers, student counselors, and invited education specialists addressed peer mentorship, academic ethics, digital safety, and inclusive campus culture. The interactive plenary session concluded with a group photo on the main stage and certificate distribution for student ambassadors.`
    },
    {
      id: inst.id + '-NEWS-2',
      title: `${inst.name} organizes workshop on mediating difficult conversations`,
      tag: 'NEWS',
      dayMonth: '24 Nov',
      year: '2026',
      fullDate: '24 Nov 2026',
      timeLabel: 'Tuesday, 5:00 pm',
      image: fallbackPhotoB,
      author: 'Academic Leadership & Debate Forum',
      summary: `A hands-on leadership and communication workshop equipping learners and educators with conflict resolution and active listening frameworks.`,
      body: `The Academic Leadership Cell at ${inst.name} organized a specialized workshop on mediating difficult conversations in academic and professional environments.\n\nParticipants practiced structured dialogue, empathy mapping, and collaborative problem-solving across real-world classroom and workplace scenarios.`
    },
    {
      id: inst.id + '-NEWS-3',
      title: `${inst.name} hosts lecture on Kathak, the dance of the subcontinent`,
      tag: 'NEWS',
      dayMonth: '24 Nov',
      year: '2026',
      fullDate: '24 Nov 2026',
      timeLabel: 'Tuesday, 4:15 pm',
      image: fallbackPhotoC,
      author: 'Cultural & Heritage Society',
      summary: `An engaging cultural lecture and live demonstration celebrating the classical heritage, rhythm, and storytelling traditions of South Asia.`,
      body: `${inst.name}'s Cultural & Heritage Society hosted a special lecture-demonstration exploring the history and artistic evolution of Kathak across the subcontinent.\n\nStudents and faculty members attended the session, which highlighted the role of performing arts in holistic education and cultural preservation.`
    }
  ];
  return inst.news;
}

function setFeaturedInstitutionNews(instId, idx) {
  profileFeaturedNewsIdx = Number(idx) || 0;
  renderPublicProfile(instId);
}

function renderInstitutionNewsSectionHTML(inst, showAllArchive = false) {
  const newsList = ensureInstitutionNews(inst);
  if (!newsList.length) return '';

  const safeIdx = ((profileFeaturedNewsIdx % newsList.length) + newsList.length) % newsList.length;
  const featured = newsList[safeIdx] || newsList[0];
  const sideItems = newsList.slice(0, 3);

  const svgFallback = "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064d42"/>
          <stop offset="100%" stop-color="#087b5b"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="650" cy="110" r="140" fill="rgba(255,255,255,0.08)"/>
      <circle cx="140" cy="390" r="180" fill="rgba(255,255,255,0.06)"/>
    </svg>`
  );

  return `
    <section class="instNewsSection">
      <div class="instNewsHeader">
        <h2>News</h2>
        <div class="instNewsHeaderActions">
          <button class="table-button" onclick="openPostInstitutionNewsModal('${inst.id}')">+ Post News</button>
          ${showAllArchive
      ? `<button class="instAllNewsBtn" onclick="switchProfileTab('Overview')">← Back to Overview</button>`
      : `<button class="instAllNewsBtn" onclick="switchProfileTab('News')">All News</button>`
    }
        </div>
      </div>

      <div class="instNewsSplitGrid">
        <!-- Left Featured News Photo Card with Bottom Gradient Overlay & Slide Indicator Bars -->
        <div class="instNewsFeaturedWrap">
          <article class="instNewsFeaturedCard" onclick="openInstitutionNewsDetailModal('${inst.id}','${featured.id}')">
            <img src="${esc(featured.image)}" alt="${esc(featured.title)}" onerror="this.onerror=null;this.src='${svgFallback}'">
            <div class="instNewsFeaturedOverlay">
              <div class="instNewsMetaRow">
                <span class="instNewsBadge">${esc(featured.tag || 'NEWS')}</span>
                <span class="instNewsFeaturedDate">${esc(featured.fullDate)}</span>
              </div>
              <h3>${esc(featured.title)}</h3>
            </div>
          </article>

          <div class="instNewsSliderBars" role="tablist" aria-label="Featured News Slides">
            ${newsList.slice(0, 3).map((item, idx) => `
              <button
                type="button"
                class="instNewsSlideBar ${idx === safeIdx ? 'active' : ''}"
                title="${esc(item.title)}"
                onclick="setFeaturedInstitutionNews('${inst.id}', ${idx})"
              ></button>
            `).join('')}
          </div>
        </div>

        <!-- Right Stacked News Cards with Soft Blue Date Square -->
        <div class="instNewsSideList">
          ${sideItems.map((item, idx) => `
            <article
              class="instNewsSideCard ${item.id === featured.id ? 'activeStory' : ''}"
              onclick="setFeaturedInstitutionNews('${inst.id}', ${idx}); openInstitutionNewsDetailModal('${inst.id}','${item.id}')"
            >
              <div class="instNewsDateBox">
                <strong>${esc(item.dayMonth)}</strong>
                <span>${esc(item.year)}</span>
              </div>
              <div class="instNewsCardBody">
                <div class="instNewsTime">${esc(item.timeLabel)}</div>
                <h4>${esc(item.title)}</h4>
              </div>
            </article>
          `).join('')}
        </div>
      </div>

      ${showAllArchive && newsList.length > 3 ? `
        <div style="margin-top:20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px">
          ${newsList.slice(3).map(item => `
            <article class="instNewsSideCard" onclick="openInstitutionNewsDetailModal('${inst.id}','${item.id}')">
              <div class="instNewsDateBox">
                <strong>${esc(item.dayMonth)}</strong>
                <span>${esc(item.year)}</span>
              </div>
              <div class="instNewsCardBody">
                <div class="instNewsTime">${esc(item.timeLabel)}</div>
                <h4>${esc(item.title)}</h4>
              </div>
            </article>
          `).join('')}
        </div>
      ` : ''}
    </section>
  `;
}

function openInstitutionNewsDetailModal(instId, newsId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const newsList = ensureInstitutionNews(inst);
  const item = newsList.find(n => n.id === newsId) || newsList[0];
  if (!item) return;

  modal(`
    <div style="border-radius:14px;overflow:hidden;margin-bottom:16px;max-height:260px;background:#092c22;position:relative">
      <img src="${esc(item.image)}" alt="${esc(item.title)}" style="width:100%;height:240px;object-fit:cover;display:block" onerror="this.style.display='none'">
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
      <div style="display:flex;align-items:center;gap:8px">
        <span class="verifiedBadge">${esc(item.tag || 'NEWS')}</span>
        <span class="muted" style="font-size:12px;font-weight:700">📅 ${esc(item.fullDate)} · 🕒 ${esc(item.timeLabel)}</span>
      </div>
      <span class="muted" style="font-size:11.5px">${iconFor[inst.type] || '🏫'} ${esc(inst.name)}</span>
    </div>
    <h2 style="margin:0 0 10px;font-size:20px;line-height:1.35;color:var(--ink)">${esc(item.title)}</h2>
    <div style="font-size:11.5px;color:var(--green);font-weight:700;margin-bottom:14px">By ${esc(item.author || 'Campus Media Cell')}</div>
    <p style="font-size:13.5px;line-height:1.8;color:#2c463d;white-space:pre-line;margin:0">${esc(item.body || item.summary)}</p>
    <footer>
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
      <button class="button" type="button" onclick="notify('News link copied to clipboard!')">🔗 Share Story</button>
    </footer>
  `);
}

function openPostInstitutionNewsModal(instId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  modal(`
    <h2>Publish Campus News Story</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b> · Publish to Public Profile News Section</p>
    <form onsubmit="submitPostInstitutionNews(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field wide">
          <label>News Headline *</label>
          <input name="title" required placeholder="e.g. ${esc(inst.name)} organizes annual symposium on AI & Green Innovation">
        </div>
        <div class="field">
          <label>Day &amp; Month Badge *</label>
          <input name="dayMonth" value="25 Nov" required placeholder="e.g. 25 Nov">
        </div>
        <div class="field">
          <label>Year *</label>
          <input name="year" value="2026" required>
        </div>
        <div class="field">
          <label>Day &amp; Time Label *</label>
          <input name="timeLabel" value="Wednesday, 5:00 pm" required placeholder="e.g. Tuesday, 5:00 pm">
        </div>
        <div class="field">
          <label>Author / Department *</label>
          <input name="author" value="Campus Communications Office" required>
        </div>
        <div class="field wide">
          <label>Cover Photo URL (Optional)</label>
          <input name="image" value="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80">
        </div>
        <div class="field wide">
          <label>Full News Story *</label>
          <textarea name="body" rows="4" required placeholder="Write the full campus event or news article details..."></textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Publish News →</button>
      </footer>
    </form>
  `);
}

function submitPostInstitutionNews(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const newsList = ensureInstitutionNews(inst);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const dayMonth = (d.dayMonth || '25 Nov').trim();
  const year = (d.year || '2026').trim();

  const newStory = {
    id: uid('NEWS'),
    title: d.title.trim(),
    tag: 'NEWS',
    dayMonth,
    year,
    fullDate: `${dayMonth} ${year}`,
    timeLabel: (d.timeLabel || 'Wednesday, 5:00 pm').trim(),
    image: (d.image || '').trim() || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    author: (d.author || 'Campus Media Cell').trim(),
    summary: d.body.trim().slice(0, 160),
    body: d.body.trim()
  };

  newsList.unshift(newStory);
  profileFeaturedNewsIdx = 0;
  persist(`Published campus news "${newStory.title}" for ${inst.name}`);
  closeModal();
  refresh();
  notify('News story published to ' + inst.name + ' profile!');
}

// ==================== PUBLIC INSTITUTION HERO IMAGE CAROUSEL ====================

let profileHeroSlideIdx = 0;

function ensureInstitutionHeroSlides(inst) {
  if (!inst) return [];
  if (Array.isArray(inst.heroSlides) && inst.heroSlides.length) return inst.heroSlides;

  inst.heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Main Campus & Academic Plaza`
    },
    {
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Auditorium, Convocation & Student Assembly`
    },
    {
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Smart Classrooms & Digital Learning Labs`
    },
    {
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Central Library, Research & Resource Hub`
    }
  ];
  return inst.heroSlides;
}

function setProfileHeroSlide(instId, idx) {
  profileHeroSlideIdx = Number(idx) || 0;
  renderPublicProfile(instId);
}

function stepProfileHeroSlide(instId, delta) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  const slides = ensureInstitutionHeroSlides(inst);
  if (!slides.length) return;
  profileHeroSlideIdx = ((profileHeroSlideIdx + (Number(delta) || 1)) % slides.length + slides.length) % slides.length;
  renderPublicProfile(inst.id);
}

// ==================== MULTI-PAGE HTML ROUTER & CROSS-PAGE STATE SYNC ====================

const NAV_STATE_KEY = 'edubd_nav_state_v6';

const PAGE_HTML_FILES = {
  home: 'index.html',
  directory: 'institutions.html',
  courses: 'courses.html',
  profile: 'institution-profile.html',
  account: 'account.html',
  student: 'student-dashboard.html',
  teacher: 'teacher-dashboard.html',
  demo: 'admin-dashboard.html',
  login: 'login.html',
  register: 'register.html',
  'inst-setup': 'institution-setup.html'
};

function renderInstitutionSetupPage() {
  const root = $('instSetupContainer') || $('authPage');
  if (!root) return;
  ensureRegOnboardingState();
  const instProfile = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType] || INSTITUTION_ONBOARDING_PROFILES['University'];

  // If setup is complete (authMode === 'register-success' or regWizardStep === 5)
  if ((authMode === 'register-success' || regWizardStep === 5) && lastRegisteredUser) {
    const u = lastRegisteredUser;
    const createdInst = u.createdInstitutionId ? by(db.institutions, u.createdInstitutionId) : null;
    root.innerHTML = `
      <div class="instSetupStandaloneCard" style="text-align:center">
        <div style="font-size:46px;margin-bottom:6px">🎉</div>
        <span class="verifiedBadge">✓ Account &amp; Institution Setup Complete</span>
        <h2 class="authWelcomeTitle" style="margin:10px 0 4px">Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span>, ${esc(u.name)}!</h2>
        <p class="muted" style="margin-bottom:14px">Account ID: <b>${esc(u.id)}</b> · Contact: <b>${esc(u.phone || u.email)}</b></p>
        ${createdInst ? `
          <div class="panel" style="text-align:left;font-size:12.5px;line-height:1.85;margin:12px 0 18px;padding:16px 18px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--line)">
              <div class="regLogoPreviewBox" style="width:48px;height:48px;font-size:24px">
                ${createdInst.logoUrl ? `<img src="${esc(createdInst.logoUrl)}" alt="Logo">` : esc(createdInst.logoEmoji || iconFor[createdInst.type] || '🏫')}
              </div>
              <div>
                <b style="font-size:15px;color:var(--deep)">${esc(createdInst.name)}</b>
                <div class="muted">${esc(createdInst.type)} · <b>${esc(createdInst.subType || 'Verified Campus')}</b> · Code: ${esc(createdInst.eiin)}</div>
              </div>
            </div>
            <div><b>Categories:</b> ${(createdInst.categories || []).map(c => `<span class="instTag" style="margin:1px 3px 1px 0">${esc(c)}</span>`).join(' ') || 'General'}</div>
            <div><b>Groups / Faculties:</b> ${(createdInst.academicGroups || []).join(', ') || 'General'}</div>
            <div><b>Classes / Departments (${(createdInst.academicLevels || []).length}):</b> ${(createdInst.academicLevels || []).slice(0, 6).join(', ')}${(createdInst.academicLevels || []).length > 6 ? ' +' + ((createdInst.academicLevels || []).length - 6) + ' more' : ''}</div>
            <div><b>Configured Subjects / Courses (${(createdInst.academicSubjects || []).length}):</b> ${(createdInst.academicSubjects || []).slice(0, 6).join(', ')}${(createdInst.academicSubjects || []).length > 6 ? ' +' + ((createdInst.academicSubjects || []).length - 6) + ' more' : ''}</div>
          </div>
          <div class="btnrow" style="justify-content:center;gap:10px;flex-wrap:wrap">
            <button class="button" onclick="openPublicProfile('${createdInst.id}')">View Institution Profile →</button>
            <button class="button light" onclick="previewInstitutionInAdminDemo('${createdInst.id}')">Open Admin Dashboard ↗</button>
            <button class="button ghost" onclick="accountTab='Overview';openPersonalAccountDashboard()">My Account Hub</button>
          </div>
        ` : `
          <div class="btnrow" style="justify-content:center;gap:10px;margin-top:14px">
            <button class="button" onclick="accountTab='Overview';openPersonalAccountDashboard()">Open Personal Account →</button>
            <button class="button ghost" onclick="showPage('directory')">Browse Directory</button>
          </div>
        `}
      </div>
    `;
    return;
  }

  // Ensure step is between 2 and 4 on the Institution Setup page
  if (regWizardStep < 2 || regWizardStep > 4) regWizardStep = 2;

  const setupSteps = [
    [2, 'Type & Categories'],
    [3, 'About Institution'],
    [4, instProfile.step4BtnLabel || 'Academic Setup']
  ];

  let stepBodyHTML = '';

  if (regWizardStep === 2) {
    const allInstTypes = ['University', 'College', 'High School', 'School', 'Madrasah', 'Polytechnic', 'Training Center'];
    const openDrop = regDraft.openStep2Dropdown || '';
    const groupsPlaceholder = regDraft.instGroups.length
      ? `${regDraft.instGroups[0]}${regDraft.instGroups.length > 1 ? ' + ' + (regDraft.instGroups.length - 1) + ' more' : ''}`
      : 'Select groups or faculties...';
    const catsPlaceholder = regDraft.instCategories.length
      ? `${regDraft.instCategories[0]}${regDraft.instCategories.length > 1 ? ' + ' + (regDraft.instCategories.length - 1) + ' more' : ''}`
      : 'Select categories & campus features...';

    stepBodyHTML = `
      <form onsubmit="submitRegStep2Type(event)">
        <div class="authPassTwoCol">
          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Institution Type *</label>
            </div>
            <select class="regSelectDropdown" onchange="selectRegInstitutionType(this.value)" aria-label="Select Institution Type">
              ${allInstTypes.map(t => {
      const p = INSTITUTION_ONBOARDING_PROFILES[t];
      return `<option value="${esc(t)}" ${regDraft.instType === t ? 'selected' : ''}>${p.icon} ${esc(t)}</option>`;
    }).join('')}
            </select>
          </div>

          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>${esc(regDraft.instType)} Sub-Type *</label>
            </div>
            <select class="regSelectDropdown" onchange="selectRegInstSubType(this.selectedIndex)" aria-label="Select Sub-Type">
              ${instProfile.subTypes.map(st => `<option value="${esc(st)}" ${regDraft.instSubType === st ? 'selected' : ''}>${esc(st)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(instProfile.groupLabel)} *</label>
            <small>Select one or multiple</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop === 'groups' ? 'open' : ''}" onclick="toggleRegStep2Dropdown('groups')">
              <span class="regMultiTriggerText">${esc(groupsPlaceholder)}</span>
              <span class="regMultiTriggerCount">${regDraft.instGroups.length} Selected ▾</span>
            </button>
            ${openDrop === 'groups' ? `
              <div class="regMultiDropdownMenu">
                ${instProfile.groups.map((g, idx) => {
      const checked = regDraft.instGroups.includes(g);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegMultiItem('instGroups', ${idx}, 'groups')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(g)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>Multiple Categories &amp; Campus Features</label>
            <small>Select multiple</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop === 'categories' ? 'open' : ''}" onclick="toggleRegStep2Dropdown('categories')">
              <span class="regMultiTriggerText">${esc(catsPlaceholder)}</span>
              <span class="regMultiTriggerCount">${regDraft.instCategories.length} Selected ▾</span>
            </button>
            ${openDrop === 'categories' ? `
              <div class="regMultiDropdownMenu">
                ${instProfile.categories.map((cat, idx) => {
      const checked = regDraft.instCategories.includes(cat);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegMultiItem('instCategories', ${idx}, 'categories')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(cat)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regActionRow">
          <button type="button" class="regBackBtn" onclick="openAuth('register')">← Back</button>
          <button type="submit" class="authPillSubmit" style="flex:1;height:46px">Next: About Institution →</button>
        </div>
        <div class="regSkipLinkRow">
          <button type="button" class="regSkipLinkBtn" onclick="regDraft.skipInstitution=true;completePersonalAccountRegistration(event)">Skip institution setup (Personal Account only)</button>
        </div>
      </form>
    `;
  } else if (regWizardStep === 3) {
    const logoEmojis = ['🏫', '🏛️', '🎓', '🕌', '⚙️', '💻', '📘', '🔬'];
    stepBodyHTML = `
      <form onsubmit="submitRegStep3About(event)">
        <div class="regLogoUploadRow">
          <div class="regLogoPreviewBox">
            ${regDraft.instLogoUrl
        ? `<img src="${esc(regDraft.instLogoUrl)}" alt="Logo">`
        : `<span>${esc(regDraft.instLogoEmoji || instProfile.icon)}</span>`}
          </div>
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <b style="font-size:12.5px;color:var(--deep)">Institution Logo / Crest</b>
              <button type="button" class="table-button" onclick="simulateRegInstLogoUpload()">📤 Upload Logo Image</button>
            </div>
            <div class="regLogoEmojiStrip">
              ${logoEmojis.map(em => `
                <button type="button" class="regLogoEmojiBtn ${!regDraft.instLogoUrl && regDraft.instLogoEmoji === em ? 'active' : ''}" onclick="selectRegInstLogoEmoji('${em}')">${em}</button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(regDraft.instType)} Official Name *</label>
          </div>
          <input class="authModernInput" style="padding:11px 14px" name="createInstName" type="text" required value="${esc(regDraft.createInstName)}" placeholder="e.g. ${esc(instProfile.sampleName)}">
        </div>

        <div class="authPassTwoCol">
          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>${esc(instProfile.codeLabel)} *</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="instCode" type="text" required value="${esc(regDraft.instCode)}" placeholder="e.g. 108450 / REG-2026">
          </div>

          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Controlling Authority *</label>
            </div>
            <select class="regSelectDropdown" style="margin-bottom:0" name="instBoard">
              ${instProfile.boards.map(b => `<option ${regDraft.instBoard === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="authPassTwoCol">
          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Division / City *</label>
            </div>
            <select class="regSelectDropdown" style="margin-bottom:0" name="division">
              ${['Dhaka', 'Chattogram', 'Rajshahi', 'Sylhet', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'].map(d => `<option ${regDraft.division === d ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>

          <div class="regFieldGroup">
            <div class="regFieldLabelRow">
              <label>Campus Location / Address *</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="address" type="text" required value="${esc(regDraft.address)}" placeholder="Road, Area, District">
          </div>
        </div>

        <div class="authPassTwoCol">
          <div class="regFieldGroup" style="margin-bottom:4px">
            <div class="regFieldLabelRow">
              <label>Official Contact Phone *</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="instPhone" type="text" required value="${esc(regDraft.instPhone || regDraft.phone)}" placeholder="+880 17XXXXXXXX">
          </div>

          <div class="regFieldGroup" style="margin-bottom:4px">
            <div class="regFieldLabelRow">
              <label>Website or Official Email</label>
            </div>
            <input class="authModernInput" style="padding:11px 14px" name="instWebsite" type="text" value="${esc(regDraft.instWebsite)}" placeholder="www.campus.edu.bd">
          </div>
        </div>

        <div class="regActionRow">
          <button type="button" class="regBackBtn" onclick="regWizardStep=2;renderInstitutionSetupPage()">← Back</button>
          <button type="submit" class="authPillSubmit" style="flex:1;height:46px">Next: ${esc(instProfile.step4BtnLabel)} →</button>
        </div>
      </form>
    `;
  } else {
    const availableLevels = getAvailableLevelsForDraft();
    const availableSubjects = getAvailableSubjectsForDraft();
    const openDrop4 = regDraft.openStep4Dropdown || '';

    const groupsPlaceholder4 = regDraft.instGroups.length
      ? `${regDraft.instGroups[0]}${regDraft.instGroups.length > 1 ? ' + ' + (regDraft.instGroups.length - 1) + ' more' : ''}`
      : 'Select active groups / streams...';
    const levelsPlaceholder4 = regDraft.instLevels.length
      ? `${regDraft.instLevels[0]}${regDraft.instLevels.length > 1 ? ' + ' + (regDraft.instLevels.length - 1) + ' more' : ''}`
      : `Select ${instProfile.levelLabel.toLowerCase()}...`;
    const subjectsPlaceholder4 = regDraft.instSubjects.length
      ? `${regDraft.instSubjects[0]}${regDraft.instSubjects.length > 1 ? ' + ' + (regDraft.instSubjects.length - 1) + ' more' : ''}`
      : `Select ${instProfile.subjectLabel.toLowerCase()}...`;

    stepBodyHTML = `
      <form onsubmit="completePersonalAccountRegistration(event)">
        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>Active ${esc(instProfile.groupLabel)} *</label>
            <small>Filters available subjects</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop4 === 'step4Groups' ? 'open' : ''}" onclick="toggleRegStep4Dropdown('step4Groups')">
              <span class="regMultiTriggerText">${esc(groupsPlaceholder4)}</span>
              <span class="regMultiTriggerCount">${regDraft.instGroups.length} Selected ▾</span>
            </button>
            ${openDrop4 === 'step4Groups' ? `
              <div class="regMultiDropdownMenu">
                ${instProfile.groups.map((g, idx) => {
      const checked = regDraft.instGroups.includes(g);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegMultiItem('instGroups', ${idx}, 'groups', true)">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(g)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(instProfile.levelLabel)} *</label>
            <small>Multi-select dropdown</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop4 === 'step4Levels' ? 'open' : ''}" onclick="toggleRegStep4Dropdown('step4Levels')">
              <span class="regMultiTriggerText">${esc(levelsPlaceholder4)}</span>
              <span class="regMultiTriggerCount">${regDraft.instLevels.length} Selected ▾</span>
            </button>
            ${openDrop4 === 'step4Levels' ? `
              <div class="regMultiDropdownMenu">
                ${availableLevels.map((lvl, idx) => {
      const checked = regDraft.instLevels.includes(lvl);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegDynamicValue('instLevels', ${idx}, 'levels')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(lvl)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup">
          <div class="regFieldLabelRow">
            <label>${esc(instProfile.subjectLabel)} *</label>
            <small>Matched to selected groups</small>
          </div>
          <div class="regMultiDropdownWrap">
            <button type="button" class="regMultiDropdownTrigger ${openDrop4 === 'step4Subjects' ? 'open' : ''}" onclick="toggleRegStep4Dropdown('step4Subjects')">
              <span class="regMultiTriggerText">${esc(subjectsPlaceholder4)}</span>
              <span class="regMultiTriggerCount">${regDraft.instSubjects.length} Selected ▾</span>
            </button>
            ${openDrop4 === 'step4Subjects' ? `
              <div class="regMultiDropdownMenu">
                ${availableSubjects.map((sub, idx) => {
      const checked = regDraft.instSubjects.includes(sub);
      return `
                    <label class="regCheckItem ${checked ? 'checked' : ''}" onclick="event.preventDefault();toggleRegDynamicValue('instSubjects', ${idx}, 'subjects')">
                      <input type="checkbox" ${checked ? 'checked' : ''} tabindex="-1">
                      <span>${esc(sub)}</span>
                    </label>
                  `;
    }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="regFieldGroup" style="margin-bottom:6px">
          <div class="regFieldLabelRow">
            <label>Add Custom ${regDraft.instType === 'University' ? 'Department or Course' : 'Class, Batch or Subject'} (Optional)</label>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="customRegItemInput" class="authModernInput" style="padding:10px 13px;font-size:12.5px;flex:1" placeholder="Type custom name...">
            <button type="button" class="regBackBtn" style="height:40px;padding:0 13px;font-size:11.5px" onclick="addCustomRegLevelOrSubject('level')">+ ${regDraft.instType === 'University' ? 'Dept' : 'Class/Batch'}</button>
            <button type="button" class="regBackBtn" style="height:40px;padding:0 13px;font-size:11.5px" onclick="addCustomRegLevelOrSubject('subject')">+ Subject</button>
          </div>
        </div>

        <div class="regActionRow">
          <button type="button" class="regBackBtn" onclick="regWizardStep=3;renderInstitutionSetupPage()">← Back</button>
          <button type="submit" class="authPillSubmit" style="flex:1;height:46px">Complete &amp; Launch ${esc(regDraft.instType)} ✓</button>
        </div>
      </form>
    `;
  }

  root.innerHTML = `
    <div class="instSetupStandaloneCard">
      <div class="instSetupPageHeader">
        <div>
          <span class="eyebrow">✦ INSTITUTION ONBOARDING WORKSPACE</span>
          <h2>${instProfile.icon} Configure Your ${esc(regDraft.instType)}</h2>
          <p>Set up your institution classification, profile details, and academic structure on Education.bd.</p>
        </div>
        ${regDraft.name ? `<span class="verifiedBadge">👤 ${esc(regDraft.name)}</span>` : ''}
      </div>

      <div class="instSetupProgressPills">
        ${setupSteps.map(([sNum, sLabel], i) => `
          <div class="instSetupProgressPill ${regWizardStep === sNum ? 'active' : regWizardStep > sNum ? 'done' : ''}">
            <span class="pNum">${regWizardStep > sNum ? '✓' : i + 1}</span>
            <span>${esc(sLabel)}</span>
          </div>
        `).join('')}
      </div>

      ${stepBodyHTML}
    </div>
  `;
}

function isDedicatedMultiPageDocument() {
  return Boolean(document.body && typeof document.body.getAttribute === 'function' && document.body.getAttribute('data-page'));
}

function saveMultiPageNavState(extra = {}) {
  try {
    const state = {
      currentProfileId,
      currentProfileTab,
      accountTab,
      studentModule,
      teacherModule,
      authMode,
      regWizardStep,
      regInstType: regDraft?.instType || 'University',
      regDraft,
      ...extra
    };
    if (typeof sessionStorage !== 'undefined' && sessionStorage.setItem) {
      sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify(state));
    }
  } catch (e) { }
}

function loadMultiPageNavState() {
  try {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem) {
      const raw = sessionStorage.getItem(NAV_STATE_KEY);
      if (raw) return JSON.parse(raw);
    }
  } catch (e) { }
  return null;
}

const _spaChangePage = changePage;

changePage = function (next) {
  if (isDedicatedMultiPageDocument()) {
    const bodyPage = document.body.getAttribute('data-page');
    const bodyAuthMode = document.body.getAttribute('data-auth-mode') || '';

    let targetFileKey = next;
    if (next === 'auth') {
      targetFileKey = (authMode === 'register' || authMode === 'register-success') ? 'register' : 'login';
    }

    const currentFileKey = bodyPage === 'auth'
      ? (bodyAuthMode === 'register' ? 'register' : 'login')
      : bodyPage;

    if (targetFileKey !== currentFileKey && PAGE_HTML_FILES[targetFileKey]) {
      saveMultiPageNavState();
      if (window.location && typeof window.location.href === 'string') {
        let url = PAGE_HTML_FILES[targetFileKey];
        if (targetFileKey === 'profile' && currentProfileId) {
          url += `?id=${encodeURIComponent(currentProfileId)}&tab=${encodeURIComponent(currentProfileTab || 'Overview')}`;
        }
        window.location.href = url;
        return;
      }
    }
  }
  $('instSetupPage')?.classList.toggle('hidden', next !== 'inst-setup');
  _spaChangePage(next);
  if (next === 'inst-setup') {
    renderInstitutionSetupPage();
  }
};

openAuth = function (mode) {
  authMode = mode || 'login';
  if (authMode === 'register') regWizardStep = 1;
  saveMultiPageNavState({ authMode });
  renderAuth();
  changePage('auth');
};

openCreateInstitutionFlow = function (preselectedType) {
  if (preselectedType && INSTITUTION_ONBOARDING_PROFILES?.[preselectedType]) {
    selectRegInstitutionType(preselectedType);
  }
  const acc = getCurrentAccount();
  if (acc) {
    regDraft.name = acc.name;
    regDraft.email = acc.email;
    regDraft.phone = acc.phone;
    regWizardStep = 2;
    saveMultiPageNavState({ regWizardStep: 2, regInstType: regDraft.instType, regDraft });
    changePage('inst-setup');
    return;
  }
  authMode = 'register';
  regWizardStep = 1;
  saveMultiPageNavState({ authMode: 'register', regInstType: regDraft.instType, regDraft });
  renderAuth();
  changePage('auth');
};

openPublicProfile = function (instId, tabName) {
  currentProfileId = instId || currentProfileId || 'INST-101';
  currentProfileTab = tabName || 'Overview';
  profileCourseMode = 'All';
  saveMultiPageNavState({ currentProfileId, currentProfileTab });
  showPage('profile');
};

runHeroSearch = function () {
  const q = ($('heroSearchInput')?.value || '').trim();
  const t = $('heroSearchType')?.value || 'All';
  const loc = $('heroSearchLocation')?.value || 'All';
  saveMultiPageNavState({ dirSearch: q, dirType: t, dirLocation: loc });
  showPage('directory');
  if ($('dirSearch')) $('dirSearch').value = q;
  if ($('dirTypeFilter')) $('dirTypeFilter').value = t;
  if ($('dirLocationFilter')) $('dirLocationFilter').value = loc;
  renderDirectory();
};

filterDirectoryByType = function (type) {
  saveMultiPageNavState({ dirType: type, dirSearch: '', dirLocation: 'All' });
  showPage('directory');
  if ($('dirTypeFilter')) $('dirTypeFilter').value = type;
  renderDirectory();
};

function initMultiPageRoute() {
  if (!isDedicatedMultiPageDocument()) return;
  const bodyPage = document.body.getAttribute('data-page');
  const bodyAuthMode = document.body.getAttribute('data-auth-mode') || '';
  const saved = loadMultiPageNavState() || {};

  // Parse URL query parameters if available
  let params = null;
  try {
    if (window.location && window.location.search && typeof URLSearchParams !== 'undefined') {
      params = new URLSearchParams(window.location.search);
    }
  } catch (e) { }

  if (saved.regDraft && typeof saved.regDraft === 'object') {
    Object.assign(regDraft, saved.regDraft);
  }
  if (saved.regWizardStep) regWizardStep = saved.regWizardStep;
  if (saved.currentProfileId) currentProfileId = saved.currentProfileId;
  if (saved.currentProfileTab) currentProfileTab = saved.currentProfileTab;
  if (saved.accountTab) accountTab = saved.accountTab;
  if (saved.studentModule) studentModule = saved.studentModule;
  if (saved.teacherModule) teacherModule = saved.teacherModule;
  if (saved.regInstType && INSTITUTION_ONBOARDING_PROFILES?.[saved.regInstType]) {
    regDraft.instType = saved.regInstType;
  }

  if (params) {
    if (params.get('id')) currentProfileId = params.get('id');
    if (params.get('tab')) currentProfileTab = params.get('tab');
    if (params.get('type') && INSTITUTION_ONBOARDING_PROFILES?.[params.get('type')]) {
      selectRegInstitutionType(params.get('type'));
    }
  }

  if (bodyPage === 'inst-setup') {
    if (regWizardStep < 2) regWizardStep = 2;
    _spaChangePage('inst-setup');
    renderInstitutionSetupPage();
    return;
  }

  if (bodyPage === 'auth') {
    authMode = bodyAuthMode || saved.authMode || 'login';
    if (authMode === 'register') regWizardStep = 1;
    renderAuth();
    _spaChangePage('auth');
    return;
  }

  if (bodyPage === 'directory') {
    if (saved.dirSearch !== undefined && $('dirSearch')) $('dirSearch').value = saved.dirSearch;
    if (saved.dirType && $('dirTypeFilter')) $('dirTypeFilter').value = saved.dirType;
    if (saved.dirLocation && $('dirLocationFilter')) $('dirLocationFilter').value = saved.dirLocation;
    _spaChangePage('directory');
    return;
  }

  _spaChangePage(bodyPage);
}

initMultiPageRoute();
