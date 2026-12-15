import ProjectLayout from './ProjectLayout.jsx'

const shots = [
  ['forgelens', 'Replay a commit in ForgeLens and inspect the state before and after each step.'],
  ['commit-graph', 'Follow parent links and select two commits to compare.'],
  ['pull-requests', 'Review a proposed change alongside its line-by-line diff.'],
  ['dashboard', 'Explore repository activity and contribution history.'],
  ['landing', 'Explore BranchForge from the command line and the web workspace.'],
].map(([name, caption]) => ({ src: '/images/projects/branchforge/' + name + '.png', caption }))

export const project = {
  slug: 'branchforge',
  title: 'BranchForge',
  tagline: 'Distributed version control with a custom CLI',
  category: 'Developer Tools',
  featured: false,
  status: 'Self-hosted',
  isLive: false,
  liveUrl: '',
  repoUrl: import.meta.env.VITE_BRANCHFORGE_REPO_URL || '',
  videoUrl: '',
  screenshots: shots,
  coverImage: shots[0].src,
  coverAlt: shots[0].caption,
  previewTags: ['Custom CLI', 'Three-way merge', 'ForgeLens'],
  summary: 'Commit files offline, push a branch and review changes in a browser. ForgeLens shows how each command changes the repository, from staging a file to moving a branch pointer.',
  myRole: 'Built the version control engine, the forge CLI, the synchronization API and the React workspace.',
  challenge: {
    problem: 'Two developers can start from the same commit and push different changes. If the server accepts both updates blindly, the second push can hide the first.',
    solution: 'The server compares the expected branch tip with the stored tip before updating it. If another push moved the branch, the stale update fails and the developer can fetch the new history.',
    learning: 'Uploading objects and publishing a branch are separate operations. A transfer can resume safely while the final branch update still needs a concurrency check.',
  },
  highlights: [
    'Reuse unchanged file contents across snapshots with SHA-256 object IDs and compressed storage.',
    'Compare revisions with Myers and LCS diffs, then resolve overlapping edits in a three-way merge.',
    'Resume interrupted transfers and review pull requests with inline comments and role-based permissions.',
  ],
  architecture: [
    { step: 'Stage a file', detail: 'The CLI hashes the content and records its path and object ID in the local index.' },
    { step: 'Create a snapshot', detail: 'The engine builds directory trees, writes a commit with parent links and advances the current branch.' },
    { step: 'Push a branch', detail: 'The client identifies missing objects and sends them in batches. The API checks permissions and the expected branch tip.' },
    { step: 'Review the change', detail: 'The web workspace displays the commit graph and the proposed diff. Reviewers can comment on individual lines before merging.' },
  ],
  stack: ['JavaScript', 'Node.js', 'React', 'Express', 'MongoDB'],
  stackGroups: [
    { label: 'CLI & storage', items: ['JavaScript', 'Node.js', 'Commander.js', 'SHA-256', 'zlib'] },
    { label: 'API', items: ['Express', 'MongoDB', 'Mongoose', 'JWT', 'Nodemailer'] },
    { label: 'Workspace', items: ['React', 'Vite', 'Server-sent events'] },
    { label: 'Testing & deployment', items: ['Vitest', 'Supertest', 'Playwright', 'Docker Compose'] },
  ],
}

export default function BranchForge() {
  return (
    <ProjectLayout project={project}>
      <section className="min-w-0 rounded-2xl border border-white/10 bg-[#14100d] p-5">
        <h2 className="font-serif text-2xl text-[#f5ead9]">Trace a commit</h2>
        <p className="my-3 text-sm text-[#d6c7b4]">In a repository with an edited README, these commands stage the file, save a snapshot and show the latest operation trace.</p>
        <pre className="overflow-x-auto text-sm leading-7 text-[#e5b36e]"><code>{'forge add README.md\nforge commit -m "Update setup guide"\nforge visualize -n 1'}</code></pre>
      </section>
    </ProjectLayout>
  )
}
