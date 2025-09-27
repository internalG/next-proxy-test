// lib/github.ts
export const PAGE_SIZE = 5;

export async function getIssues(page: number = 1) {
  const res = await fetch(
    `https://api.github.com/repos/reactjs/react-a11y/issues?per_page=${PAGE_SIZE}&page=${page}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      // 强制 no-store，避免 Next.js 默认缓存
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }

  return res.json();
}
