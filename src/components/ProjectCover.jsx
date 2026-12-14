import CodeRoundArchitectureDiagram from './CodeRoundArchitectureDiagram.jsx';

/**
 * Displays a project card's 16:9 cover image, architecture diagram, or styled preview frame.
 */
export default function ProjectCover({ project }) {
  if (project.coverImage) {
    return (
      <div className="w-full aspect-video rounded-xl overflow-hidden border border-[#f5ead9]/15 bg-[#14100d]">
        <img
          src={project.coverImage}
          alt={project.coverAlt || `${project.title} preview`}
          width="640"
          height="360"
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (project.hasArchitectureDiagram) {
    return <CodeRoundArchitectureDiagram compact />;
  }

  return (
    <div className="w-full aspect-video rounded-xl bg-[#14100d] border border-[#f5ead9]/15 p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f5ead9]/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#f5ead9]/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#f5ead9]/15" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#b5a594]">
          {project.category}
        </span>
      </div>

      <div className="flex items-center gap-3 my-auto py-2">
        {project.slug === 'with-u-sync' && (
          <img
            src="/images/withusync-logo.png"
            alt=""
            className="w-10 h-10 rounded-lg object-contain bg-white/95 p-1 shrink-0"
          />
        )}
        <div className="space-y-1 min-w-0">
          <div className="font-serif text-lg font-bold text-[#f5ead9] truncate">
            {project.title}
          </div>
          <div className="text-xs text-[#b5a594] truncate">{project.tagline}</div>
        </div>
      </div>

      {project.previewTags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {project.previewTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-[#1c1612] border border-[#f5ead9]/12 text-[10px] font-mono text-[#d6c7b4]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
