import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderGit2, Maximize2, X } from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE, ProjectItem } from '../data/portfolioData';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { Reveal } from './Reveal';

type FilterCategory = 'All' | 'Web & Frontend' | 'AI & ML';

function ProjectVisualPreview({
  type,
  title,
  screenshotPath,
  large = false,
  inModal = false,
}: {
  type: ProjectItem['previewType'];
  title: string;
  screenshotPath?: string;
  large?: boolean;
  inModal?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass = large
    ? 'min-h-[250px] sm:min-h-[300px] lg:h-full lg:min-h-[340px] w-full'
    : 'aspect-[16/10] w-full';

  if (screenshotPath && !imgFailed) {
    return (
      <div
        className={`relative ${
          inModal ? 'w-full overflow-hidden rounded-xl' : `${heightClass} overflow-hidden rounded-xl`
        } border border-zinc-200 dark:border-white/[0.08] bg-[#0B0F17]`}
      >
        <img
          src={screenshotPath}
          alt={`${title} — Live Application Screenshot`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={
            inModal
              ? 'w-full h-auto max-h-[420px] object-contain bg-[#0B0F17]'
              : 'h-full w-full object-cover object-left-top'
          }
        />
      </div>
    );
  }

  if (type === 'campus') {
    return (
      <div
        aria-label={`${title} application preview`}
        className={`relative ${heightClass} overflow-hidden rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-[#090B11] p-4 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.08] pb-2.5 text-[11px] text-zinc-600 dark:text-zinc-400">
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            BBAU Smart Campus Map · Route Explorer
          </span>
          <span className="font-mono-tabular">React · Google Maps API</span>
        </div>

        <svg viewBox="0 0 440 230" className="my-auto h-full w-full" role="img" aria-hidden="true">
          <defs>
            <pattern id="campus-grid-26" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                className="text-zinc-300 dark:text-zinc-800"
              />
            </pattern>
          </defs>
          <rect width="440" height="230" fill="url(#campus-grid-26)" rx="8" />

          {/* Secondary Campus Pathways */}
          <path
            d="M 45 70 L 385 162"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-zinc-300 dark:text-zinc-700"
          />
          <path
            d="M 110 28 L 285 202"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-zinc-300 dark:text-zinc-800"
          />

          {/* Active Navigation Route */}
          <path
            d="M 48 186 Q 135 152 205 114 T 386 52"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="7 6"
          />

          {/* Buildings */}
          <rect
            x="48"
            y="42"
            width="92"
            height="42"
            rx="7"
            className="fill-white dark:fill-[#131722] stroke-zinc-300 dark:stroke-white/15"
            strokeWidth="1.2"
          />
          <text
            x="94"
            y="67"
            textAnchor="middle"
            className="fill-zinc-800 dark:fill-zinc-200 text-[10px] font-medium"
          >
            Admin Block
          </text>

          <rect
            x="170"
            y="92"
            width="104"
            height="46"
            rx="7"
            className="fill-white dark:fill-[#131722] stroke-blue-500"
            strokeWidth="1.6"
          />
          <text
            x="222"
            y="119"
            textAnchor="middle"
            className="fill-blue-600 dark:fill-blue-400 text-[10px] font-semibold"
          >
            Engineering Block
          </text>

          <rect
            x="312"
            y="30"
            width="90"
            height="42"
            rx="7"
            className="fill-white dark:fill-[#131722] stroke-zinc-300 dark:stroke-white/15"
            strokeWidth="1.2"
          />
          <text
            x="357"
            y="55"
            textAnchor="middle"
            className="fill-zinc-800 dark:fill-zinc-200 text-[10px] font-medium"
          >
            Central Library
          </text>

          <rect
            x="284"
            y="156"
            width="108"
            height="40"
            rx="7"
            className="fill-white dark:fill-[#131722] stroke-zinc-300 dark:stroke-white/15"
            strokeWidth="1.2"
          />
          <text
            x="338"
            y="180"
            textAnchor="middle"
            className="fill-zinc-800 dark:fill-zinc-200 text-[10px] font-medium"
          >
            Science &amp; Hostels
          </text>

          {/* Route Pins */}
          <circle cx="48" cy="186" r="7.5" fill="#2563EB" />
          <circle cx="48" cy="186" r="3" fill="#FFFFFF" />
          <circle cx="386" cy="52" r="7.5" fill="#10B981" />
          <circle cx="386" cy="52" r="3" fill="#FFFFFF" />
        </svg>

        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200/70 dark:border-white/[0.06]">
          <span>Departments · Hostels · Bus Schedules · Emergency SOS</span>
          <span className="font-mono-tabular">Campus UI</span>
        </div>
      </div>
    );
  }

  if (type === 'omnivision') {
    return (
      <div
        aria-label={`${title} application preview`}
        className={`relative ${heightClass} overflow-hidden rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-[#090B11] p-4 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.08] pb-2.5 text-[11px] text-zinc-600 dark:text-zinc-400">
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            OmniVision AI · Streamlit Workspace
          </span>
          <span className="font-mono-tabular">ViT + BLIP</span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-3 py-2">
          <div className="col-span-5 flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 dark:border-white/15 bg-white/80 dark:bg-[#131722] p-3 text-center">
            <div className="h-10 w-10 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center">
              <div className="h-4 w-4 rounded-sm bg-blue-600 dark:bg-blue-400" />
            </div>
            <span className="mt-2 text-[10px] font-medium text-zinc-800 dark:text-zinc-200">
              Uploaded Image
            </span>
            <span className="text-[9px] text-zinc-500 font-mono-tabular">224×224 Tensor</span>
          </div>

          <div className="col-span-7 flex flex-col justify-center space-y-2.5">
            <div>
              <div className="flex justify-between text-[10px] text-zinc-700 dark:text-zinc-300 font-mono-tabular">
                <span>ViT Classification</span>
                <span>Top-5 Labels</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-blue-600 dark:bg-blue-500" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-zinc-600 dark:text-zinc-400 font-mono-tabular">
                <span>Secondary Candidate</span>
                <span>Ranked Score</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full w-1/3 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              </div>
            </div>
            <div className="rounded-md border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#131722] px-2.5 py-1.5 text-[10px] text-zinc-600 dark:text-zinc-300">
              Image-to-Text Caption via Salesforce BLIP
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200/70 dark:border-white/[0.06]">
          <span>Classification &amp; Image Captioning</span>
          <span className="font-mono-tabular">HuggingFace</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} research visual`}
      className={`relative ${heightClass} overflow-hidden rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-[#090B11] p-4 flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.08] pb-2.5 text-[11px] text-zinc-600 dark:text-zinc-400">
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          Force Plate Signal &amp; Pattern Analysis
        </span>
        <span className="font-mono-tabular">NIT Bhopal</span>
      </div>

      <svg viewBox="0 0 360 130" className="my-auto w-full" role="img" aria-hidden="true">
        <line
          x1="20"
          y1="108"
          x2="345"
          y2="108"
          stroke="currentColor"
          strokeWidth="1"
          className="text-zinc-300 dark:text-zinc-700"
        />
        <line
          x1="20"
          y1="22"
          x2="20"
          y2="108"
          stroke="currentColor"
          strokeWidth="1"
          className="text-zinc-300 dark:text-zinc-700"
        />
        <path
          d="M 24 96 C 65 96, 85 88, 110 56 C 128 32, 145 25, 165 62 C 185 98, 210 100, 238 48 C 258 18, 278 36, 302 82 C 316 98, 332 96, 344 96"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 24 98 C 75 94, 115 44, 160 66 C 205 90, 240 34, 285 72 C 308 92, 328 96, 344 97"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          className="text-zinc-400 dark:text-zinc-500"
        />
        <circle cx="143" cy="36" r="4" fill="#2563EB" />
        <circle cx="258" cy="28" r="4" fill="#2563EB" />
      </svg>

      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200/70 dark:border-white/[0.06]">
        <span>Preprocessing &amp; Feature Evaluation</span>
        <span className="font-mono-tabular">Python · ML</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const { repos, loading, isLive, error } = useGitHubRepos();

  const filteredProjects =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const showLeadSplit = filter === 'All' && filteredProjects.length > 0;
  const leadProject = showLeadSplit ? filteredProjects[0] : null;
  const secondaryProjects = showLeadSplit ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section id="projects" className="border-b border-zinc-200 dark:border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        {/* Section Header + Interactive Filter */}
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
                Projects engineered from research and real campus problems.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 self-start rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-[#0D0F16] p-1"
            >
              {(['All', 'Web & Frontend', 'AI & ML'] as FilterCategory[]).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    filter === category
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Lead Full-Width Showcase Card (when viewing All) */}
        {leadProject && (
          <Reveal className="mt-10">
            <article className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 sm:p-8 transition-colors hover:border-zinc-300 dark:hover:border-white/[0.16]">
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setActiveProject(leadProject)}
                    aria-label={`Inspect ${leadProject.title} details`}
                    className="group relative block h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
                  >
                    <ProjectVisualPreview
                      type={leadProject.previewType}
                      title={leadProject.title}
                      screenshotPath={leadProject.screenshotPath}
                      large
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>Case Study</span>
                    </span>
                  </button>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-blue-600 dark:text-blue-400">
                        01 · {leadProject.category}
                      </span>
                      <span className="font-mono-tabular">{leadProject.timeframe}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-zinc-950 dark:text-white sm:text-3xl">
                      {leadProject.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {leadProject.summary}
                    </p>

                    <div className="mt-5 border-t border-zinc-200 dark:border-white/[0.08] pt-4">
                      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        Key Contribution
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {leadProject.contribution[0]} {leadProject.contribution[1]}
                      </p>
                    </div>

                    <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                      {leadProject.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200 dark:border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(leadProject)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-white px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {leadProject.githubUrl && (
                      <a
                        href={leadProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Showcase Pair */}
        <div
          className={`mt-6 grid grid-cols-1 gap-6 ${
            secondaryProjects.length === 1 ? 'lg:grid-cols-1 max-w-3xl' : 'lg:grid-cols-2'
          }`}
        >
          {secondaryProjects.map((project, idx) => {
            const displayIndex = showLeadSplit ? idx + 2 : idx + 1;
            return (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-6 transition-colors hover:border-zinc-300 dark:hover:border-white/[0.16]">
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className="group relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
                    >
                      <ProjectVisualPreview
                        type={project.previewType}
                        title={project.title}
                        screenshotPath={project.screenshotPath}
                      />
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Case Study</span>
                      </span>
                    </button>

                    <div className="mt-5 flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-blue-600 dark:text-blue-400">
                        {String(displayIndex).padStart(2, '0')} · {project.category}
                      </span>
                      <span className="font-mono-tabular">{project.timeframe}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.summary}
                    </p>

                    <div className="mt-4 border-t border-zinc-200 dark:border-white/[0.08] pt-3">
                      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        My Contribution
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.contribution[0]}
                      </p>
                    </div>

                    <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200 dark:border-white/[0.08] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Repo</span>
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Code private (NIT Bhopal research)
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Live GitHub Repositories Strip */}
        <Reveal className="mt-16 border-t border-zinc-200 dark:border-white/[0.08] pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                Public GitHub Repositories
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {loading
                  ? 'Fetching public repositories from GitHub...'
                  : isLive
                  ? `Synced live from github.com/${PROFILE.githubUsername}`
                  : error || `Verified repositories from github.com/${PROFILE.githubUsername}`}
              </p>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>View profile on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {repos.slice(0, 4).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0F16] p-4 hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                      {repo.name}
                    </p>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                    {repo.description || 'Public project repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-200/70 dark:border-white/[0.06] pt-2.5 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono-tabular">
                  <span>{repo.language || 'Code'}</span>
                  <span>
                    {new Date(repo.updated_at).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0D0F16] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {activeProject.category} · {activeProject.timeframe}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1.5 font-display text-2xl font-bold text-zinc-950 dark:text-white"
              >
                {activeProject.title}
              </h3>
            </div>

            <div className="mt-5">
              <ProjectVisualPreview
                type={activeProject.previewType}
                title={activeProject.title}
                screenshotPath={activeProject.screenshotPath}
                inModal
              />
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                  Overview
                </h4>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-300">{activeProject.summary}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                  Problem Being Solved
                </h4>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-300">
                  {activeProject.problemSolved}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                  My Contribution
                </h4>
                <ul className="mt-2 space-y-2 text-zinc-600 dark:text-zinc-300">
                  {activeProject.contribution.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                  Technology Stack
                </h4>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">
                  {activeProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 dark:border-white/[0.08] pt-4">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {activeProject.sourceNote}
                </span>

                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>Open GitHub Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
