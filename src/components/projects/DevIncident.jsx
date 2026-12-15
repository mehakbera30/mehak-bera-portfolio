import ProjectLayout from './ProjectLayout.jsx'

export const project = {
  slug: 'devincident',
  title: 'DevIncident',
  tagline: 'Incident Management Platform',
  category: 'Full-Stack',
  liveUrl: '',
  get isLive() { return Boolean(this.liveUrl); },
  get status() { return this.isLive ? 'Live Deployed' : 'In development'; },
  repoUrl: 'https://github.com/mehakbera30/DevIncident',
  featured: true,
  coverImage: '/images/projects/devincident/home.png',
  coverAlt: 'DevIncident monitoring and incident response tools',
  screenshots: [
    { src: '/images/projects/devincident/home.png', caption: 'DevIncident monitoring and incident response tools' },
    { src: '/images/projects/devincident/overview.webp', caption: 'Reliability overview in a new workspace before monitors are configured' },
  ],
  previewTags: ['Health checks', 'Incident timeline', 'Postmortems'],
  myRole: 'Built the monitoring workflow and tested incident recovery and workspace isolation.',
  summary: 'Teams can track a service failure from the first failed check through recovery, then replay the timeline to see who responded and what happened.',
  stack: ['React', 'Node.js', 'MongoDB', 'Redis', 'BullMQ', 'TypeScript', 'Docker', 'Playwright', 'Vitest'],
  highlights: [
    'Keep incident histories separate across organizations.',
    'Run service checks in a background worker.',
    'Review acknowledgements and recovery events in a postmortem.',
  ],
  challenge: {
    problem: 'A service can recover before the team has time to investigate. A green status alone loses the sequence of events.',
    solution: 'Record changes in the incident timeline and make that history available for replay after recovery.',
    learning: 'Testing the entire lifecycle helped me check that the history still tells the same story after a service recovers.',
  },
  architecture: [
    { step: 'Dashboard', detail: 'The React interface lets responders review incidents and acknowledge failures.' },
    { step: 'API', detail: 'The Node.js API handles workspace access and incident updates.' },
    { step: 'Worker', detail: 'BullMQ schedules background work through Redis so checks can run independently of the dashboard.' },
    { step: 'Storage', detail: 'MongoDB stores organization records and incident history for review.' },
  ],
  roles: [],
  models: [],
  note: 'I used Playwright to test failure, acknowledgement, recovery, postmortem creation and timeline replay in sequence.',
}

export default function DevIncident() {
  return <ProjectLayout project={project} />
}
