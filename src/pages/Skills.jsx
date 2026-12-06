import { SKILL_GROUPS } from '../data/portfolioData.js';
import { TechLogo } from '../components/BrandLogos.jsx';
import Footer from '../components/Footer.jsx';

export default function Skills() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">
          Technical Toolkit (/skills)
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold">Skills &amp; Engineering Stack</h1>
        <p className="text-sm sm:text-base text-[#d6c7b4]">
          Full-stack web technologies paired with competitive programming and core CS fundamentals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        {SKILL_GROUPS.map((group) => (
          <section
            key={group.title}
            className={`p-6 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border space-y-4 ${
              group.highlight ? 'border-[#d89b52]/45' : 'border-[#f5ead9]/15'
            }`}
          >
            <div className="space-y-1">
              <h2 className="font-serif text-xl sm:text-2xl font-bold">{group.title}</h2>
              <p className="text-[#b5a594] text-xs sm:text-sm">{group.description}</p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#14100d] border border-[#f5ead9]/15"
                >
                  <TechLogo name={item} className="w-5 h-5" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Footer />
    </div>
  );
}
