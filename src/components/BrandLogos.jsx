export function GitHubLogo({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInLogo({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function LeetCodeLogo({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.48 2.42a1.1 1.1 0 0 1 1.55 0l1.48 1.48a1.1 1.1 0 0 1-1.56 1.56l-.7-.7-5.6 5.6a2.8 2.8 0 0 0 0 3.96l4.06 4.06a2.8 2.8 0 0 0 3.96 0l1.2-1.2a1.1 1.1 0 1 1 1.56 1.56l-1.2 1.2a5 5 0 0 1-7.08 0L7.1 15.88a5 5 0 0 1 0-7.08l6.38-6.38Zm-2.24 9.9a1.1 1.1 0 0 1 1.1-1.1h7.72a1.1 1.1 0 1 1 0 2.2h-7.72a1.1 1.1 0 0 1-1.1-1.1Z" />
    </svg>
  );
}

export function CodeChefLogo({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 10a4 4 0 0 1 .4-7.9A4.5 4.5 0 0 1 12 1.5a4.5 4.5 0 0 1 5.6.6A4 4 0 0 1 18 10v5H6v-5Z" />
      <path d="M6 15h12v3a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-3Z" />
      <path d="M9.5 11.5v.5m5-.5v.5" />
    </svg>
  );
}

export function TechLogo({ name, className = 'w-7 h-7' }) {
  switch (name) {
    case 'React':
    case 'React.js':
    case 'React 19':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <text x="12.5" y="18" textAnchor="middle" fill="#14100d" fontSize="10" fontWeight="800" fontFamily="monospace">JS</text>
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="#539E43" />
          <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" fontFamily="monospace">JS</text>
        </svg>
      );
    case 'Express':
    case 'Express.js':
    case 'Express 5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4" fill="#1c1612" stroke="#f5ead9" strokeOpacity="0.3" />
          <text x="12" y="15.5" textAnchor="middle" fill="#f5ead9" fontSize="9.5" fontWeight="600" fontFamily="monospace">ex</text>
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5c2.8 3.6 4.2 6.8 4.2 10 0 3.4-1.6 5.8-4.2 7.8-2.6-2-4.2-4.4-4.2-7.8 0-3.2 1.4-6.4 4.2-10Z" fill="#47A248" />
          <path d="M12 19v3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" fill="#00758F" />
          <path d="M4.5 6.5v10.5c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V6.5" fill="none" stroke="#F29111" strokeWidth="1.6" />
          <path d="M4.5 11.8c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" fill="none" stroke="#00758F" strokeWidth="1.5" />
        </svg>
      );
    case 'C':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z" fill="#283593" />
          <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800" fontFamily="monospace">C</text>
        </svg>
      );
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z" fill="#00599C" />
          <text x="12" y="14.5" textAnchor="middle" fill="#fff" fontSize="7.2" fontWeight="800" fontFamily="monospace">C++</text>
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M11.8 3C8.5 3 8.8 4.4 8.8 4.4v1.8h3.6v.6H6.6S4 6.5 4 9.8c0 3.3 2.3 3.2 2.3 3.2h1.4v-1.7s-.1-2.3 2.2-2.3h3.9s2.1 0 2.1-2V4.8S16.2 3 11.8 3Z" fill="#3776AB" />
          <path d="M12.2 21c3.3 0 3-1.4 3-1.4v-1.8h-3.6v-.6h5.8s2.6.3 2.6-3c0-3.3-2.3-3.2-2.3-3.2h-1.4v1.7s.1 2.3-2.2 2.3h-3.9s-2.1 0-2.1 2v2.2S7.8 21 12.2 21Z" fill="#FFD43B" />
        </svg>
      );
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="m4 3 1.5 16.2L12 21l6.5-1.8L20 3H4Z" fill="#E34F26" />
          <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800" fontFamily="monospace">5</text>
        </svg>
      );
    case 'CSS':
    case 'Tailwind CSS':
    case 'Tailwind CSS 4':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="m4 3 1.5 16.2L12 21l6.5-1.8L20 3H4Z" fill="#1572B6" />
          <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800" fontFamily="monospace">3</text>
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <text x="12.5" y="17.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800" fontFamily="monospace">TS</text>
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#1c1612" stroke="#f89820" strokeOpacity="0.5" />
          <text x="12" y="15.5" textAnchor="middle" fill="#f89820" fontSize="8" fontWeight="800" fontFamily="monospace">JAVA</text>
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="5" y="9" width="3" height="2.6" fill="#2496ED" />
          <rect x="8.8" y="9" width="3" height="2.6" fill="#2496ED" />
          <rect x="12.6" y="9" width="3" height="2.6" fill="#2496ED" />
          <rect x="8.8" y="5.8" width="3" height="2.6" fill="#2496ED" />
          <rect x="12.6" y="5.8" width="3" height="2.6" fill="#2496ED" />
          <path d="M2.5 13h16.5c1.5 0 2.7-.8 3-2 .8.5 1.3 1.4.8 2.6-.9 2.7-3.6 4.9-8 4.9-5.6 0-10-2.1-12.3-5.5Z" fill="#2496ED" />
        </svg>
      );
    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="7.5" rx="8" ry="3" fill="#DC382D" />
          <path d="M4 11.5c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="#DC382D" strokeWidth="2" />
          <path d="M4 15.5c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="#DC382D" strokeWidth="2" />
        </svg>
      );
    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M21 4.5 12.4 20.3a.5.5 0 0 1-.8 0L3 4.5a.5.5 0 0 1 .6-.7l8.4 1.5 8.4-1.5a.5.5 0 0 1 .6.7Z" fill="#646CFF" />
          <path d="M16 3.5 10.2 12l2.4-.5-1.2 4.5 5.4-7.2-2.6.5L16 3.5Z" fill="#FFCA28" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="9" r="1.4" fill="#fff" />
          <circle cx="12" cy="15" r="1.4" fill="#fff" />
          <circle cx="15" cy="12" r="1.4" fill="#fff" />
          <path d="M12 9v6m0-6 3 3" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );
    case 'GitHub':
      return <GitHubLogo className={className} />;
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M17.5 2.5 9.6 9.8 5 6.2 3 7.3v9.4l2 1.1 4.6-3.6 7.9 7.3 3.5-1.7V4.2l-3.5-1.7Zm0 4.5v10l-5.2-5 5.2-5Z" fill="#007ACC" />
        </svg>
      );
    case 'AWS':
    case 'AWS (Basics)':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <text x="12" y="13" textAnchor="middle" fill="#FF9900" fontSize="8" fontWeight="800" fontFamily="monospace">AWS</text>
          <path d="M4 16.5c4.5 2.6 11.5 2.6 16 0" stroke="#FF9900" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-[#d89b52]/20 text-[#d89b52] font-mono text-xs font-bold">
          {name.slice(0, 2)}
        </span>
      );
  }
}
