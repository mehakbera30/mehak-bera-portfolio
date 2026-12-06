import { ACHIEVEMENTS, EDUCATION_HISTORY } from '../data/portfolioData.js';
import { CodeChefLogo, LeetCodeLogo } from '../components/BrandLogos.jsx';
import Footer from '../components/Footer.jsx';

export default function Education() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">
            Academic Background (/education)
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">Education Details</h1>
        </div>

        <div className="space-y-4">
          {EDUCATION_HISTORY.map((edu, index) => (
            <article
              key={edu.degree}
              className={`p-7 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border space-y-3 ${
                index === 0 ? 'border-[#d89b52]/45' : 'border-[#f5ead9]/15'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold">{edu.degree}</h2>
                  <p className="text-sm text-[#b5a594] mt-1">
                    {edu.institution} &bull; {edu.location}
                  </p>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#14100d] border border-[#d89b52]/40 font-mono text-xs sm:text-sm text-[#d89b52]">
                  {edu.period} &bull; {edu.score}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#d6c7b4]">
                <strong className="text-[#f5ead9]">Coursework:</strong> {edu.coursework}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">
            Milestones &amp; Recognition
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Internships, certifications &amp; achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          {ACHIEVEMENTS.map((item) => {
            const isLeetCode = item.title.startsWith('LeetCode');
            const isCodeChef = item.title.startsWith('CodeChef');
            return (
              <article
                key={item.title}
                className={`p-7 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border space-y-3 flex flex-col justify-between ${
                  item.highlight ? 'border-[#d89b52]/45' : 'border-[#f5ead9]/15'
                }`}
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-xs text-[#d89b52] uppercase">{item.tag}</span>
                  <div className="flex items-center gap-2.5">
                    {isLeetCode && <LeetCodeLogo className="w-6 h-6 text-[#ffa116] shrink-0" />}
                    {isCodeChef && <CodeChefLogo className="w-6 h-6 text-[#d89b52] shrink-0" />}
                    <h3 className="font-serif text-2xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-[#c7b8a7] leading-relaxed">{item.description}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 font-semibold">
                  <span>{item.footerLeft}</span>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#d89b52] hover:underline"
                    >
                      {item.footerRight}
                    </a>
                  ) : (
                    item.footerRight && <span className="text-[#d89b52]">{item.footerRight}</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <Footer />
    </div>
  );
}
