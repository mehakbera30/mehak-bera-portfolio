import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData.js';
import { GitHubLogo } from '../components/BrandLogos.jsx';
import Footer from '../components/Footer.jsx';

const FILTERS = ['All', 'Full-Stack', 'Cloud & Systems'];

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

        <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`px-4 py-2 rounded-full cursor-pointer transition-colors ${
                filter === item
                  ? 'bg-[#d89b52] text-[#14100d] font-bold'
                  : 'bg-[#1c1612]/90 border border-[#f5ead9]/15 text-[#d6c7b4]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className={`p-7 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border flex flex-col justify-between gap-5 ${
              project.isLive
                ? 'md:col-span-2 sm:flex-row sm:items-center border-[#d89b52]/40'
                : 'border-[#f5ead9]/15'
            }`}
          >
            <div className="space-y-2.5 max-w-3xl">
              <span className={`font-mono text-xs ${project.isLive ? 'text-emerald-400' : 'text-[#d89b52]'}`}>
                {project.isLive
                  ? `• ${project.status.toUpperCase()} • ${project.stack.slice(0, 4).join(' + ')}`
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
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  {project.title} — {project.tagline}
                </h2>
              </div>
              <p className="text-[#c7b8a7] leading-relaxed">{project.summary}</p>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2.5 shrink-0">
              <Link
                to={`/projects/${project.slug}`}
                className="px-5 py-2.5 rounded-xl bg-[#d89b52] text-[#14100d] font-bold text-center"
              >
                Open Project Page
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/20 text-center"
                >
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-[#14100d] border border-[#f5ead9]/20"
                >
                  <GitHubLogo className="w-4 h-4" />
                  <span>GitHub Repo</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <Footer />
    </div>
  );
}
