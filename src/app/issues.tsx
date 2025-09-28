// app/issues.tsx
"use client";

import useSWRInfinite from "swr/infinite";
import { getIssues, PAGE_SIZE } from "./github";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const getKey = (pageIndex: number, previousPageData: any[]) => {
  if (previousPageData && !previousPageData.length) return null; // reached the end
  return `https://api.github.com/repos/reactjs/react-a11y/issues?per_page=${PAGE_SIZE}&page=${
    pageIndex + 1
  }`;
};

const serverData = await getIssues(1); // page 1

export default function IssuesList() {
  // [`fallback` prop does not work for useSWRInfinite · Issue #2234 · vercel/swr](https://github.com/vercel/swr/issues/2234)
  const { data, error, isLoading, isValidating, size, setSize } =
    useSWRInfinite(getKey, fetcher, {
  fallbackData: [
    serverData
  ],
});

  if (error) return <div>加载失败: {error.message}</div>;
  if (isLoading && !data) return <div>加载中…</div>;

  const issues = data ? ([] as any[]).concat(...data) : [];
  const isEmpty = issues.length === 0;
  const isReachingEnd =
    isEmpty || (data && data[data.length - 1]?.length < PAGE_SIZE);

  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {issues.map((issue: any) => (
          <li
            key={issue.id}
            className="border p-3 rounded-xl shadow-sm hover:bg-gray-50"
          >
            <a
              href={issue.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold"
            >
              #{issue.number} {issue.title}
            </a>
            <p className="text-sm text-gray-500">作者: {issue.user.login}</p>
          </li>
        ))}
      </ul>
      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        disabled={isReachingEnd || isValidating}
        onClick={() => setSize(size + 1)}
      >
        {isValidating ? "加载中..." : isReachingEnd ? "没有更多了" : "加载更多"}
      </button>
    </div>
  );
}
