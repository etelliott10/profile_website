export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
}

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/etelliott10/repos?sort=pushed&per_page=20&type=owner",
      {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github.v3+json" },
      }
    );

    if (!res.ok) return getFallbackRepos();

    const repos: GitHubRepo[] = await res.json();
    return repos
      .filter((r) => !r.fork && r.name !== "etelliott10")
      .slice(0, 6);
  } catch {
    return getFallbackRepos();
  }
}

function getFallbackRepos(): GitHubRepo[] {
  return [
    {
      id: 1,
      name: "recycle-lacrosse",
      description: "Community platform connecting donated lacrosse gear to players who need it.",
      html_url: "https://github.com/etelliott10",
      homepage: "https://recyclelacrosse.com",
      stargazers_count: 0,
      forks_count: 0,
      language: "TypeScript",
      topics: ["nextjs", "community", "lacrosse"],
      updated_at: new Date().toISOString(),
      fork: false,
    },
  ];
}
