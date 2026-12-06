import Footer from '../components/Footer.jsx';
import { useState } from 'react';
import {
  Award,
  CalendarDays,
  Handshake,
  Layers,
  Send,
  Sparkles,
  Trophy,
} from 'lucide-react';

// CHANGED: Removed unused Laptop, Code2, Users and Briefcase imports

import { PROFILE } from '../data/portfolioData.js';

import {
  CodeChefLogo,
  GitHubLogo,
  LeetCodeLogo,
  LinkedInLogo,
  TechLogo,
} from '../components/BrandLogos.jsx';

// CHANGED: Removed the entire COLLAB_OPTIONS array

const KEY_HIGHLIGHTS = [
  { icon: Trophy, value: '250+', label: 'DSA Problems' },
  { icon: Layers, value: '6+', label: 'Projects' },
  { icon: Award, value: '8.2', label: 'CGPA' },
  { icon: CalendarDays, value: '200+', label: 'LeetCode Days' },
];

const QUICK_STACK = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'Java',
  'C++',
  'Python',
  'Docker',
  'Git',
  'AWS (Basics)',
  'Tailwind CSS',
];

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="space-y-1">
        <p className="font-mono text-xs text-[#d89b52] uppercase tracking-wider">
          Get In Touch (/contact)
        </p>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold">
          Let’s Connect
        </h1>

        <p className="text-sm sm:text-base text-[#d6c7b4]">
          Based in {PROFILE.location} &bull; Open for Software
          Engineering &amp; Full-Stack Web Development Internships.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-sm items-stretch">

        {/* Left Card: Direct Links */}
        <div className="lg:col-span-5 p-7 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border border-[#f5ead9]/15 space-y-3.5 flex flex-col justify-between">

          <div className="space-y-3.5">

            <h2 className="font-serif text-2xl font-bold">
              Direct Links
            </h2>

            {/* Email */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/15">
              <span>
                Email: <strong>{PROFILE.email}</strong>
              </span>

              <button
                type="button"
                onClick={copyEmail}
                className="text-[#d89b52] font-bold cursor-pointer"
              >
                {copiedEmail ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Resume */}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#14100d] border border-[#d89b52]/40 hover:border-[#d89b52]"
            >
              <span className="font-semibold">
                Resume (PDF)
              </span>

              <span className="text-[#d89b52] font-semibold">
                Open Google Drive &#8599;
              </span>
            </a>

            {/* GitHub */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/15 hover:border-[#d89b52]"
            >
              <span className="inline-flex items-center gap-2.5">
                <GitHubLogo className="w-5 h-5" />
                GitHub
              </span>

              <span className="text-[#d89b52]">
                {PROFILE.githubHandle} &#8599;
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/15 hover:border-[#d89b52]"
            >
              <span className="inline-flex items-center gap-2.5">
                <LinkedInLogo className="w-5 h-5 text-[#0a66c2]" />
                LinkedIn
              </span>

              <span className="text-[#d89b52]">
                {PROFILE.name} &#8599;
              </span>
            </a>

            {/* LeetCode */}
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/15 hover:border-[#d89b52]"
            >
              <span className="inline-flex items-center gap-2.5">
                <LeetCodeLogo className="w-5 h-5 text-[#ffa116]" />
                LeetCode
              </span>

              <span className="text-[#d89b52]">
                {PROFILE.leetcodeHandle} &#8599;
              </span>
            </a>

            {/* CodeChef */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#14100d] border border-[#f5ead9]/15">

              <span className="inline-flex items-center gap-2.5">
                <CodeChefLogo className="w-5 h-5 text-[#d89b52]" />
                CodeChef
              </span>

              <span className="text-[#d89b52] font-semibold">
                {PROFILE.codechefRating} ({PROFILE.codechefStars})
              </span>

            </div>

          </div>
        </div>

        {/* Right Card */}
        <div className="lg:col-span-7 p-7 rounded-2xl bg-[#1c1612]/90 backdrop-blur-md border border-[#d89b52]/30 flex flex-col justify-between gap-5">

          {/* CHANGED: Only heading and availability badge retained */}
          <div className="flex flex-wrap items-center justify-between gap-2">

            <h2 className="inline-flex items-center gap-2.5 font-serif text-xl sm:text-2xl font-bold">
              <Handshake className="w-5 h-5 text-[#d89b52]" />
              <span>Work</span>
            </h2>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14100d] border border-emerald-500/40 text-xs text-emerald-400 font-medium">

              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              Open to Opportunities

            </span>

          </div>

          {/* CHANGED: All four collaboration cards removed */}

          <hr className="border-[#f5ead9]/10" />

          {/* Section 2: Key Highlights */}
          <div className="space-y-3">

            <h3 className="inline-flex items-center gap-2 font-serif text-lg sm:text-xl font-bold">
              <Sparkles className="w-4 h-4 text-[#d89b52]" />
              <span>Key Highlights</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

              {KEY_HIGHLIGHTS.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="p-3 rounded-xl bg-[#14100d]/85 border border-[#d89b52]/25 flex items-center gap-2.5"
                  >
                    <Icon className="w-5 h-5 text-[#d89b52] shrink-0" />

                    <div>

                      <div className="font-bold text-sm sm:text-base leading-tight text-[#f5ead9]">
                        {stat.value}
                      </div>

                      <div className="text-[11px] text-[#b5a594] leading-tight">
                        {stat.label}
                      </div>

                    </div>
                  </div>
                );
              })}

            </div>
          </div>

          <hr className="border-[#f5ead9]/10" />

          {/* Section 3: Tech Stack */}
          <div className="space-y-3">

            <h3 className="inline-flex items-center gap-2 font-serif text-lg sm:text-xl font-bold">
              <Layers className="w-4 h-4 text-[#d89b52]" />
              <span>Tech Stack (At a Glance)</span>
            </h3>

            <div className="flex flex-wrap gap-2 text-xs">

              {QUICK_STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14100d] border border-[#f5ead9]/15 text-[#f5ead9]"
                >
                  <TechLogo name={tech} className="w-4 h-4" />
                  <span>{tech}</span>
                </span>
              ))}

            </div>
          </div>

          {/* Bottom Banner CTA */}
          <div
            className="p-4 sm:p-5 rounded-xl border border-[#d89b52]/40 flex flex-wrap items-center justify-between gap-4"
            style={{
              background:
                'linear-gradient(90deg, rgba(46,32,20,0.85) 0%, rgba(28,22,18,0.92) 100%)',
            }}
          >

            <div className="flex items-start gap-3">

              <Send className="w-5 h-5 text-[#d89b52] mt-0.5 shrink-0" />

              <div>

                <div className="font-serif text-base sm:text-lg font-bold text-[#f5ead9]">
                  Let’s Build Something Together!
                </div>

                <p className="text-xs text-[#c7b8a7]">
                  Have an internship, project, or research
                  opportunity? I’d like to have it.
                </p>

              </div>
            </div>

          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
