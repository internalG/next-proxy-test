// app/page.tsx
import IssuesList from "./issues";

export default function Page() {
  return (
    <main className="max-w-2xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">React a11y Issues</h1>
      <IssuesList page={1} />
    </main>
  );
}
