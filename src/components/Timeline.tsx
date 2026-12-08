import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface TimelineEntry {
  id: string;
  kind: 'experience' | 'education';
  timeframe: string;
  badgeLabel: string;
  title: string;
  organization: string;
  location: string;
  points: string[];
}

const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: EXPERIENCE[0].id,
    kind: 'experience',
    timeframe: EXPERIENCE[0].duration,
    badgeLabel: EXPERIENCE[0].type,
    title: EXPERIENCE[0].role,
    organization: EXPERIENCE[0].organization,
    location: EXPERIENCE[0].location,
    points: EXPERIENCE[0].responsibilities,
  },
  {
    id: EXPERIENCE[1].id,
    kind: 'experience',
    timeframe: EXPERIENCE[1].duration,
    badgeLabel: EXPERIENCE[1].type,
    title: EXPERIENCE[1].role,
    organization: EXPERIENCE[1].organization,
    location: EXPERIENCE[1].location,
    points: EXPERIENCE[1].responsibilities,
  },
  {
    id: 'bbau-btech',
    kind: 'education',
    timeframe: EDUCATION.duration,
    badgeLabel: `CGPA ${EDUCATION.cgpa}`,
    title: EDUCATION.degree,
    organization: EDUCATION.institution,
    location: EDUCATION.location,
    points: EDUCATION.highlights,
  },
];

export function Timeline() {
  return (
    <section id="timeline" className="border-b border-zinc-200 dark:border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Experience &amp; Education
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
              Academic foundation paired with real-world internships.
            </h2>
          </div>
        </Reveal>

        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Continuous Vertical Rail */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 top-2 bottom-2 w-px bg-zinc-200 dark:bg-white/[0.12] md:left-[188px]"
          />

          <div className="space-y-8">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const Icon = entry.kind === 'education' ? GraduationCap : Briefcase;

              return (
                <Reveal key={entry.id} delay={idx * 0.06}>
                  <article className="relative grid grid-cols-1 gap-4 pl-10 md:grid-cols-[172px_1fr] md:gap-10 md:pl-0">
                    {/* Date & Metadata Column (Desktop) */}
                    <div className="md:text-right md:pr-6 md:pt-1">
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 font-mono-tabular">
                        {entry.timeframe}
                      </p>
                      <p className="mt-0.5 text-xs text-blue-600 dark:text-blue-400">
                        {entry.badgeLabel}
                      </p>
                    </div>

                    {/* Timeline Node Dot */}
                    <div
                      aria-hidden="true"
                      className="absolute left-1 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-blue-500/40 bg-[#F8FAFC] dark:bg-[#07080C] md:left-[178px]"
                    >
                      <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                    </div>

                    {/* Content Card */}
                    <div className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                            {entry.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            {entry.organization} · {entry.location}
                          </p>
                        </div>
                        <Icon
                          className="h-5 w-5 shrink-0 text-zinc-400 dark:text-zinc-500"
                          aria-hidden="true"
                        />
                      </div>

                      <ul className="mt-5 space-y-2.5 border-t border-zinc-200 dark:border-white/[0.08] pt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {entry.points.map((point, pointIdx) => (
                          <li key={pointIdx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
