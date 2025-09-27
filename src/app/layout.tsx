// app/layout.tsx
import { SWRConfig } from "swr";
import { getIssues } from "./github";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 在服务端预取第一页的数据
  // const issuesPage1 = await getIssues(1);

  return (
    <html lang="en">
      <body>
        <SWRConfig
          value={{
            // 预填充 fallback 数据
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
