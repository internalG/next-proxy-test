import { signIn } from "@/auth";

export default function Home() {
  return (
    <main>
      <form
      action={async () => {
        "use server";
        await signIn("GitHub");
      }}
    >
      <button type="submit">Sign In</button>
    </form>
    </main>
  )
}