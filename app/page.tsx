import Image from "next/image";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background/50 to-background px-6 py-16 font-sans text-foreground">
      <main className="w-full max-w-5xl">
        <section className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <Image src="/globe.svg" alt="logo" width={96} height={96} priority />

          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Shorten links. Track performance. Share everywhere.
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Create concise, memorable links with built-in analytics, custom aliases,
              and optional security features — all from a simple dashboard.
            </p>
          </div>

          <div className="flex w-full max-w-md gap-4">
            <a
              href="/sign-up"
              className="flex w-1/2 items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-95"
            >
              Get started
            </a>
          </div>
        </section>

        <section className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-card/50 p-6 text-center">
            <div className="mb-3 text-2xl">🔗</div>
            <h3 className="mb-1 text-lg font-semibold">Instant Short Links</h3>
            <p className="text-sm text-muted-foreground">
              Create short URLs in one click with copy-to-clipboard support.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card/50 p-6 text-center">
            <div className="mb-3 text-2xl">✍️</div>
            <h3 className="mb-1 text-lg font-semibold">Custom Aliases</h3>
            <p className="text-sm text-muted-foreground">
              Choose custom slugs for branded or memorable links.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card/50 p-6 text-center">
            <div className="mb-3 text-2xl">📊</div>
            <h3 className="mb-1 text-lg font-semibold">Analytics</h3>
            <p className="text-sm text-muted-foreground">
              View clicks, referrers, and trends in the dashboard.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card/50 p-6 text-center">
            <div className="mb-3 text-2xl">🔒</div>
            <h3 className="mb-1 text-lg font-semibold">Security & Controls</h3>
            <p className="text-sm text-muted-foreground">
              Protect links with passwords, expirations, and access rules.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
