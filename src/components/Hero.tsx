import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

interface HeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Hero({ theme, onToggleTheme, onOpenResume }: HeroProps) {
  const [imgSrc, setImgSrc] = useState(PROFILE.avatarPath);
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleImageError = () => {
    if (imgSrc === PROFILE.avatarPath && PROFILE.fallbackAvatarPath) {
      setImgSrc(PROFILE.fallbackAvatarPath);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-white/[0.08] studio-grid-bg"
    >
      {/* Subtle Radial Studio Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[120px] dark:bg-blue-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-120px] h-[360px] w-[360px] rounded-full bg-indigo-500/10 blur-[110px] dark:bg-indigo-500/12"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
        {/* Subtle Top Utility Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
              <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">B.Tech Computer Engineering · Class of 2026</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>

        {/* Editorial Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
                {PROFILE.headline}
              </p>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03] text-balance">
                Hi, I&apos;m Raj Singh.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
                {PROFILE.subheadline}
              </p>

              <p className="mt-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Seeking entry-level roles in {PROFILE.targetRoles.join(' · ')}
              </p>
            </div>

            <div className="mt-9 space-y-6">
              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 min-h-[44px] text-sm font-semibold text-white shadow-sm shadow-blue-600/25 hover:bg-blue-500 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#07080C]"
                >
                  <span>View My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/[0.04] px-5 py-3 min-h-[44px] text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Preview PDF</span>
                </button>
              </div>

              {/* Verified Social Links */}
              <div className="flex flex-wrap items-center gap-6 border-t border-zinc-200/80 dark:border-white/[0.08] pt-5 text-sm">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Raj Singh on LinkedIn"
                  className="inline-flex items-center gap-2 font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Raj Singh on GitHub"
                  className="inline-flex items-center gap-2 font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub (@{PROFILE.githubUsername})</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Framed Portrait Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 overflow-hidden rounded-[24px] border border-zinc-200 dark:border-white/[0.12] bg-[#11131B] shadow-2xl shadow-black/25 dark:shadow-black/60 aspect-square lg:aspect-auto lg:min-h-[380px]">
              {/* Subtle Inner Studio Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-black/75 z-10"
              />

              {!imgFailed ? (
                <picture className="block h-full w-full">
                  {imgSrc === PROFILE.avatarPath && (
                    <source srcSet={PROFILE.avatarWebpPath} type="image/webp" />
                  )}
                  <img
                    src={imgSrc}
                    alt="Raj Singh — Formal Studio Portrait"
                    width={900}
                    height={900}
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center p-8 text-center text-zinc-100">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/5">
                    <User className="h-10 w-10 text-zinc-300" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold">{PROFILE.fullName}</p>
                  <p className="mt-1 text-xs text-zinc-400">{PROFILE.headline}</p>
                </div>
              )}

              {/* Bottom Editorial Caption Overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6">
                <p className="font-display text-sm font-semibold text-white">
                  {PROFILE.fullName}
                </p>
                <p className="mt-0.5 text-xs text-zinc-300">
                  {EDUCATION.institution} · CGPA {EDUCATION.cgpa}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Editorial Index Bar */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-zinc-200 dark:border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Degree</p>
            <p className="mt-1 font-display text-base font-semibold text-zinc-950 dark:text-white">
              B.Tech Computer Engineering
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 font-mono-tabular">
              BBAU Lucknow · 2022–2026
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Academic Record</p>
            <p className="mt-1 font-display text-base font-semibold text-zinc-950 dark:text-white font-mono-tabular">
              {EDUCATION.cgpa} CGPA
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              Verified on Resume PDF
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Internships</p>
            <p className="mt-1 font-display text-base font-semibold text-zinc-950 dark:text-white">
              NIT Bhopal · HaxaCode
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              AI/ML Research &amp; Frontend UI
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Core Engineering</p>
            <p className="mt-1 font-display text-base font-semibold text-zinc-950 dark:text-white">
              React.js · Python · ML
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              JavaScript, HTML5, CSS3, MySQL, MS Excel
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
