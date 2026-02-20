const metrics = [
  { label: "Managed Spend", value: "$2.4M" },
  { label: "ROAS Lift", value: "+21%" },
  { label: "Automation Coverage", value: "83%" }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="inline-block rounded-full bg-accent/10 px-4 py-1 text-sm font-semibold text-accent">
          Portfolio Showcase MVP
        </p>
        <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-6xl">
          Agentic Mobile Ads Executor
        </h1>
        <p className="mt-4 max-w-2xl text-lg">
          A deployable product demo showing AI-agent campaign operations with explainable decisions, live KPI snapshots, and production-ready architecture.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {metrics.map((metric) => (
            <article key={metric.label} className="rounded-2xl border border-foreground/20 bg-white p-5 shadow-sm">
              <p className="text-sm uppercase tracking-wide text-foreground/70">{metric.label}</p>
              <p className="mt-2 text-3xl font-extrabold">{metric.value}</p>
            </article>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-foreground/20 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">What this repo demonstrates</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Typed Next.js app architecture aligned with Vercel deployment.</li>
            <li>Credential-safe repository defaults with secure gitignore policy.</li>
            <li>Clear foundation for agent workflows, API routes, and analytics views.</li>
          </ul>
        </section>
      </section>
    </main>
  );
}
