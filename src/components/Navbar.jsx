import { NavLink, Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData.js';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/education', label: 'Education' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({
  sceneMode,
  onCycleScene,
  rainEnabled,
  onToggleRain,
}) {
  return (
    <header className="sticky top-0 z-30 w-full bg-[#14100d]/70 backdrop-blur-md border-b border-[#f5ead9]/15">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 font-semibold text-xl sm:text-2xl tracking-tight text-[#f5ead9]"
        >
          <img
            src="/images/mb-logo.jpg"
            alt="Mehak Bera MB Logo"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover border border-[#d89b52]/40 shrink-0"
          />
          <span className="font-serif">Mehak Bera</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-8 text-sm sm:text-[15px]">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'pb-1 text-[#d89b52] font-semibold border-b-2 border-[#d89b52]'
                  : 'pb-1 text-[#d6c7b4] hover:text-[#f5ead9] transition-colors'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full bg-[#d89b52] text-[#14100d] font-bold hover:opacity-90 transition-opacity"
          >
            Resume &#8599;
          </a>
          <button
            type="button"
            onClick={onCycleScene}
            className="px-4 py-2 rounded-full bg-[#1c1612]/90 border border-[#d89b52]/45 text-[#f5ead9] cursor-pointer hover:border-[#d89b52] transition-colors"
          >
            Scene: {sceneMode}
          </button>
          <button
            type="button"
            onClick={onToggleRain}
            className="px-4 py-2 rounded-full bg-[#1c1612]/90 border border-[#f5ead9]/20 text-[#f5ead9] cursor-pointer hover:border-[#f5ead9]/45 transition-colors"
          >
            Rain FX: {rainEnabled ? 'On' : 'Off'}
          </button>
        </div>
      </div>
    </header>
  );
}
