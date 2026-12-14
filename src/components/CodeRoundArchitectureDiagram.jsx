/**
 * Renders the Client -> Queue -> Worker -> Docker execution flow diagram for CodeRound.
 */
export default function CodeRoundArchitectureDiagram({ compact = false }) {
  const nodes = [
    {
      title: 'Client',
      subtitle: 'Monaco + WebSockets',
      badge: 'React / TS',
    },
    {
      title: 'Queue',
      subtitle: 'Redis + BullMQ',
      badge: 'Async Jobs',
    },
    {
      title: 'Worker',
      subtitle: 'Node.js Runner',
      badge: 'Job Consumer',
    },
    {
      title: 'Docker',
      subtitle: 'C++ / Java / Python',
      badge: 'CPU & Time Caps',
    },
  ];

  if (compact) {
    return (
      <div
        className="w-full aspect-video rounded-xl bg-[#14100d] border border-[#f5ead9]/15 p-3.5 flex flex-col justify-between overflow-hidden"
        role="img"
        aria-label="CodeRound architecture flow: Client to Queue to Worker to Docker"
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-[#b5a594]">
          <span className="text-[#d89b52] uppercase tracking-wider">System Flow</span>
          <span>Isolated Execution</span>
        </div>

        <svg
          viewBox="0 0 640 170"
          className="w-full h-auto"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="cr-arrow-compact"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#d89b52" />
            </marker>
          </defs>

          {nodes.map((node, idx) => {
            const x = 14 + idx * 160;
            return (
              <g key={node.title}>
                <rect
                  x={x}
                  y="24"
                  width="132"
                  height="118"
                  rx="12"
                  fill="#1c1612"
                  stroke={idx === 3 ? '#d89b52' : 'rgba(245,234,217,0.22)'}
                  strokeWidth="1.5"
                />
                <text
                  x={x + 66}
                  y="54"
                  textAnchor="middle"
                  fill="#d89b52"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {node.badge}
                </text>
                <text
                  x={x + 66}
                  y="86"
                  textAnchor="middle"
                  fill="#f5ead9"
                  fontSize="18"
                  fontFamily="serif"
                  fontWeight="700"
                >
                  {node.title}
                </text>
                <text
                  x={x + 66}
                  y="112"
                  textAnchor="middle"
                  fill="#c7b8a7"
                  fontSize="10.5"
                  fontFamily="sans-serif"
                >
                  {node.subtitle}
                </text>
                {idx < nodes.length - 1 && (
                  <line
                    x1={x + 135}
                    y1="83"
                    x2={x + 155}
                    y2="83"
                    stroke="#d89b52"
                    strokeWidth="2"
                    markerEnd="url(#cr-arrow-compact)"
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#b5a594]">
          <span>Client &rarr; Queue &rarr; Worker &rarr; Docker</span>
          <span className="text-emerald-400">Sandboxed</span>
        </div>
      </div>
    );
  }

  return (
    <figure className="p-5 sm:p-6 rounded-2xl bg-[#14100d]/90 border border-[#f5ead9]/15 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">
          Execution Pipeline Diagram
        </span>
        <span className="font-mono text-xs text-[#b5a594]">
          Client &rarr; Queue &rarr; Worker &rarr; Docker
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {nodes.map((node, index) => (
          <div
            key={node.title}
            className="relative p-4 rounded-xl bg-[#1c1612] border border-[#f5ead9]/15 space-y-1.5"
          >
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#d89b52] font-semibold">0{index + 1}</span>
              <span className="px-2 py-0.5 rounded bg-[#14100d] border border-[#f5ead9]/15 text-[#c7b8a7]">
                {node.badge}
              </span>
            </div>
            <div className="font-serif text-lg font-bold text-[#f5ead9]">{node.title}</div>
            <p className="text-xs text-[#c7b8a7]">{node.subtitle}</p>
          </div>
        ))}
      </div>

      <figcaption className="text-xs text-[#b5a594]">
        Code submissions flow from the collaborative Monaco client into a Redis + BullMQ queue, then execute in isolated Docker containers via dedicated workers.
      </figcaption>
    </figure>
  );
}
