import ProjectLayout from './ProjectLayout.jsx'

export const project = {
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

  featured: true,
  coverImage: '/images/projects/with-u-sync/home.png',
  coverAlt: 'WithUSync landing page and patient sign-up options',
  screenshots: [
    { src: '/images/projects/with-u-sync/home.png', caption: 'WithUSync landing page and patient sign-up options' },
    { src: '/images/projects/with-u-sync/about.png', caption: 'Overview of portal services and patient privacy' },
  ],
  previewTags: ['Patient Dashboard', 'Doctor Workspace', 'Admin Console'],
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
}

export default function WithUSync() {
  return <ProjectLayout project={project} />
}
