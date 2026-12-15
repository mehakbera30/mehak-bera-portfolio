import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import Footer from '../Footer.jsx'
import Diagram from '../CodeRoundArchitectureDiagram.jsx'
import ProjectGallery from './ProjectGallery.jsx'

function List({ items }) {
  return <ul className="space-y-3">{items.map(item => (
    <li key={item} className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-[#d89b52]" />{item}</li>
  ))}</ul>
}

function Section({ title, children }) {
  return (
    <section className="border-t border-[#f5ead9]/15 pt-7">
      <h2 className="text-2xl font-serif font-bold mb-5 text-[#f5ead9]">{title}</h2>
      {children}
    </section>
  )
}

const grid = 'grid gap-4 md:grid-cols-3'
const panel = 'rounded-xl border border-white/10 bg-[#14100d]/75 p-5 space-y-3'
const label = 'font-mono text-xs tracking-wider uppercase text-[#e5b36e]'

export default function ProjectLayout({ project: p, children }) {
  const links = [['Live demo', p.liveUrl], ['GitHub', p.repoUrl], ['Walkthrough', p.videoUrl]]
  const groups = p.stackGroups || [{ label: 'Tools', items: p.stack }]
  return (
    <div className="space-y-6">
      <Link to="/projects" className="text-sm text-[#e5b36e] hover:underline">← All projects</Link>
      <article className="rounded-2xl border border-white/15 bg-[#1c1612]/95 p-5 sm:p-9 lg:p-12 text-[#d6c7b4] leading-relaxed space-y-9">
        <header className="grid lg:grid-cols-2 items-center gap-8">
          <div className="space-y-5 min-w-0">
            <p className={label}>{p.category} · <span className={p.isLive ? 'text-emerald-400' : ''}>{p.status}</span></p>
            <div>
              <h1 className="font-serif font-bold text-3xl sm:text-5xl text-[#f5ead9]">{p.title}</h1>
              <p className="mt-2 text-[#e5b36e]">{p.tagline}</p>
            </div>
            <p>{p.summary}</p>
            <div className="border-l-2 border-[#d89b52] pl-4 text-sm">
              <h2 className={label}>My contribution</h2>
              <p className="mt-1">{p.myRole}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {links.map(([name, url]) => url && (
                <a key={name} href={url} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#d89b52]/50 px-4 py-2 text-sm font-semibold first:bg-[#d89b52] first:text-[#14100d] hover:brightness-110">
                  {name}<ArrowUpRight size={16} />
                </a>
              ))}
            </div>
            {p.wakeUpWarning && <p className="text-xs">{p.wakeUpWarning}</p>}
          </div>
          {p.screenshots?.length > 0 ? <ProjectGallery shots={p.screenshots} /> :
            p.hasArchitectureDiagram ? <Diagram compact /> :
            <div className={panel}><h2 className={label}>Project highlights</h2><List items={p.highlights} /></div>}
        </header>

        {p.challenge && <Section title="Engineering decisions">
          <div className={grid}>
            {Object.entries({ problem: 'The problem', solution: 'What I built', learning: 'What I learned' }).map(([key, title]) => (
              <div key={key} className={panel}><h3 className={label}>{title}</h3><p>{p.challenge[key]}</p></div>
            ))}
          </div>
        </Section>}

        {children}
        {(p.screenshots?.length || p.hasArchitectureDiagram) && <Section title="Key features"><List items={p.highlights} /></Section>}
        {p.architecture?.length > 0 && <Section title="How it works">
          <ol className="grid sm:grid-cols-2 gap-5">
            {p.architecture.map(({ step, detail }, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-serif text-3xl text-[#d89b52]">{String(i+1).padStart(2,'0')}</span>
                <div><h3 className="font-semibold text-[#f5ead9]">{step.replace(/^\d+\. /, '')}</h3><p>{detail}</p></div>
              </li>
            ))}
          </ol>
        </Section>}
        {p.roles?.length > 0 && <Section title="User workflows">
          <div className={grid}>{p.roles.map(r => (
            <div key={r.role} className={panel}><h3 className={label}>{r.role}</h3><List items={r.points} /></div>
          ))}</div>
        </Section>}
        {p.roadmap && <Section title="Development progress">
          <div className="grid md:grid-cols-2 gap-5">
            <div className={panel}><h3 className={label}>Implemented</h3><List items={p.roadmap.done} /></div>
            <div className={panel}><h3 className={label}>Planned</h3><List items={p.roadmap.next} /></div>
          </div>
        </Section>}
        <Section title="Technology stack">
          {groups.map(group => (
            <div className="flex flex-wrap items-center gap-2 mb-3" key={group.label}>
              <h3 className={label}>{group.label}</h3>
              {group.items.map(tool => <span key={tool} className="rounded border border-white/15 px-3 py-1 text-sm">{tool}</span>)}
            </div>
          ))}
          {p.models?.length > 0 && <p className="text-sm">Mongoose models · {p.models.join(', ')}</p>}
        </Section>
        {p.note && <p className="text-sm text-[#e5b36e]">{p.note}</p>}
      </article>
      <Footer />
    </div>
  )
}
