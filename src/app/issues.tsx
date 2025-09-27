// app/issues.tsx
"use client";

import useSWR from "swr";
import { PAGE_SIZE } from "./github";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function IssuesList({ page = 1 }: { page?: number }) {
  const key = `https://api.github.com/repos/reactjs/react-a11y/issues?per_page=${PAGE_SIZE}&page=${page}`;

  // 尽管是在客户端组件中使用 useSWR，但数据已经在服务端预取并通过 SWRConfig 的 fallback 提供
  // ‼️ 客户端组件 Pre-rendering 预渲染（服务器端首次加载）使用fallback数据输出seo友好的页面
  const { data, error, isLoading } = useSWR(key, fetcher);

  if (error) return <div>加载失败: {error.message}</div>;
  // fix the wrong loading state in ssr. data is pre-fetched in fallback.
  // https://swr.vercel.app/docs/with-nextjs#pre-rendering-with-default-data
  if (isLoading && !data) return <div>加载中…</div>;
  // 根据下面的文档，我们可以直接用 data，而不使用 isLoading 等状态检查
  // Since the initial fallback data is automatically handled by Next.js, you can now delete any conditional logic previously needed to check if data was undefined. When the data is loading, the closest <Suspense> boundary will be suspended.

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
