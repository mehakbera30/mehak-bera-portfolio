import { Link, useParams } from 'react-router-dom'
import { PROJECT_COMPONENTS } from '../components/projects/index.js'

export default function ProjectDetail() {
  const { slug } = useParams()
  const CaseStudy = PROJECT_COMPONENTS.get(slug)

  if (CaseStudy) return <CaseStudy key={slug} />

  return (
    <section className="rounded-2xl bg-[#1c1612] p-8">
      <h1 className="font-serif text-3xl">Project not found</h1>
      <Link className="text-[#d89b52]" to="/projects">← All projects</Link>
    </section>
  )
}
