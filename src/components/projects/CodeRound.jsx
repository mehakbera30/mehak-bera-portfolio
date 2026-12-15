import ProjectLayout from './ProjectLayout.jsx'

export const project = {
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
  repoUrl: 'https://github.com/mehakbera30/AI-Technical-Hiring-Plaform',
  videoUrl: '',

  coverImage: '',
  coverAlt: 'CodeRound system architecture diagram: Client to Queue to Worker to Docker',
  hasArchitectureDiagram: true,
  previewTags: ['Monaco Editor', 'Redis + BullMQ', 'Docker Sandbox'],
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
}

export default function CodeRound() {
  return <ProjectLayout project={project} />
}
