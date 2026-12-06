
export const PROFILE = {
  name: 'Mehak Bera',
  role: 'B.Tech CSE (Data Science) • Full-Stack Web & DSA',
  location: 'Ghaziabad, Uttar Pradesh',
  college: 'ABES Engineering College, Ghaziabad (AKTU)',
  cgpa: '8.2 / 10',
  gradYears: '2024 – 2028',
  email: 'beramehak0@gmail.com',
  resumeUrl: 'https://drive.google.com/file/d/1E1WJk_tiJiDhC0ytqwzrNY61poEJ7sW4/view',
  github: 'https://github.com/mehakbera30',
  githubHandle: '/mehakbera30',
  linkedin: 'https://www.linkedin.com/in/mehak-bera-203b36304/',
  leetcode: 'https://leetcode.com/u/ProofTonyStarkHasHeart/',
  leetcodeHandle: 'ProofTonyStarkHasHeart',
  codechefRating: '1403',
  codechefStars: '2★★ STARS',
  problemsSolved: '250+ Problems Solved',
};

export const PROJECTS = [
  // Project 1: WithUSync
  {
    slug: 'with-u-sync',
    status: 'Live Deployed',
    category: 'Full-Stack',
    isLive: true,
    title: 'WithUSync (CareConnect)',
    tagline: 'MERN Healthcare Management Portal',

    summary:
      'MERN-stack healthcare portal connecting patients and doctors across three roles—featuring appointment management, patient records, prescriptions, vitals, and Cloudinary report uploads.',

    liveUrl: 'https://with-u-sync.vercel.app',
    repoUrl: 'https://github.com/mehakbera30/With-u-Sync',
    healthUrl: 'https://with-u-sync.onrender.com/api/health',

    stack: [
      'React 19',
      'Vite',
      'React Router 7',
      'Tailwind CSS 4',
      'Node.js',
      'Express 5',
      'Mongoose 9',
      'MongoDB',
      'JWT + OTP',
      'Cloudinary',
    ],

    architecture: [
      {
        step: '1. Client (Vercel)',
        detail:
          'React 19, Vite, code-split React Router 7 routes, dedicated Patient/Doctor/Admin dashboards',
      },
      {
        step: '2. API & RBAC (Render)',
        detail:
          'Express 5, protect/authorize middleware, JWT + bcrypt + OTP, rate limits & escapeRegex',
      },
      {
        step: '3. Data & Files',
        detail:
          'MongoDB Atlas (8 Mongoose models), Cloudinary (5 MB PDF/JPG/PNG), SMTP/Twilio',
      },
    ],

    roles: [
      {
        role: 'Patient Portal',
        points: [
          'Book appointments, view upcoming/past visits & calendar view, and cancel',
          'Upload medical reports (PDF, JPG, PNG up to 5 MB) via Cloudinary',
          'Read prescriptions with medicine/dosage/frequency and track doctor-logged vitals',
        ],
      },
      {
        role: 'Doctor Workspace',
        points: [
          'Manage daily appointments (confirm, complete, cancel)',
          'Strict RBAC isolation: inspect records of assigned patients only',
          'Create/edit multi-medicine prescriptions and record BP, HR, sugar, SpO2 vitals',
        ],
      },
      {
        role: 'Admin Console',
        points: [
          'Platform statistics dashboard and global appointment/report oversight',
          'Add doctors or approve self-registered doctors',
          'Add, assign, and remove patients across doctors',
        ],
      },
    ],

    models: [
      'User',
      'Appointment',
      'Prescription',
      'Report',
      'Vital',
      'Notification',
      'Message',
      'Otp',
    ],

    note:
      'Backend runs on a free Render instance; the first request after inactivity can take 30–60s to wake up.',
  },

  // CHANGED: Project 2 - CodeRound
  // Replaced Cloud-Based Financial Cost Optimization
  {
    slug: 'coderound',
    status: 'In Development',
    category: 'AI & Systems',
    isLive: false,
    title: 'CodeRound – AI-Powered Technical Hiring Platform',
    tagline: 'Collaborative Coding & Intelligent Technical Assessments',

    summary:
      'A technical hiring platform featuring real-time collaborative coding, isolated code execution, automated test-case evaluation, and interactive interviewer-candidate sessions, with planned AI-assisted assessments.',

    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'Redis',
      'BullMQ',
      'Docker',
      'WebSockets',
      'Monaco Editor',
    ],

    architecture: [
      {
        step: '1. Collaborative Coding Environment',
        detail:
          'Real-time shared code editor enabling interviewers and candidates to collaborate during technical interviews.',
      },
      {
        step: '2. Code Execution Engine',
        detail:
          'Docker-based isolated execution environment supporting C++, Java, and Python with resource and execution time limits.',
      },
      {
        step: '3. Distributed Job Processing',
        detail:
          'Redis and BullMQ manage code submission queues and asynchronous execution through dedicated workers.',
      },
      {
        step: '4. Automated Code Evaluation',
        detail:
          'Evaluates code submissions against test cases and provides execution results, compiler diagnostics, and submission history.',
      },
      {
        step: '5. AI-Assisted Interview Intelligence',
        detail:
          'Planned AI integration for assessment generation, adaptive follow-up questions, code analysis, and structured candidate evaluation.',
      },
    ], // FIXED: Closed CodeRound architecture array

    roles: [],
    models: [],

    note:
      'An ongoing full-stack engineering project exploring distributed systems, secure code execution, real-time collaboration, and AI-powered technical hiring.',
  }, // FIXED: Closed CodeRound project object

  // FIXED: Project 3 - AidNexus is now a separate project
  {
    slug: 'aidnexus',
    status: 'Team Full-Stack Project',
    category: 'Full-Stack',
    isLive: false,
    title: 'AidNexus',
    tagline: 'Student Assistance Platform',

    summary:
      'Collaborative MERN-stack student assistance platform where I built the student module and connected frontend workflows to Express.js and MongoDB REST APIs.',

    stack: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'GitHub',
    ],

    architecture: [
      {
        step: '1. Student Module UI',
        detail:
          'Built responsive student-facing workflows and views in React.js',
      },
      {
        step: '2. Backend & REST APIs',
        detail:
          'Integrated Express.js routes and MongoDB persistence for student records and requests',
      },
      {
        step: '3. Team Collaboration',
        detail:
          'Coordinated API contracts, branching, and code reviews via Git & GitHub',
      },
    ],

    roles: [],
    models: [],

    note:
      'Academic team full-stack project focused on student assistance and clean API integration.',
  },
]; // FIXED: Properly closed PROJECTS array


