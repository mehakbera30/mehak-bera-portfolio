import ProjectLayout from './ProjectLayout.jsx'

export const project = {
  slug: 'branchforge',
  status: 'Self-Hosted',
  category: 'Full-Stack',
  isLive: false,
  featured: false,

  title: 'BranchForge',
  tagline: 'Distributed Version Control System & Code Collaboration Platform',

  myRole:
    'Designed and developed the version control engine, custom CLI, synchronization protocol, repository hosting API and interactive developer workspace.',

  summary:
    'A Git-inspired distributed version control system built from scratch using JavaScript and the MERN stack. Features a custom CLI, content-addressable storage, branching, three-way merging, remote synchronization, pull requests and ForgeLens, an interactive visualization tool that reveals how version control operations work internally.',

  liveUrl: '',
  repoUrl: import.meta.env.VITE_BRANCHFORGE_REPO_URL || '',
  videoUrl: '',

  coverImage: '/images/projects/branchforge/dashboard.png',

  coverAlt:
    'BranchForge developer dashboard with repositories and contribution analytics',

  screenshots: [
    {
      src: '/images/projects/branchforge/landing.png',
      caption:
        'BranchForge landing page introducing the custom version control system',
    },
    {
      src: '/images/projects/branchforge/dashboard.png',
      caption:
        'Developer workspace with repositories, contribution heatmap and recent activity',
    },
    {
      src: '/images/projects/branchforge/commit-graph.png',
      caption:
        'Interactive commit graph displaying branch history and commit relationships',
    },
    {
      src: '/images/projects/branchforge/pull-requests.png',
      caption:
        'Pull request management with code differences and inline reviews',
    },
    {
      src: '/images/projects/branchforge/forgelens.png',
      caption:
        'ForgeLens visualizer showing internal version control operations and state changes',
    },
  ],

  previewTags: [
    'Custom CLI',
    'Distributed VCS',
    'ForgeLens',
  ],

  highlights: [
    'Custom version control engine supporting initialization, staging, commits, branching, checkout, merging and repository verification.',

    'SHA-256 content-addressable object storage with Zlib compression, deduplication and atomic filesystem writes.',

    'Custom Myers and LCS diff algorithms with three-way merging and conflict detection.',

    'Remote synchronization supporting push, fetch and clone with resumable transfers and non-fast-forward protection.',

    'Interactive commit graph, Repository Time Machine and ForgeLens execution visualizer.',

    'Collaborative pull requests with inline code reviews, conflict resolution and branch protection.',

    'Five-level role-based access control with JWT authentication, email verification and personal access tokens.',

    'Repository recovery mechanisms using operation locks, transaction journals and integrity verification.',

    'Contribution heatmaps, repository statistics, activity tracking and storage analytics.',
  ],

  challenge: {
    problem:
      'Building a distributed version control system requires maintaining consistent repository history across multiple developers while preventing data loss, duplicate storage, conflicting updates and repository corruption during interrupted operations.',

    solution:
      'Implemented an immutable content-addressable object store using SHA-256 hashing and Zlib compression. Represented commit history as a Directed Acyclic Graph (DAG), introduced compare-and-swap reference updates, and developed three-way merging, resumable synchronization and operation journaling to handle concurrent changes and interrupted operations.',

    learning:
      'Building version control from first principles helped me understand how graph traversal, hashing, filesystem operations, concurrency control and distributed synchronization work together. I also learned why immutable objects, atomic reference updates and recovery mechanisms are essential for maintaining repository integrity.',
  },

  architecture: [
    {
      step: '1. Custom CLI & Local Repository',

      detail:
        'The forge CLI processes developer commands using Commander.js and interacts with a custom local repository engine. Repository metadata, staging indexes, references and versioned objects are maintained inside the .forge directory.',
    },

    {
      step: '2. Content-Addressable Storage',

      detail:
        'File contents are converted into blob objects, hashed using SHA-256 and compressed using Zlib. Tree objects represent directory snapshots, while commit objects connect snapshots to their parent history. Identical objects are reused to reduce duplicate storage.',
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
        'Node.js and Express handle authentication, repository management, permissions, pull requests and synchronization. MongoDB stores application metadata, while a dedicated filesystem object store maintains versioned repository content.',
    },

    {
      step: '6. Developer Workspace & ForgeLens',

      detail:
        'The React and Vite frontend provides repository browsing, commit visualization, pull request reviews, contribution analytics and conflict resolution. ForgeLens consumes recorded execution events to explain internal repository operations step by step.',
    },
  ],

  roles: [
    {
      role: 'Developer & CLI',

      points: [
        'Initialize repositories and manage files using the custom forge CLI.',

        'Stage changes, create commits and inspect repository history.',

        'Create branches, switch between snapshots and merge changes.',

        'Push, fetch and clone repositories through the remote synchronization protocol.',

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

        'Explore commit history, repository activity and contribution statistics.',
      ],
    },

    {
      role: 'Repository Owner & Maintainer',

      points: [
        'Create and manage hosted repositories.',

        'Manage collaborators and assign repository-level permissions.',

        'Configure branch protection and control merge access according to assigned permissions.',

        'Review incoming pull requests and manage repository issues.',

        'Monitor repository activity, storage usage and contribution analytics.',
      ],
    },
  ],

  stack: [
    'React',
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Docker',
  ],

  stackGroups: [
    {
      label: 'Frontend',

      items: [
        'React 19',
        'JavaScript (ES6+)',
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
        'Commander.js',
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
    'BranchForge implements its own version control engine and repository format. Local version control operations work offline, while remote synchronization and collaborative features require the self-hosted backend.',
}

export default function BranchForge() {
  return <ProjectLayout project={project} />
}