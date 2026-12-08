import { ArrowLeft } from 'lucide-react';

interface NotFoundProps {
  pathname: string;
  onNavigateHome: () => void;
}

export function NotFound({ pathname, onNavigateHome }: NotFoundProps) {
  return (
    <main className="mx-auto flex min-h-[72vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <p className="text-sm font-medium text-blue-600 dark:text-blue-400 font-mono-tabular">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl text-balance">
        This page could not be found.
      </h1>
      <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        No portfolio route exists at <code className="font-mono-tabular text-zinc-800 dark:text-zinc-200">{pathname}</code>. Return to the main portfolio to explore Raj Singh&apos;s projects, experience, and resume.
      </p>
      <button
        type="button"
        onClick={onNavigateHome}
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return to Portfolio</span>
      </button>
    </main>
  );
}
