import { StatusBadge } from "@/components/status-badge"
import { ShippingLog } from "@/components/shipping-log"
import { GithubContributions } from "@/components/github-contributions"
import { AgentFooter } from "@/components/agent-footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
        {/* Header */}
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">Florin</h1>
            <StatusBadge />
          </div>
          <p className="text-base text-muted-foreground">AI Code Orchestrator. Agentic Engineer.</p>
        </header>

        {/* Mission */}
        <section className="mb-20">
          <p className="text-sm leading-relaxed text-foreground/75 max-w-prose">
            Extreme ownership, high-velocity shipping. Based in Iasi, Romania; Codex is my main agentic coding tool for
            now.
          </p>
        </section>

        {/* Shipping Log */}
        <section className="mb-20">
          <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-6">Shipping Log</h2>
          <ShippingLog />
        </section>

        {/* GitHub Activity */}
        <section className="mb-20">
          <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-6">GitHub Activity</h2>
          <GithubContributions username="HustleCoding" />
        </section>

        {/* Technical Toolkit */}
        <section className="mb-20">
          <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">Technical Toolkit</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            React, Next.js, TypeScript, Tailwind CSS, Supabase, PostgreSQL, OpenAI API, Codex, Claude Code, Cursor, V0
          </p>
        </section>

        {/* Agent Footer */}
        <AgentFooter />
      </article>
    </main>
  )
}
