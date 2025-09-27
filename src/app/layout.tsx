// app/layout.tsx
import { SWRConfig } from "swr";
import { getIssues } from "./github";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 在服务端预取第一页的数据，这是种旧写法，被use hooks取代
  // const issuesPage1 = await getIssues(1);

  return (
    <html lang="en">
      <body>
        <SWRConfig
          value={{
            // 预填充 fallback 数据，提供数据的时候不使用 await 是 react 19+ 的新特性，React’s use hook。
            // https://nextjs.org/docs/app/guides/single-page-applications#using-reacts-use-within-a-context-provider
            // 在 React 19 中，use = await 的 UI 版本，它能直接让渲染过程等待异步结果。
            fallback: {
              "https://api.github.com/repos/reactjs/react-a11y/issues?per_page=5&page=1":
                getIssues(1),
            },
          }}
        >
          {children}
        </SWRConfig>
      </body>
    </html>
  );
}
