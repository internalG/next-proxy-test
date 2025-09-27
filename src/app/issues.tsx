// app/issues.tsx
"use client";

import useSWR from "swr";
import { PAGE_SIZE } from "./github";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function IssuesList({ page = 1 }: { page?: number }) {
  const key = `https://api.github.com/repos/reactjs/react-a11y/issues?per_page=${PAGE_SIZE}&page=${page}`;

  const { data, error, isLoading } = useSWR(key, fetcher);

  if (error) return <div>加载失败: {error.message}</div>;
  // fix the wrong loading state in ssr. data is pre-fetched in fallback.
  // https://swr.vercel.app/docs/with-nextjs#pre-rendering-with-default-data
  if (isLoading && !data) return <div>加载中…</div>;

  return (
    <ul className="space-y-3">
      {data.map((issue: any) => (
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
  );
}
