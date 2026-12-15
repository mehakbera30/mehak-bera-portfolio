import ProjectLayout from './ProjectLayout.jsx'

export const project = {
  slug: 'flowstudio',
  status: 'Live Deployed',
  category: 'Full-Stack',
  isLive: true,
  title: 'FlowStudio',
  tagline: 'Visual Data Workflow & Impact Analysis Platform',
  myRole:
    'Solo project: designed and developed the visual workflow editor, data processing engine, impact analysis system, and backend APIs.',

  summary:
    'A visual data workflow platform that enables users to build node-based processing pipelines, transform datasets, simulate business rule changes, compare outcomes, and trace individual records through interactive workflows.',

  liveUrl: 'https://flow-studio-data.vercel.app/',
  repoUrl: 'https://github.com/mehakbera30/FlowStudio',
  healthUrl: '',
  videoUrl: '',
  wakeUpWarning: '',

  featured: true,
  coverImage: '/images/projects/flowstudio/editor.webp',
  coverAlt: 'FlowStudio visual workflow editor with connected processing nodes',

  screenshots: [
    {
      src: '/images/projects/flowstudio/editor.webp',
      caption: 'Interactive drag-and-drop workflow editor',
    },
    {
      src: '/images/projects/flowstudio/impact.webp',
      caption: 'Side-by-side business rule impact analysis',
    },
    {
      src: '/images/projects/flowstudio/trace.webp',
      caption: 'Record-level execution tracing and decision analysis',
    },
    {
      src: '/images/projects/flowstudio/run.webp',
      caption: 'Workflow execution results and data inspection',
    },
    {
      src: '/images/projects/flowstudio/templates.webp',
      caption: 'Reusable workflow templates for data processing',
    },
  ],

  previewTags: [
    'Visual Workflow Editor',
    'Impact Analysis',
    'Record-Level Tracing',
  ],

  highlights: [
    'Interactive node-based workflow editor built with React Flow supporting drag-and-drop pipeline creation',
    'What-if analysis engine that compares business rule changes across identical datasets',
    'Record-level execution tracing to explain individual decisions and branch changes',
    'Multi-format data processing with CSV, JSON, and Excel import and export support',
    'Password-protected local workspaces using IndexedDB and Web Crypto API',
    'Backend support for authentication, workflow versioning, execution history, and reports',
    'Reduced initial JavaScript bundle size by 57.9% through lazy loading and code splitting',
    '55 automated tests passed covering workflow execution, impact analysis, file handling, encryption, and SQLite APIs',
  ],

  challenge: {
    problem:
      'Changing a business rule can significantly affect thousands of records and aggregate results. Users need to understand which records changed, why they changed, and how those changes affected the final outcome before applying a new rule.',

    solution:
      'Built a graph-based workflow execution engine that evaluates two versions of a rule against the same dataset, compares aggregate results, identifies affected records, and provides record-level execution traces through individual workflow nodes.',

    learning:
      'Learned how to separate visual graph representation from execution logic, maintain consistent data transformations, optimize React rendering, and design explainable data processing systems.',
  },

  stack: [
    "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "React Flow",
  "Vite",
  "IndexedDB",
  "Web Crypto API",
  "JWT",
  "Papa Parse",
  "Nodemailer",
  "CSS3"
  ],

  stackGroups: [
    {
      label: 'Frontend',
      items: [
        'React 19',
        'JavaScript ES6+',
        'Vite 7',
        'HTML5',
        'CSS3',
        'Lucide React',
      ],
    },
    {
      label: 'Workflow & Visualization',
      items: [
        'React Flow',
        '@xyflow/react',
        'Graph-Based Execution',
        'Rule Evaluation Engine',
        'Impact Analysis',
        'Record-Level Tracing',
      ],
    },
    {
      label: 'Backend & APIs',
      items: [
        'Node.js',
        'Express 5',
        'REST APIs',
        'MongoDB Native Driver',
        'Nodemailer',
        'SMTP',
      ],
    },
    {
      label: 'Database & Storage',
      items: [
        'MongoDB',
        'IndexedDB',
        'SQLite',
        'Cloudflare D1 (Alternative)',
      ],
    },
    {
      label: 'Authentication & Security',
      items: [
        'JWT',
        'bcryptjs',
        'Cookie-Based Authentication',
        'Web Crypto API',
        'Express Rate Limit',
        'Email Verification',
      ],
    },
    {
      label: 'Data Processing & Export',
      items: [
        'Papa Parse',
        'read-excel-file',
        'write-excel-file',
        'CSV',
        'JSON',
        'XLSX',
        'Python Code Export',
      ],
    },
    {
      label: 'Testing & Performance',
      items: [
        'Node.js Test Runner',
        'Unit Testing',
        'Integration Testing',
        'Lazy Loading',
        'Code Splitting',
      ],
    },
    {
      label: 'Deployment & Tooling',
      items: [
        'Vercel',
        'Cloudflare Workers (Alternative)',
        'Git',
        'GitHub',
        'npm',
      ],
    },
  ],

  architecture: [
    {
      step: '1. Visual Workflow Editor',
      detail:
        'React 19 and React Flow provide an interactive canvas for creating, connecting, and configuring input, rule, calculation, and export nodes.',
    },
    {
      step: '2. Data Processing Layer',
      detail:
        'Papa Parse and Excel processing libraries convert uploaded CSV, JSON, and XLSX datasets into structured records for workflow execution.',
    },
    {
      step: '3. Workflow Execution Engine',
      detail:
        'A JavaScript-based graph execution engine processes connected nodes, evaluates conditional rules, performs calculations, and routes records through workflow branches.',
    },
    {
      step: '4. Impact Analysis Engine',
      detail:
        'Evaluates different rule configurations against identical input records, compares aggregate metrics, and identifies records affected by each change.',
    },
    {
      step: '5. Authentication & Backend',
      detail:
        'Node.js and Express APIs support user authentication, JWT-based sessions, password hashing, email verification, and workflow management.',
    },
    {
      step: '6. Persistence & Storage',
      detail:
        'IndexedDB and Web Crypto support encrypted local workspaces, while the standalone MongoDB backend supports cloud workflow versions, execution history, and reports.',
    },
    {
      step: '7. Export & Reporting',
      detail:
        'Generates downloadable CSV, JSON, and XLSX results, reusable workflow configurations, and Python code exports.',
    },
  ],

  roles: [
    {
      role: 'Workflow Builder',
      points: [
        'Create interactive data processing pipelines using drag-and-drop nodes',
        'Connect input, conditional rule, calculation, and export nodes',
        'Configure business rules and mathematical transformations',
        'Start from reusable templates or build workflows from scratch',
      ],
    },
    {
      role: 'Data Analysis',
      points: [
        'Import and process CSV, JSON, and Excel datasets',
        'Execute workflows and inspect transformed records',
        'Apply conditional filtering and mathematical calculations',
        'Export processed datasets in multiple file formats',
      ],
    },
    {
      role: 'Impact Simulation',
      points: [
        'Compare two versions of a business rule against the same dataset',
        'Preview changes in eligible records and aggregate values',
        'Identify records that moved between workflow branches',
        'Evaluate potential outcomes before applying rule changes',
      ],
    },
    {
      role: 'Execution & Debugging',
      points: [
        'Trace individual records through connected workflow nodes',
        'Inspect intermediate processing results',
        'Understand why records satisfy or fail specific conditions',
        'Investigate boundary cases and unexpected outcomes',
      ],
    },
    {
      role: 'Workspace Management',
      points: [
        'Save and reopen password-protected local workspaces',
        'Import and export reusable workflow configurations',
        'Manage workflow versions and execution history through the backend',
        'Generate reports and export workflow logic as Python code',
      ],
    },
  ],

  models: [],

  note:
    'Try the Discount Impact template and change the threshold from 5,000 to 3,000. The eligible orders increase from 4 to 7, while the estimated discount increases from ₹2,860 to ₹4,000. Use Record Tracing to understand exactly why each order changed branches.',
}

export default function FlowStudio() {
  return <ProjectLayout project={project} />
}