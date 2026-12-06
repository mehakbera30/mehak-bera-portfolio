import { Link } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  ArrowRight,
} from 'lucide-react';

import { PROFILE } from '../data/portfolioData.js';

import {
  GitHubLogo,
  LinkedInLogo,
  LeetCodeLogo,
  CodeChefLogo,
} from './BrandLogos.jsx';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Education', path: '/education' },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      url: PROFILE.github,
      Icon: GitHubLogo,
    },
    {
      name: 'LinkedIn',
      url: PROFILE.linkedin,
      Icon: LinkedInLogo,
    },
    {
      name: 'LeetCode',
      url: PROFILE.leetcode,
      Icon: LeetCodeLogo,
    },
    {
      name: 'CodeChef',
      url: 'https://www.codechef.com/users/mehakbera05',
      Icon: CodeChefLogo,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    // CHANGED: Full-width footer without rounded corners
    <footer className="w-full bg-[#14100d] border-t border-[#d89b52]/25 text-[#f5ead9]">

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-14 pb-7">

        {/* CHANGED: Four-column layout like WithUSync */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10 lg:gap-12">

          {/* COLUMN 1: Personal Branding */}
          <div className="space-y-5">

            <Link
              to="/"
              className="inline-block font-serif text-3xl font-bold text-[#d89b52]"
            >
              {PROFILE.name}.
            </Link>

            <p className="text-sm text-[#b5a594] leading-7">
              Computer Science undergraduate interested in
              full-stack development, problem-solving and
              building meaningful software solutions.
            </p>

            <div className="space-y-3 text-sm">

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-[#dfd2c2] hover:text-[#d89b52] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#d89b52] shrink-0" />
                <span className="break-all">
                  {PROFILE.email}
                </span>
              </a>

              <div className="flex items-center gap-3 text-[#b5a594]">
                <MapPin className="w-4 h-4 text-[#d89b52] shrink-0" />
                <span>Ghaziabad, Uttar Pradesh, India</span>
              </div>

            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="space-y-5">

            <h3 className="text-base font-semibold text-[#f5ead9]">
              Quick Links
            </h3>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-4"
            >
              {quickLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-[#b5a594] hover:text-[#d89b52] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

          </div>

          {/* COLUMN 3: Developer Profiles */}
          <div className="space-y-5">

            <h3 className="text-base font-semibold text-[#f5ead9]">
              Developer Profiles
            </h3>

            <div className="flex flex-col items-start gap-4">

              {socialLinks.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-[#b5a594] hover:text-[#d89b52] transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#d89b52]" />

                  <span>{name}</span>

                  <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}

            </div>
          </div>

          {/* COLUMN 4: Contact */}
          <div className="space-y-5">

            <h3 className="text-base font-semibold text-[#f5ead9]">
              Let's Connect
            </h3>

            <p className="text-sm text-[#b5a594] leading-7">
              Open to learning, contributing and collaborating
              on meaningful projects.
            </p>

            {/* Availability */}
            <div className="flex items-center gap-2.5 text-sm text-emerald-400">

              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>

              Open to Opportunities

            </div>

            <div className="flex flex-col items-start gap-4">

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#d89b52] hover:text-[#f5ead9] transition-colors"
              >
                Get in touch
              </Link>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#b5a594] hover:text-[#d89b52] transition-colors"
              >
                View Resume
              </a>

            </div>
          </div>
        </div>

        {/* CHANGED: Horizontal divider */}
        <div className="mt-12 border-t border-[#f5ead9]/10" />

        {/* Bottom Footer */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-5">

          {/* Copyright */}
          <p className="text-xs sm:text-sm text-[#b5a594] text-center md:text-left">
            &copy; {new Date().getFullYear()} {PROFILE.name}.
            All rights reserved.
          </p>

          {/* Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm text-[#b5a594]">

            <Link
              to="/"
              className="hover:text-[#d89b52] transition-colors"
            >
              Home
            </Link>

            <Link
              to="/projects"
              className="hover:text-[#d89b52] transition-colors"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              className="hover:text-[#d89b52] transition-colors"
            >
              Contact
            </Link>

            {/* Back to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="p-2 rounded-md border border-[#d89b52]/25 text-[#d89b52] hover:bg-[#d89b52]/10 hover:border-[#d89b52] transition-all cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>

          </div>
        </div>

        {/* Developer Credit */}
        <p className="mt-6 text-xs text-[#827468] leading-relaxed text-center md:text-left">
          Designed and developed by {PROFILE.name} using
          React and Tailwind CSS.
        </p>

      </div>
    </footer>
  );
}