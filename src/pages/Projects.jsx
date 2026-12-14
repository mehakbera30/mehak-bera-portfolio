import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData.js';
import { GitHubLogo } from '../components/BrandLogos.jsx';
import ProjectCover from '../components/ProjectCover.jsx';
import Footer from '../components/Footer.jsx';

const FILTERS = ['All', ...new Set(PROJECTS.map((project) => project.category))];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">
            Projects Directory (/projects)
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">All Projects</h1>
          <p className="text-sm sm:text-base text-[#d6c7b4]">
            Click any project to open its dedicated architecture &amp; engineering case study page.
          </p>
        </div>

        <search aria-label="Filter projects by category" className="flex flex-wrap gap-2 text-xs sm:text-sm">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`px-4 py-2 rounded-full cursor-pointer transition-colors ${
                filter === item
                  ? 'bg-[#d89b52] text-[#14100d] font-bold'
                  : 'bg-[#1c1612]/90 border border-[#f5ead9]/15 text-[#d6c7b4]'
              }`}
            >
              {item}
            </button>
          ))}
        </search>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className={`p-6 sm:p-7 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border flex flex-col justify-between gap-5 ${
              project.isLive
                ? 'md:col-span-2 border-[#d89b52]/40'
                : 'border-[#f5ead9]/15'
            }`}
          >
            <div className={`grid gap-6 ${project.isLive ? 'lg:grid-cols-12 lg:items-center' : 'grid-cols-1'}`}>
              <div className={project.isLive ? 'lg:col-span-5' : ''}>
                <ProjectCover project={project} />
              </div>

              <div className={`space-y-3 ${project.isLive ? 'lg:col-span-7' : ''}`}>
                <span className={`block font-mono text-xs ${project.isLive ? 'text-emerald-400' : 'text-[#d89b52]'}`}>
                  {project.isLive
                    ? `• ${project.status.toUpperCase()} • ${project.category.toUpperCase()}`
                    : `${project.status.toUpperCase()} • ${project.category.toUpperCase()}`}
                </span>

                <div className="flex items-center gap-3.5">
                  {project.slug === 'with-u-sync' && (
                    <img
                      src="/images/withusync-logo.png"
                      alt="WithUSync logo"
                      className="w-11 h-11 rounded-xl object-contain bg-white/95 p-1 shrink-0"
                    />
                  )}
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
                      {project.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#d89b52]">{project.tagline}</p>
                  </div>
                </div>

                {project.myRole && (
                  <p className="text-xs sm:text-sm text-[#dfd2c2] bg-[#14100d]/85 border border-[#f5ead9]/12 rounded-xl px-3.5 py-2.5">
                    <strong className="text-[#d89b52]">My Role:</strong> {project.myRole}
                  </p>
                )}

                <p className="text-[#c7b8a7] leading-relaxed">{project.summary}</p>

                {project.highlights?.length > 0 && (
                  <ul className="space-y-1 text-xs sm:text-sm text-[#d6c7b4] list-disc pl-5">
                    {project.highlights.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {project.stack?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#14100d] border border-[#f5ead9]/15 font-mono text-xs text-[#d6c7b4]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#f5ead9]/10">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="px-5 py-2.5 rounded-xl bg-[#d89b52] text-[#14100d] font-bold text-center"
                >
                  Open Project Page &rarr;
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/20 text-center hover:border-[#d89b52]"
                  >
                    Live Demo &#8599;
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/20 hover:border-[#d89b52]"
                  >
                    <GitHubLogo className="w-4 h-4" />
                    <span>GitHub Repo &#8599;</span>
                  </a>
                )}
              </div>

              {project.wakeUpWarning && (
                <p className="text-xs text-[#d89b52]">
                  {project.wakeUpWarning}
                </p>
              )}
            </footer>
          </article>
        ))}
      </div>
      <Footer />
    </div>
  );
}
