import { PROJECTS } from '../components/projects/index.js';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE, TOOLKIT, ACHIEVEMENTS } from '../data/portfolioData.js';
import Footer from '../components/Footer.jsx';
import ProjectCover from '../components/ProjectCover.jsx';
import {
  CodeChefLogo,
  GitHubLogo,
  LeetCodeLogo,
  LinkedInLogo,
  TechLogo,
} from '../components/BrandLogos.jsx';

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 p-7 sm:p-10 rounded-2xl bg-[#14100d]/65 backdrop-blur-md border border-[#f5ead9]/15 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1c1612]/90 border border-[#f5ead9]/15 text-xs sm:text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span>{PROFILE.role} &bull; {PROFILE.location}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08]">
              Hi, I’m {PROFILE.name}.<br />
              <span className="text-[#d89b52]">Building full-stack web applications </span>with DSA 
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#dfd2c2] leading-relaxed max-w-3xl">
  B.Tech CSE (Data Science) student at{" "}
  <strong className="text-[#f5ead9]">{PROFILE.college}</strong>{" "}
  (CGPA <strong className="text-[#f5ead9]">{PROFILE.cgpa}</strong>),
  passionate about software engineering, full-stack development, and
  building scalable, real-world applications. Working on projects like{" "}
  <strong className="text-[#f5ead9]">
    BranchForge,FlowStudio, and WithUSync many more.
  </strong>,
  while strengthening problem-solving and algorithmic skills through{" "}
  <strong className="text-[#f5ead9]">300+ coding problems</strong>{" "}
  in C++ and competitive programming on CodeChef
  (<strong className="text-[#f5ead9]">1403 Rating | 2★</strong>).
</p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2 text-sm">
            <Link
              to="/projects"
              className="px-5 py-3 rounded-xl bg-[#d89b52] text-[#14100d] font-bold hover:opacity-90 transition-opacity"
            >
              View All Projects
            </Link>
            {/* <Link
              to="/projects/with-u-sync"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#1c1612]/90 border border-[#d89b52]/55 text-[#f5ead9] font-medium hover:border-[#d89b52]"
            >
              <img
                src="/images/withusync-logo.png"
                alt="WithUSync logo"
                className="w-5 h-5 rounded object-contain bg-white/95 p-0.5"
              />
              <span>WithUSync Case Study &rarr;</span>
            </Link> */}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 rounded-xl bg-[#1c1612]/90 border border-[#f5ead9]/25 text-[#f5ead9] font-medium hover:border-[#d89b52]"
            >
              Resume (PDF)
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-4 py-3 rounded-xl bg-[#1c1612]/80 border border-[#f5ead9]/20 text-[#dfd2c2] cursor-pointer hover:text-[#f5ead9]"
            >
              {copied ? 'Copied!' : `Copy ${PROFILE.email}`}
            </button>
          </div>
        </div>

        <aside className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#1c1612]/72 backdrop-blur-md border border-[#f5ead9]/15 flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">Developer Snapshot</p>
            <h2 className="font-serif text-2xl font-bold">Core Highlights</h2>
          </div>

          <div className="space-y-3 text-sm">
            <div className="p-3.5 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/12 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[#b5a594]">
                <CodeChefLogo className="w-4 h-4 text-[#d89b52]" />
                LeetCode 
              </span>
              <span className="font-semibold text-[#d89b52]">300+ Questions</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/12 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[#b5a594]">
                <CodeChefLogo className="w-4 h-4 text-[#d89b52]" />
                CodeChef Rating
              </span>
              <span className="font-semibold text-[#d89b52]">1403 (2&#9733; Stars)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/12 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[#b5a594]">
                <LeetCodeLogo className="w-4 h-4 text-[#ffa116]" />
                DSA Practice
              </span>
              <span className="font-semibold text-[#f5ead9]">250+ Solved • 200d</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/12 flex items-center justify-between gap-2">
              <span className="text-[#b5a594]">Education</span>
              <span className="font-semibold text-[#f5ead9]">ABES EC • 8.2 CGPA</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs pt-1">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14100d]/85 border border-[#f5ead9]/15 hover:border-[#d89b52]"
            >
              <GitHubLogo className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14100d]/85 border border-[#f5ead9]/15 hover:border-[#d89b52]"
            >
              <LinkedInLogo className="w-3.5 h-3.5 text-[#0a66c2]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14100d]/85 border border-[#f5ead9]/15 hover:border-[#d89b52]"
            >
              <LeetCodeLogo className="w-3.5 h-3.5 text-[#ffa116]" />
              <span>LeetCode </span>
            </a>
            <a
              href={'https://www.codechef.com/users/mehakbera05'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14100d]/85 border border-[#f5ead9]/15 hover:border-[#d89b52]"
            >
              <CodeChefLogo className="w-3.5 h-3.5 text-[#d89b52]" />
              <span>Codechef </span>
            </a>

          </div>
        </aside>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">Selected Work</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">Featured Projects</h2>
          </div>
          <Link to="/projects" className="text-sm text-[#d89b52] hover:underline">
            View all projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS
  .filter(project =>
    ['with-u-sync', 'branchforge', 'flowstudio'].includes(project.slug)
  )
  .map((project) => (
            <article
              key={project.slug}
              className={`p-6 rounded-2xl bg-[#1c1612]/80 backdrop-blur-md border flex flex-col justify-between gap-5 ${
                project.isLive ? 'border-[#d89b52]/40' : 'border-[#f5ead9]/15'
              }`}
            >
              <div className="space-y-3">
                <ProjectCover project={project} />

                <div className="space-y-2 pt-1">
                  <span className={`block font-mono text-xs ${project.isLive ? 'text-emerald-400' : 'text-[#d89b52]'}`}>
                    {project.isLive
                      ? `• ${project.status.toUpperCase()} • ${project.category.toUpperCase()}`
                      : `${project.status.toUpperCase()} • ${project.category.toUpperCase()}`}
                  </span>
                  <div className="flex items-center gap-3">
                    {project.slug === 'with-u-sync' && (
                      <img
                        src="/images/withusync-logo.png"
                        alt="WithUSync logo"
                        className="w-8 h-8 rounded-lg object-contain bg-white/95 p-1 shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#d89b52]">{project.tagline}</p>
                    </div>
                  </div>

                  {project.myRole && (
                    <p className="text-xs text-[#dfd2c2] bg-[#14100d]/85 border border-[#f5ead9]/12 rounded-lg px-3 py-2">
                      <strong className="text-[#d89b52]">My Role:</strong> {project.myRole}
                    </p>
                  )}

                  <p className="text-sm text-[#c7b8a7] leading-relaxed">{project.summary}</p>
                </div>

                {project.stack?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#14100d] border border-[#f5ead9]/15 font-mono text-[11px] text-[#d6c7b4]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/projects/${project.slug}`}
                    className={`px-4 py-2 rounded-lg bg-[#14100d]/85 border text-xs sm:text-sm font-semibold ${
                      project.isLive
                        ? 'border-[#d89b52] text-[#d89b52]'
                        : 'border-[#f5ead9]/20 text-[#f5ead9]'
                    }`}
                  >
                    Case study
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-lg bg-[#d89b52] text-[#14100d] text-xs sm:text-sm font-bold"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#14100d]/85 border border-[#f5ead9]/20 text-xs text-[#d6c7b4] hover:border-[#d89b52]"
                    >
                      <GitHubLogo className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
                {project.wakeUpWarning && (
                  <p className="text-[11px] text-[#b5a594] leading-snug">
                    {project.wakeUpWarning}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">My Toolkit</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">Technologies I work with</h2>
          </div>
          <Link to="/skills" className="text-sm text-[#d89b52] hover:underline">
            Explore all skills
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3 text-sm">
          {TOOLKIT.map((tech) => (
            <div
              key={tech}
              className="p-4 rounded-xl bg-[#1c1612]/82 backdrop-blur-sm border border-[#f5ead9]/15 flex flex-col items-center justify-center gap-2 text-center font-medium hover:border-[#d89b52]/50 transition-colors"
            >
              <TechLogo name={tech} className="w-8 h-8" />
              <span className="text-xs sm:text-sm">{tech}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Internships, certifications achievements
          </h2>
          <Link to="/education" className="text-sm text-[#d89b52] hover:underline">
            Open Education  Achievements
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          {ACHIEVEMENTS.slice(0, 2).map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-[#1c1612]/80 backdrop-blur-md border border-[#f5ead9]/15 space-y-2"
            >
              <span className="font-mono text-xs text-[#d89b52] uppercase">{item.tag}</span>
              <h3 className="font-serif text-xl font-bold">{item.title}</h3>
              <p className="text-[#c7b8a7]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
        <Footer />
    </div>
  );
}