// Technical Toolkit
export const TOOLKIT = [
  'React',
  'JavaScript',
  'Node.js',
  'Express',
  'MongoDB',
  'MySQL',
  'C++',
  'C',
  'Python',
  'HTML',
  'CSS',
  'Vite',
  'Git',
  'VS Code',
];


// Skill Groups
export const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    description:
      'Strong problem-solving in C++, C, Python, and modern JavaScript.',

    items: [
      'C++',
      'C',
      'Python',
      'JavaScript',
    ],

    highlight: true,
  },
  {
    title: 'Frontend Development',
    description:
      'Responsive interfaces, code-split routing, and component architecture.',

    items: [
      'React',
      'Vite',
      'HTML',
      'CSS',
      'Tailwind CSS 4',
      'React Router 7',
    ],
  },
  {
    title: 'Backend & Databases',
    description:
      'REST APIs, role-based access middleware, and relational + NoSQL databases.',

    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'MongoDB',
      'MySQL',
      'JWT + OTP',
      'Cloudinary',
    ],
  },
  {
    title: 'Tools & Core Concepts',
    description:
      'Daily DSA practice (250+ problems solved) and full-stack engineering tooling.',

    items: [
      'Git',
      'GitHub',
      'VS Code',
      'AWS',
      'Data Structures & Algorithms',
    ],
  },
];


// Education History
export const EDUCATION_HISTORY = [
  {
    degree:
      'Bachelor of Technology (B.Tech) in Computer Science & Engineering (Data Science)',

    institution:
      'ABES Engineering College, Ghaziabad (AKTU)',

    location: 'Ghaziabad, Uttar Pradesh',
    period: '2024 – 2028',
    score: 'CGPA: 8.2 / 10',

    coursework:
      'Data Structures & Algorithms, Database Management Systems (DBMS), Object-Oriented Programming, Operating Systems, Computer Networks, Full-Stack Web Development.',
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Everest Public School',
    location: 'Ghaziabad, Uttar Pradesh',
    period: '2023',
    score: '83.6%',

    coursework:
      'Physics, Chemistry, Mathematics, Computer Science.',
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'Everest Public School',
    location: 'Ghaziabad, Uttar Pradesh',
    period: '2021',
    score: '91.8%',

    coursework:
      'Mathematics, Science, Foundation IT & Core Academics.',
  },
];


// Achievements and Certifications
export const ACHIEVEMENTS = [
  {
    tag: 'VIRTUAL INTERNSHIP',

    title:
      'IBM & PBEL Virtual Internship — Web Development',

    description:
      'Completed virtual internships in Web Development through IBM and PBEL, applying responsive frontend and full-stack web architecture concepts.',

    footerLeft: 'Certification: Web Development',
    footerRight: '',
    link: '',
  },
  {
    tag: 'CERTIFICATIONS & TRAINING',

    title:
      'Apna College • FutureSkills Prime • GUVI / HCL',

    description:
      'Certified in Data Structures & Algorithms (Apna College), Frontend Development (Apna College), Backend Development (FutureSkills Prime), and Python Programming (GUVI / HCL).',

    footerLeft: '4 Verified Training Tracks',
    footerRight: '',
    link: '',
  },
  {
    tag: 'PROBLEM SOLVING',

    title: 'LeetCode (EDITH)',

    description:
      'Solved 250+ coding problems across platforms while actively practicing Data Structures and Algorithms using C++ with daily consistency.',

    footerLeft: '🏆 200 Days of Code • 250+ Solved',
    footerRight: 'View profile',

    link:
      'https://leetcode.com/u/ProofTonyStarkHasHeart/',
  },
  {
    tag: 'COMPETITIVE PROGRAMMING',

    title: 'CodeChef — 1403 Rating',

    description:
      'Enhancing logical thinking through timed competitive programming—improving coding speed, accuracy, and edge-case handling.',

    footerLeft: '🏆 100 Days Streak * 2★★ STARS (1403)',
    footerRight: 'View profile',

    link: 'https://www.codechef.com/users/mehakbera05',

    highlight: true,
  },
];
