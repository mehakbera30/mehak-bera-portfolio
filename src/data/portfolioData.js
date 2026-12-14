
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
    title: 'WithUSync',
    tagline: 'MERN Healthcare Management Portal',
    myRole: 'Solo project: designed, built, and deployed the full stack.',

    summary:
      'MERN-stack healthcare portal connecting patients, doctors, and admins across three role-scoped dashboards with appointments, prescriptions, vitals, and Cloudinary report uploads.',

    liveUrl: 'https://with-u-sync.vercel.app',
    repoUrl: 'https://github.com/mehakbera30/With-u-Sync',
    healthUrl: 'https://with-u-sync.onrender.com/api/health',
    videoUrl: '',
    wakeUpWarning: 'First load may take up to 60s while the free Render server wakes up.',

    // Optional: add test Patient/Doctor credentials here when ready for recruiters
    demoLogin: {
      note: 'Want to explore without registering? Use the test credentials below or sign up with OTP.',
      accounts: [
        // Example once created on your live app:
        // { role: 'Patient', email: 'patient.demo@example.com', password: 'DemoPassword123' },
        // { role: 'Doctor', email: 'doctor.demo@example.com', password: 'DemoPassword123' },
      ],
    },

    // Drop real screenshots in public/images/projects/ and set src paths below
    coverImage: '',
    coverAlt: 'WithUSync patient and doctor healthcare dashboard preview',
    previewTags: ['Patient Dashboard', 'Doctor Workspace', 'Admin Console'],
    screenshots: [
      {
        src: '',
        caption: "Doctor dashboard: today's appointments and patient queue",
        placeholderHint: 'public/images/projects/withusync-doctor-dashboard.png',
      },
      {
        src: '',
        caption: 'Patient portal: appointment booking and calendar view',
        placeholderHint: 'public/images/projects/withusync-patient-portal.png',
      },
      {
        src: '',
        caption: 'Prescription form with multiple medicines, dosage, and vitals',
        placeholderHint: 'public/images/projects/withusync-prescription-form.png',
      },
      {
        src: '',
        caption: 'Admin console: platform statistics and doctor approval workflow',
        placeholderHint: 'public/images/projects/withusync-admin-stats.png',
      },
    ],
    demoVideo: {
      src: '',
      caption: '20–30s walkthrough: booking an appointment as a patient and seeing it appear on the doctor dashboard',
      placeholderHint: 'public/images/projects/withusync-flow.mp4 or .gif',
    },

    highlights: [
      '3 separate dashboards (Patient, Doctor, Admin) with strict role-based access control',
      'Secure authentication using JWT, bcrypt, and OTP verification, plus rate limiting',
      'Medical report uploads (PDF, JPG, PNG up to 5 MB) stored on Cloudinary',
      '8 Mongoose models covering appointments, prescriptions, vitals, and notifications',
    ],

    challenge: {
      problem:
        "Doctors should only inspect their own assigned patients' records, so a plain login check wasn't enough.",
      solution:
        'Added protect/authorize RBAC middleware and verified doctor-patient assignment before every sensitive route.',
      learning:
        'Authentication (who you are) and authorization (what records you can access) are separate problems that must both be enforced.',
    },

    // 5 concise tags displayed on cards
    stack: ['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Cloudinary'],
    stackGroups: [
      {
        label: 'Frontend',
        items: ['React 19', 'Vite', 'React Router 7', 'Tailwind CSS 4'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Express 5', 'Mongoose 9', 'MongoDB', 'JWT + OTP'],
      },
      {
        label: 'Services & Hosting',
        items: ['Cloudinary', 'Vercel', 'Render', 'SMTP / Twilio'],
      },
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

  // Project 2: CodeRound
  {
    slug: 'coderound',
    status: 'In Development',
    category: 'AI & Systems',
    isLive: false,
    title: 'CodeRound',
    tagline: 'AI-Powered Technical Hiring Platform',
    myRole:
      'Solo, in progress: built the collaborative Monaco editor, Redis + BullMQ job queue, and Docker execution engine.',

    summary:
      'Technical hiring platform featuring a real-time collaborative code editor, isolated Docker code execution, and automated test-case evaluation—with AI-assisted assessments planned next.',

    liveUrl: '',
    // Add your CodeRound GitHub URL when published
    repoUrl: '',
    videoUrl: '',

    coverImage: '',
    coverAlt: 'CodeRound system architecture diagram: Client to Queue to Worker to Docker',
    hasArchitectureDiagram: true,
    previewTags: ['Monaco Editor', 'Redis + BullMQ', 'Docker Sandbox'],
    screenshots: [
      {
        src: '',
        caption: 'Collaborative Monaco code editor with real-time WebSocket sync',
        placeholderHint: 'public/images/projects/coderound-editor.png',
      },
      {
        src: '',
        caption: 'Automated test-case evaluation, compiler output, and execution metrics',
        placeholderHint: 'public/images/projects/coderound-results.png',
      },
    ],

    highlights: [
      'Runs user code in isolated Docker containers with strict time and memory limits',
      'Supports C++, Java, and Python with automated test-case evaluation',
      'Asynchronous job queue powered by Redis + BullMQ and dedicated workers',
    ],

    roadmap: {
      done: [
        'Real-time collaborative code editor (Monaco Editor + WebSockets)',
        'Isolated Docker execution for C++, Java, and Python with time & memory caps',
        'Distributed submission queue using Redis + BullMQ execution workers',
        'Automated test-case evaluation with compiler diagnostics & submission history',
      ],
      next: [
        'AI-assisted problem and assessment generation',
        'Adaptive interview follow-up questions',
        'AI code analysis and structured candidate evaluation reports',
      ],
    },

    challenge: {
      problem:
        'Running untrusted candidate code directly on the application server risks infinite loops, crashes, or resource exhaustion.',
      solution:
        'Decoupled submissions through a Redis + BullMQ job queue and executed C++, Java, and Python inside isolated Docker containers with CPU, memory, and timeout limits.',
      learning:
        'Asynchronous job queuing paired with container isolation keeps the live interview session responsive and protects the host environment.',
    },

    stack: ['React', 'TypeScript', 'Node.js', 'Redis', 'Docker'],
    stackGroups: [
      {
        label: 'Frontend',
        items: ['React', 'TypeScript', 'Monaco Editor'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'MongoDB', 'WebSockets'],
      },
      {
        label: 'Services & Execution',
        items: ['Redis', 'BullMQ', 'Docker'],
      },
    ],

    architecture: [
      {
        step: '1. Collaborative Coding Environment',
        detail:
          'Real-time shared Monaco editor over WebSockets enabling interviewers and candidates to code together.',
      },
      {
        step: '2. Distributed Job Queue (Redis + BullMQ)',
        detail:
          'Queues code submissions asynchronously and dispatches jobs to dedicated execution workers.',
      },
      {
        step: '3. Isolated Docker Execution Engine',
        detail:
          'Runs C++, Java, and Python inside sandboxed containers with execution time and memory limits.',
      },
      {
        step: '4. Automated Test-Case Evaluation',
        detail:
          'Checks outputs against test cases and returns pass/fail status, compiler diagnostics, and runtime.',
      },
    ],

    roles: [],
    models: [],

    note:
      'In Development: core collaborative editor, Redis + BullMQ queue, and Docker execution engine are built; AI-assisted evaluation features are planned next.',
  },

  // Project 3: AidNexus
  {
    slug: 'aidnexus',
    status: 'Team Full-Stack Project',
    category: 'Full-Stack',
    isLive: false,
    title: 'AidNexus',
    tagline: 'Student Assistance Platform',
    // Update with exact team size & page/route counts when ready
    myRole:
      'Team project: built the student module (React UI + connected it to Express/MongoDB REST APIs).',

    summary:
      'Collaborative MERN-stack student assistance platform where I built the student module and connected frontend workflows to Express.js and MongoDB REST APIs.',

    liveUrl: '',
    // Add your AidNexus GitHub repository URL here
    repoUrl: '',
    videoUrl: '',

    coverImage: '',
    coverAlt: 'AidNexus student assistance module preview',
    previewTags: ['Student Module UI', 'Express REST APIs', 'MongoDB'],
    screenshots: [
      {
        src: '',
        caption: 'Student module dashboard and assistance request overview',
        placeholderHint: 'public/images/projects/aidnexus-student-dashboard.png',
      },
      {
        src: '',
        caption: 'Student request submission workflow connected to Express/MongoDB APIs',
        placeholderHint: 'public/images/projects/aidnexus-request-form.png',
      },
    ],

    highlights: [
      'Built the student-facing module UI in React.js as part of a collaborative team',
      'Connected student workflows to Express.js and MongoDB REST APIs',
      'Coordinated API payload contracts, Git branching, and PR reviews on GitHub',
    ],

    challenge: {
      problem:
        'Frontend student views and backend API routes were developed in parallel by teammates, creating integration risks when payload shapes changed.',
      solution:
        'Agreed on REST endpoint paths and JSON request/response schemas early, then verified each integration via GitHub branches and pull requests.',
      learning:
        'Clear, shared API contracts and consistent error formats prevent integration bottlenecks in team projects.',
    },

    stack: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    stackGroups: [
      {
        label: 'Frontend',
        items: ['React.js', 'JavaScript'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      },
      {
        label: 'Collaboration',
        items: ['Git', 'GitHub'],
      },
    ],

    architecture: [
      {
        step: '1. Student Module UI',
        detail: 'Built responsive student-facing workflows and views in React.js',
      },
      {
        step: '2. Backend & REST APIs',
        detail: 'Integrated Express.js routes and MongoDB persistence for student records and requests',
      },
      {
        step: '3. Team Collaboration',
        detail: 'Coordinated API contracts, branching, and code reviews via Git & GitHub',
      },
    ],

    roles: [],
    models: [],

    note:
      'Academic team full-stack project focused on student assistance and clean API integration.',
  },
];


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
