import {
  Briefcase,
  Code2,
  Compass,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { ABOUT_CONTENT, EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

const TECHNICAL_INTERESTS = [
  {
    title: 'Frontend Engineering',
    detail: 'Responsive component systems with React.js, JavaScript, Bootstrap, and clean CSS.',
  },
  {
    title: 'Computer Vision & AI',
    detail: 'Applied HuggingFace transformer pipelines for image classification and captioning.',
  },
  {
    title: 'Data & Associate Analysis',
    detail: 'Preprocessing datasets in Python and organizing records using MySQL and MS Excel.',
  },
  {
    title: 'Web Mapping & Campus Tools',
    detail: 'Connecting Google Maps API with structured directories for campus navigation.',
  },
];

export function AboutBento() {
  return (
    <section id="about" className="border-b border-zinc-200 dark:border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Identity &amp; Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
              Engineering thoughtful interfaces backed by analytical rigor.
            </h2>
          </div>
        </Reveal>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: About Me (7 cols) */}
          <Reveal className="lg:col-span-7">
            <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  About Me
                </h3>
                <p className="mt-3 text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
                  {ABOUT_CONTENT.lead}
                </p>
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-zinc-200 dark:border-white/[0.08] pt-4 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>Languages: {PROFILE.languages.join(' · ')}</span>
                </span>
                <span>Location: {PROFILE.location}</span>
              </div>
            </article>
          </Reveal>

          {/* Card 2: Education Anchor (5 cols) */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      Education
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-zinc-950 dark:text-white">
                      {EDUCATION.degree}
                    </h3>
                  </div>
                  <GraduationCap
                    className="h-5 w-5 shrink-0 text-zinc-400 dark:text-zinc-500"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {EDUCATION.institution}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 font-mono-tabular">
                  <span>{EDUCATION.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>CGPA {EDUCATION.cgpa}</span>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-zinc-200 dark:border-white/[0.08] pt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {EDUCATION.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Card 3: Internship Highlights (5 cols) */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                    Internship Highlights
                  </h3>
                  <Briefcase className="h-4 w-4 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
                </div>

                <div className="mt-5 space-y-5">
                  {EXPERIENCE.map((exp) => (
                    <div
                      key={exp.id}
                      className="border-t border-zinc-200/80 dark:border-white/[0.06] pt-4 first:border-t-0 first:pt-0"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {exp.role}
                        </p>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-tabular shrink-0">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-blue-600 dark:text-blue-400">
                        {exp.organization}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {exp.responsibilities[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#timeline"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <span>View full timeline</span>
                <span aria-hidden="true">→</span>
              </a>
            </article>
          </Reveal>

          {/* Card 4: Technical Interests (4 cols) */}
          <Reveal delay={0.12} className="lg:col-span-4">
            <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                  Technical Interests
                </h3>
                <Compass className="h-4 w-4 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
              </div>

              <ul className="mt-5 space-y-4">
                {TECHNICAL_INTERESTS.map((interest) => (
                  <li key={interest.title}>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {interest.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {interest.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Card 5: Core Skills & Verified Links (3 cols) */}
          <Reveal delay={0.16} className="lg:col-span-3">
            <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                    Core Stack
                  </h3>
                  <Code2 className="h-4 w-4 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                  <li>React.js &amp; JavaScript</li>
                  <li>HTML5, CSS3 &amp; Bootstrap</li>
                  <li>Python &amp; Machine Learning</li>
                  <li>HuggingFace &amp; Streamlit</li>
                  <li>MySQL, MS Excel &amp; Git</li>
                </ul>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-zinc-200 dark:border-white/[0.08] pt-4 text-xs">
                <p className="font-medium text-zinc-500 dark:text-zinc-400">Professional Links</p>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email Raj</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
