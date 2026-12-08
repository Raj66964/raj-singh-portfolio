import { Award, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, MILESTONES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function CertificationsMilestones() {
  return (
    <section id="certifications" className="border-b border-zinc-200 dark:border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        {/* Compact Certifications Grid */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
              Verified Certifications
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Industry and institutional certifications across artificial intelligence, prompt engineering, IoT, and data science.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.04}>
              <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-5 flex flex-col justify-between transition-colors hover:border-zinc-300 dark:hover:border-white/20">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {cert.issuer}
                    </p>
                    <Award
                      className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-zinc-950 dark:text-white">
                    {cert.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {cert.focus}
                  </p>
                </div>

                <p className="mt-4 border-t border-zinc-200/70 dark:border-white/[0.06] pt-3 text-[11px] text-zinc-500 dark:text-zinc-400">
                  {cert.verificationNote}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Verified Milestones */}
        <div id="achievements" className="mt-16 border-t border-zinc-200 dark:border-white/[0.08] pt-14">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Track Record
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl text-balance">
                Verified Milestones
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {MILESTONES.map((milestone, idx) => (
              <Reveal key={milestone.id} delay={idx * 0.05}>
                <article className="h-full rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-tabular">
                        {milestone.context}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-zinc-950 dark:text-white">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {milestone.detail}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
