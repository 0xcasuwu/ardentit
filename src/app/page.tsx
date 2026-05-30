// Landing page for ardentit.org — a one-person remote software/computer-science
// consultancy front. Pure static (no next/image, no server data) so it exports cleanly
// under `output: "export"` for Cloudflare Pages. Edit copy/contact below as the business evolves.

const SERVICES = [
  {
    title: "Software Engineering",
    body: "Backend, distributed systems, and application development for teams that need senior throughput without a full-time hire.",
  },
  {
    title: "Systems & Infrastructure",
    body: "Cloud architecture, CI/CD, and reliability work — designing for correctness first and scale second.",
  },
  {
    title: "Technical Advisory",
    body: "Architecture review, code audits, and pragmatic guidance on hard engineering decisions.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <main className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <header className="mb-16">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Ardent IT
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Software & systems consulting,
            <br className="hidden sm:block" /> built to last.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
            Independent computer-science consulting for remote and distributed
            teams. Practical engineering, clearly scoped, delivered well.
          </p>
        </header>

        <section className="grid gap-8 sm:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title}>
              <h2 className="text-base font-semibold text-zinc-100">
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{s.body}</p>
            </div>
          ))}
        </section>

        <footer className="mt-24 border-t border-zinc-800 pt-8 text-sm text-zinc-500">
          <p>
            Get in touch:{" "}
            <a
              href="mailto:hello@ardentit.org"
              className="font-medium text-zinc-300 underline-offset-4 hover:underline"
            >
              hello@ardentit.org
            </a>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} Ardent IT. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
