
import ProjectLayout from './ProjectLayout.jsx'

export const project = {
  slug: 'branchforge',
  status: 'Live Deployed',
  category: 'Full-Stack',
  isLive: true,
  featured: true,

  title: 'BranchForge',
  tagline: 'Distributed Version Control System & Code Collaboration Platform',

  myRole:
    'Solo project: designed and developed the custom version control engine, CLI, synchronization protocol, backend API, and collaborative developer workspace.',

  summary:
    'A Git-inspired distributed version control platform built from first principles. Developers can manage repositories locally using a custom CLI, synchronize changes with remote repositories, collaborate through pull requests, resolve merge conflicts, and explore internal engine execution through ForgeLens.',

  liveUrl: 'https://branchforge-lime.vercel.app/',
  repoUrl: 'https://github.com/mehakbera30/BranchForge',
  healthUrl: 'https://branchforge-api-mehakbera30.onrender.com/api/ready',
  videoUrl: '',

  coverImage: '/images/projects/branchforge/workbench.png',
  coverAlt:
    'BranchForge developer workspace displaying repository files, commit history, and code differences',

  screenshots: [
    {
      src: '/images/projects/branchforge/workbench.png',
      caption:
        'Repository workbench with file explorer, commit history, and code diff inspection',
    },
    {
      src: '/images/projects/branchforge/graph.png',
      caption:
        'Interactive commit graph showing repository history and connected commits',
    },
    {
      src: '/images/projects/branchforge/review.png',
      caption:
        'Pull request review interface with code changes and merge controls',
    },
    {
      src: '/images/projects/branchforge/merge.png',
      caption:
        'Merged feature branch and commit history visualization',
    },
    {
      src: '/images/projects/branchforge/conflict.png',
      caption:
        'Merge conflict detection when independent changes affect the same file',
    },
    {
      src: '/images/projects/branchforge/resolved.png',
      caption:
        'Browser-based conflict resolution with validated changes ready to merge',
    },
    {
      src: '/images/projects/branchforge/architecture.png',
      caption:
        'BranchForge architecture connecting local repositories, CLI, synchronization, and hosted workspace',
    },
    {
      src: '/images/projects/branchforge/docs.png',
      caption:
        'Integrated documentation and getting-started guide',
    },
  ],

  previewTags: [
    'Distributed VCS',
    'Custom CLI',
    'ForgeLens',
    'Git-Inspired Engine',
    'Live Deployment',
  ],

  highlights: [
    'Built a custom version control engine supporting repository initialization, staging, commits, branching, checkout, merging, and integrity verification.',
    'Implemented SHA-256 content-addressable object storage with Zlib compression, deduplication, and atomic filesystem writes.',
    'Developed custom Myers and LCS diff algorithms with three-way merging and merge conflict detection.',
    'Implemented remote synchronization supporting push, fetch, and clone with resumable transfers and non-fast-forward protection.',
    'Created an interactive commit graph, Repository Time Machine, and ForgeLens engine execution visualizer.',
    'Built collaborative pull requests with inline code reviews, conflict resolution, and branch protection.',
    'Implemented authentication, email verification, JWT-based sessions, role-based access control, and personal access tokens.',
    'Added repository recovery mechanisms using operation locks, transaction journals, and integrity verification.',
    'Developed contribution heatmaps, repository statistics, activity tracking, and storage analytics.',
  ],

  challenge: {
    problem:
      'Building a distributed version control system requires maintaining consistent repository history across multiple developers while preventing data loss, duplicate storage, conflicting updates, and repository corruption during interrupted operations.',

    solution:
      'Implemented an immutable content-addressable object store using SHA-256 hashing and Zlib compression. Represented commit history as a Directed Acyclic Graph, introduced compare-and-swap reference updates, and developed three-way merging, resumable synchronization, and operation journaling to handle concurrent changes and interrupted operations.',

    learning:
      'Building version control from first principles helped me understand how graph traversal, hashing, filesystem operations, concurrency control, and distributed synchronization work together. I also learned why immutable objects, atomic reference updates, and recovery mechanisms are essential for maintaining repository integrity.',
  },

  stack: [
    'React 19',
    'JavaScript',
    'Node.js',
    'Express 5',
    'MongoDB',
    'Vite',
    'Docker',
  ],

  stackGroups: [
    {
      label: 'Frontend',
      items: [
        'React 19',
        'JavaScript ES6+',
        'Vite',
        'CSS',
        'Server-Sent Events',
      ],
    },
    {
      label: 'Backend',
      items: [
        'Node.js',
        'Express 5',
        'MongoDB',
        'Mongoose 9',
        'REST APIs',
        'Nodemailer',
      ],
    },
    {
      label: 'Version Control Engine',
      items: [
        'Custom CLI',
        'Node.js File System',
        'SHA-256',
        'Zlib Compression',
        'Content-Addressable Storage',
        'Atomic Writes',
      ],
    },
    {
      label: 'Algorithms & Data Structures',
      items: [
        'Directed Acyclic Graph',
        'Merkle Trees',
        'Myers Diff',
        'Longest Common Subsequence',
        'Lowest Common Ancestor',
        'Three-Way Merge',
        'Graph Traversal',
        'Hashing',
      ],
    },
    {
      label: 'Distributed Systems',
      items: [
        'Remote Synchronization',
        'Resumable Transfers',
        'Compare-And-Swap',
        'Concurrency Control',
        'Operation Journaling',
        'Repository Recovery',
      ],
    },
    {
      label: 'Authentication & Security',
      items: [
        'JWT',
        'Bcrypt',
        'Email Verification',
        'RBAC',
        'Personal Access Tokens',
        'Rate Limiting',
        'Helmet',
      ],
    },
    {
      label: 'Testing & DevOps',
      items: [
        'Vitest',
        'Playwright',
        'Supertest',
        'Docker',
        'Docker Compose',
        'npm Workspaces',
        'GitHub Actions',
      ],
    },
  ],

  architecture: [
    {
      step: '1. Custom CLI & Local Repository',
      detail:
        'The forge CLI processes developer commands and interacts with the custom repository engine. Repository metadata, staging indexes, references, and versioned objects are maintained inside the .forge directory.',
    },
    {
      step: '2. Content-Addressable Storage',
      detail:
        'File contents are converted into blob objects, hashed using SHA-256, and compressed using Zlib. Tree objects represent directory snapshots, while commit objects connect snapshots to their parent history. Identical objects are reused to reduce duplicate storage.',
    },
    {
      step: '3. Branching, Diff & Merge Engine',
      detail:
        'Branches maintain references to commits within a Directed Acyclic Graph. Myers and LCS algorithms calculate file differences, while common-ancestor traversal and three-way merging combine independent changes and identify conflicting edits.',
    },
    {
      step: '4. Distributed Synchronization',
      detail:
        'The synchronization protocol identifies missing repository objects and transfers them through HTTP APIs in batches. Transfer sessions support interrupted uploads, while compare-and-swap checks prevent stale reference updates.',
    },
    {
      step: '5. Backend API & Repository Hosting',
      detail:
        'Node.js and Express handle authentication, repository management, permissions, pull requests, and synchronization. MongoDB stores application metadata, while a dedicated filesystem object store maintains versioned repository content.',
    },
    {
      step: '6. Developer Workspace & ForgeLens',
      detail:
        'The React and Vite frontend provides repository browsing, commit visualization, pull request reviews, contribution analytics, and conflict resolution. ForgeLens consumes recorded execution events to explain internal repository operations step by step.',
    },
  ],

  roles: [
    {
      role: 'Developer & CLI',
      points: [
        'Initialize repositories and manage files using the custom forge CLI.',
        'Stage changes, create commits, and inspect repository history.',
        'Create branches, switch between snapshots, and merge changes.',
        'Push, fetch, and clone repositories through the remote synchronization protocol.',
        'Inspect internal execution traces using ForgeLens and verify repository integrity.',
      ],
    },
    {
      role: 'Contributor & Reviewer',
      points: [
        'Create feature branches and submit pull requests.',
        'Compare file changes using line-by-line code differences.',
        'Add inline comments and participate in code reviews.',
        'Resolve merge conflicts using the browser-based conflict resolution interface.',
        'Explore commit history, repository activity, and contribution statistics.',
      ],
    },
    {
      role: 'Repository Owner & Maintainer',
      points: [
        'Create and manage hosted repositories.',
        'Manage collaborators and assign repository-level permissions.',
        'Configure branch protection and control merge access according to assigned permissions.',
        'Review incoming pull requests and manage repository issues.',
        'Monitor repository activity, storage usage, and contribution analytics.',
      ],
    },
  ],

  models: [
    'User',
    'Session',
    'AccessToken',
    'Repository',
    'RepositoryMember',
    'Reference',
    'TransferSession',
    'PullRequest',
    'Review',
    'Issue',
    'Comment',
    'Notification',
    'ActivityLog',
  ],

  note:
    'The frontend is deployed on Vercel and the API on Render. Production persistence was verified by confirming that branch hashes remained unchanged after an API redeployment and that a fresh clone recovered all 22 objects across seven commits in the test repository.',
}

export default function BranchForge() {
  return <ProjectLayout project={project} />
}
