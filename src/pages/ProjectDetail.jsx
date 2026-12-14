import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  Lightbulb,
  PlayCircle,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData.js';
import { GitHubLogo, TechLogo } from '../components/BrandLogos.jsx';
import CodeRoundArchitectureDiagram from '../components/CodeRoundArchitectureDiagram.jsx';
import Footer from '../components/Footer.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);
  const [activeShot, setActiveShot] = useState(null);
  const [copiedField, setCopiedField] = useState('');
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeShot && !dialog.open) {
      dialog.showModal();
    } else if (!activeShot && dialog.open) {
      dialog.close();
    }
  }, [activeShot]);

  const copyText = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 1600);
    } catch {
      setCopiedField('');
    }
  };

  if (!project) {
    return (
      <div className="space-y-6">
        <div className="p-8 rounded-2xl bg-[#1c1612]/90 border border-[#f5ead9]/15 space-y-4">
          <h1 className="font-serif text-3xl font-bold">Project not found</h1>
          <Link to="/projects" className="inline-block text-sm text-[#d89b52] hover:underline">
            &larr; Back to all projects
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/projects" className="inline-block text-sm text-[#d89b52] hover:underline">
        &larr; Back to all projects
      </Link>

      <article className="p-7 sm:p-10 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border border-[#f5ead9]/15 space-y-8">
        {/* Header & Action Links */}
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-[#f5ead9]/15 pb-6">
          <div className="space-y-3 max-w-3xl">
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

            {project.myRole && (
              <p className="text-xs sm:text-sm text-[#dfd2c2] bg-[#14100d]/85 border border-[#d89b52]/30 rounded-xl px-4 py-2.5">
                <strong className="text-[#d89b52]">My Role:</strong> {project.myRole}
              </p>
            )}

            <p className="text-sm sm:text-base text-[#d6c7b4] leading-relaxed">{project.summary}</p>
          </div>

          <div className="space-y-2.5 max-w-xs">
            <div className="flex flex-wrap gap-2.5 text-sm">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#d89b52] text-[#14100d] font-bold"
                >
                  Live Demo &#8599;
                </a>
              ) : (
                <span className="px-3.5 py-2 rounded-xl bg-[#14100d] border border-[#f5ead9]/15 text-xs text-[#d89b52] font-mono">
                  {project.status}
                </span>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/20 hover:border-[#d89b52]"
                >
                  <GitHubLogo className="w-4 h-4" />
                  <span>GitHub Repo &#8599;</span>
                </a>
              )}

              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/20 hover:border-[#d89b52]"
                >
                  <PlayCircle className="w-4 h-4 text-[#d89b52]" />
                  <span>Walkthrough &#8599;</span>
                </a>
              )}
            </div>

            {project.wakeUpWarning && (
              <p className="flex items-start gap-2 text-xs text-[#d89b52] bg-[#14100d]/85 border border-[#d89b52]/30 rounded-lg px-3 py-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{project.wakeUpWarning}</span>
              </p>
            )}
          </div>
        </header>

        {/* Demo Account Access (when configured) */}
        {project.demoLogin && (
          <section className="p-4 sm:p-5 rounded-xl bg-[#14100d]/85 border border-[#d89b52]/30 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-lg font-bold text-[#f5ead9]">Demo Login Access</h2>
              <span className="font-mono text-[11px] text-[#d89b52]">Quick Explore</span>
            </div>
            <p className="text-xs sm:text-sm text-[#c7b8a7]">{project.demoLogin.note}</p>
            {project.demoLogin.accounts?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {project.demoLogin.accounts.map((acc) => (
                  <div
                    key={acc.role}
                    className="p-3 rounded-lg bg-[#1c1612] border border-[#f5ead9]/15 flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="font-semibold text-[#d89b52]">{acc.role} Account</div>
                      <div className="font-mono text-[#f5ead9]">{acc.email}</div>
                      <div className="font-mono text-[#b5a594]">Password: {acc.password}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(acc.role, `${acc.email} / ${acc.password}`)}
                      className="px-2.5 py-1.5 rounded bg-[#14100d] border border-[#f5ead9]/20 text-[#d89b52] font-semibold cursor-pointer"
                    >
                      {copiedField === acc.role ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Highlights: What the project achieved */}
        {project.highlights?.length > 0 && (
          <section className="space-y-3">
            <h2 className="inline-flex items-center gap-2 font-serif text-xl font-bold">
              <Sparkles className="w-5 h-5 text-[#d89b52]" />
              <span>Key Engineering Highlights</span>
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="p-4 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 flex items-start gap-2.5 text-[#dfd2c2]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Visuals: Architecture Diagram, Screenshots & Walkthrough */}
        {(project.hasArchitectureDiagram || project.screenshots?.length > 0 || project.demoVideo) && (
          <section className="space-y-4">
            <h2 className="font-serif text-xl font-bold">Visuals &amp; Screenshots</h2>

            {project.hasArchitectureDiagram && <CodeRoundArchitectureDiagram />}

            {project.screenshots?.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.caption}
                    className="rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 overflow-hidden flex flex-col"
                  >
                    {shot.src ? (
                      <button
                        type="button"
                        onClick={() => setActiveShot(shot)}
                        className="w-full aspect-video overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#d89b52]"
                      >
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          width="800"
                          height="450"
                          loading="lazy"
                          className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                        />
                      </button>
                    ) : (
                      <div className="w-full aspect-video bg-[#14100d] border-b border-[#f5ead9]/10 flex flex-col items-center justify-center gap-2 p-4 text-center">
                        <ImageIcon className="w-7 h-7 text-[#d89b52]/70" />
                        <span className="text-xs text-[#b5a594] max-w-xs">
                          Screenshot preview slot ({shot.caption})
                        </span>
                      </div>
                    )}
                    <figcaption className="p-3.5 text-xs sm:text-sm text-[#d6c7b4]">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {project.demoVideo?.src && (
              <figure className="rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 overflow-hidden">
                <video
                  controls
                  width="960"
                  height="540"
                  className="w-full aspect-video bg-black"
                >
                  <source src={project.demoVideo.src} />
                </video>
                <figcaption className="p-3.5 text-xs sm:text-sm text-[#d6c7b4]">
                  {project.demoVideo.caption}
                </figcaption>
              </figure>
            )}
          </section>
        )}

        {/* Built vs. Planned (CodeRound) */}
        {project.roadmap && (
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold">Project Status: Built vs. Planned</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-5 rounded-xl bg-[#14100d]/85 border border-emerald-500/30 space-y-3">
                <h3 className="inline-flex items-center gap-2 font-serif text-lg font-bold text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Done (Implemented)</span>
                </h3>
                <ul className="space-y-2 text-[#d6c7b4]">
                  {project.roadmap.done.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold" aria-hidden="true">&#10003;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-[#14100d]/85 border border-[#d89b52]/30 space-y-3">
                <h3 className="inline-flex items-center gap-2 font-serif text-lg font-bold text-[#d89b52]">
                  <Clock className="w-5 h-5" />
                  <span>Next (Planned)</span>
                </h3>
                <ul className="space-y-2 text-[#d6c7b4]">
                  {project.roadmap.next.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#d89b52] font-bold" aria-hidden="true">&rarr;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Challenge & Learning */}
        {project.challenge && (
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold">Challenge &amp; Learning</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[#d89b52] font-semibold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Problem</span>
                </div>
                <p className="text-[#c7b8a7] leading-relaxed">{project.challenge.problem}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[#d89b52] font-semibold">
                  <Wrench className="w-4 h-4" />
                  <span>What I Did</span>
                </div>
                <p className="text-[#c7b8a7] leading-relaxed">{project.challenge.solution}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#14100d]/85 border border-emerald-500/25 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-emerald-400 font-semibold">
                  <Lightbulb className="w-4 h-4" />
                  <span>What I Learned</span>
                </div>
                <p className="text-[#c7b8a7] leading-relaxed">{project.challenge.learning}</p>
              </div>
            </div>
          </section>
        )}

        {/* Architecture Overview */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold">Architecture Overview</h2>
          <div className={`grid grid-cols-1 gap-4 text-xs sm:text-sm ${project.architecture.length >= 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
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

        {/* 3-Role Access Model (RBAC) */}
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

        {/* Mongoose Models */}
        {project.models.length > 0 && (
          <section className="space-y-2.5">
            <h2 className="font-serif text-xl font-bold">{project.models.length} Mongoose Models</h2>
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

        {/* Grouped Tech Stack */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold">Tech Stack</h2>
          {project.stackGroups?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.stackGroups.map((group) => (
                <div
                  key={group.label}
                  className="p-4 rounded-xl bg-[#14100d]/85 border border-[#f5ead9]/15 space-y-2.5"
                >
                  <h3 className="font-mono text-xs text-[#d89b52] uppercase tracking-wider font-semibold">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1612] border border-[#f5ead9]/15 font-mono"
                      >
                        <TechLogo name={tech} className="w-4 h-4" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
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
          )}
        </section>

        <div className="p-4 rounded-xl bg-[#14100d] border border-[#d89b52]/40 text-xs sm:text-sm text-[#d89b52]">
          {project.note}
        </div>
      </article>

      {/* Native Screenshot Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveShot(null);
        }}
        onClose={() => setActiveShot(null)}
        aria-label={activeShot?.caption || 'Screenshot preview'}
        className="m-auto max-w-4xl w-[92vw] rounded-2xl bg-[#1c1612] text-[#f5ead9] border border-[#f5ead9]/20 p-4 backdrop:bg-black/80"
      >
        {activeShot && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-[#d6c7b4]">{activeShot.caption}</p>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                aria-label="Close screenshot preview"
                className="p-1.5 rounded-lg bg-[#14100d] border border-[#f5ead9]/20 text-[#f5ead9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={activeShot.src}
              alt={activeShot.caption}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-[#14100d]"
            />
          </div>
        )}
      </dialog>

      <Footer />
    </div>
  );
}
