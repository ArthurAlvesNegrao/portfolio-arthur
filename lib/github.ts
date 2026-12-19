/**
 * GitHub repositories, fetched at BUILD time (static export — there is no
 * server at runtime on GitHub Pages). The deploy workflow rebuilds daily,
 * so the list stays fresh without any client-side API calls or tokens in
 * the browser (architecture review §16.5 rate-limit concern, resolved by
 * construction). Any failure degrades to an empty list, never a broken build.
 */
export interface Repository {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
  url: string;
  homepage: string | null;
}

interface GithubRepoResponse {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
}

export function usernameFromUrl(url: string): string | null {
  const match = /github\.com\/([^/?#]+)/i.exec(url);
  return match?.[1] ?? null;
}

export async function getRepositories(username: string, limit = 6): Promise<Repository[]> {
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=30`,
      { headers, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return [];
    const repos = (await response.json()) as GithubRepoResponse[];
    return repos
      .filter(
        (repo) =>
          !repo.fork && !repo.archived && repo.name.toLowerCase() !== username.toLowerCase(),
      )
      .slice(0, limit)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        updatedAt: repo.pushed_at,
        url: repo.html_url,
        homepage: repo.homepage,
      }));
  } catch {
    return [];
  }
}
