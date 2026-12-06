import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData.js';
import { GitHubLogo, TechLogo } from '../components/BrandLogos.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="p-8 rounded-2xl bg-[#1c1612]/90 border border-[#f5ead9]/15 space-y-4">
        <h1 className="font-serif text-3xl font-bold">Project not found</h1>
        <Link to="/projects" className="inline-block text-sm text-[#d89b52] hover:underline">
          &larr; Back to all projects
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Link to="/projects" className="inline-block text-sm text-[#d89b52] hover:underline">
        &larr; Back to all projects
      </Link>

      <article className="p-7 sm:p-10 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border border-[#f5ead9]/15 space-y-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f5ead9]/15 pb-6">
          <div className="space-y-2 max-w-3xl">
            <span className={`font-mono text-xs ${project.isLive ? 'text-emerald-400' : 'text-[#d89b52]'}`}>
              {project.status} &bull; {project.tagline}
            </span>
            <div className="flex items-center gap-4">
              {project.slug === 'with-u-sync' && (
                <img
                  src="/images/withusync-logo.png"
                  alt="WithUSync logo"
                  className="w-12 h-12 rounded-xl object-contain bg-white/95 p-1 shrink-0"
                />
              )}
              <h1 className="font-serif text-3xl sm:text-4xl font-bold">{project.title}</h1>
            </div>
            <p className="text-sm sm:text-base text-[#d6c7b4]">{project.summary}</p>
          </div>

          {project.liveUrl ? (
            <div className="flex flex-wrap gap-2.5 text-sm">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#d89b52] text-[#14100d] font-bold"
              >
                Live Demo
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/20"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>
            </div>
          ) : (
            <span className="px-3.5 py-1.5 rounded-lg bg-[#14100d] border border-[#f5ead9]/15 text-xs text-[#b5a594]">
              Upcoming Build Blueprint
            </span>
          )}
        </div>

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold">Architecture Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            {project.architecture.map((layer) => (
              <div
                key={layer.step}
                className="p-4 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 space-y-1.5"
              >
                <div className="font-mono text-[#d89b52] font-semibold">{layer.step}</div>
                <p className="text-[#c7b8a7]">{layer.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {project.roles.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold">3-Role Access Model (RBAC)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              {project.roles.map((r) => (
                <div
                  key={r.role}
                  className="p-5 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 space-y-2"
                >
                  <h3 className="font-serif text-lg font-bold text-[#d89b52]">{r.role}</h3>
                  <ul className="space-y-1.5 text-[#c7b8a7] list-disc pl-4">
                    {r.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.models.length > 0 && (
          <section className="space-y-2.5">
            <h2 className="font-serif text-xl font-bold">8 Mongoose Models</h2>
            <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
              {project.models.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1.5 rounded-lg bg-[#14100d] border border-[#f5ead9]/15 font-mono"
                >
                  {m}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-2.5">
          <h2 className="font-serif text-xl font-bold">Tech Stack</h2>
          <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#14100d] border border-[#f5ead9]/15 font-mono"
              >
                <TechLogo name={tech} className="w-4 h-4" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </section>

        <div className="p-4 rounded-xl bg-[#14100d] border border-[#d89b52]/40 text-xs sm:text-sm text-[#d89b52]">
          {project.note}
        </div>
      </article>
    </div>
  );
}
