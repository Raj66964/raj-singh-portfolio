import { useEffect, useState } from 'react';
import { FALLBACK_GITHUB_REPOS, GitHubRepoSummary, PROFILE } from '../data/portfolioData';

interface UseGitHubReposResult {
  repos: GitHubRepoSummary[];
  loading: boolean;
  isLive: boolean;
  error: string | null;
}

const FEATURED_REPO_NAMES = new Set([
  'OmniVision-AI',
  'Bbausmartcampuswebsiteui',
  'Learning-React-js',
  'learning-java-script',
  'Lerning-HTML',
  'Learning-css',
]);

export function useGitHubRepos(): UseGitHubReposResult {
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(FALLBACK_GITHUB_REPOS);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=30&sort=updated`,
          {
            signal: controller.signal,
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`GitHub API returned status ${response.status}`);
        }

        const data: GitHubRepoSummary[] = await response.json();
        const meaningfulRepos = data
          .filter((repo) => !repo.fork)
          .filter((repo) => FEATURED_REPO_NAMES.has(repo.name) || Boolean(repo.description) || Boolean(repo.language))
          .slice(0, 6);

        if (meaningfulRepos.length > 0) {
          setRepos(meaningfulRepos);
          setIsLive(true);
          setError(null);
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setIsLive(false);
        setError('Showing verified snapshot (live GitHub API unavailable right now).');
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, []);

  return { repos, loading, isLive, error };
}
