import { BrainCircuit, Code2, Compass, Database, Layout, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

const CATEGORY_ICONS = {
  languages: Code2,
  web: Layout,
  aiml: BrainCircuit,
  database: Database,
  tools: Wrench,
  other: Compass,
} as const;

export function Skills() {
  return (
    <section id="skills" className="border-b border-zinc-200 dark:border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
              Tools and technologies across my engineering workflow.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Verified languages, frameworks, ML libraries, and tools actively used in my projects and internships.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon =
              CATEGORY_ICONS[group.id as keyof typeof CATEGORY_ICONS] || Code2;

            return (
              <Reveal key={group.id} delay={index * 0.04}>
                <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20">
                  <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/[0.08] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-blue-600 dark:text-blue-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono-tabular">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-sm leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
