import ProjectLayout from './ProjectLayout.jsx'

export const project = {
  slug: 'aidnexus',
  status: 'Team Full-Stack Project',
  category: 'Full-Stack',
  isLive: false,
  title: 'AidNexus',
  tagline: 'Student Assistance Platform',
  myRole:
    'Team project: built the student module (React UI + connected it to Express/MongoDB REST APIs).',

  summary:
    'Collaborative MERN-stack student assistance platform where I built the student module and connected frontend workflows to Express.js and MongoDB REST APIs.',

  liveUrl: '',
  repoUrl: '',
  videoUrl: '',

  coverImage: '',
  coverAlt: 'AidNexus student assistance module preview',
  previewTags: ['Student Module UI', 'Express REST APIs', 'MongoDB'],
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
}

export default function AidNexus() {
  return <ProjectLayout project={project} />
}
