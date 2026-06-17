import Link from "next/link"

const projects = [
  {
    name: "AEOScan",
    url: "https://aeoscan.net",
    description: "AI visibility audits for client sites — see what ChatGPT, Claude, Gemini & Perplexity say, then sell fixes & monitoring.",
    status: "Active",
    year: "2026",
    highlight: true,
  },
  {
    name: "AgentFast",
    url: "https://www.agentfast.dev",
    description: "Production AI starter kit for Next.js — auth, billing, embeds, API/webhooks, logs & guardrails already wired.",
    status: "Active",
    year: "2026",
  },
  {
    name: "GitHubRoast",
    url: "https://githubroast.app",
    description: "Drop a GitHub username for a brutally honest AI roast plus a custom meme to share.",
    status: "Active",
    year: "2026",
  },
  {
    name: "Time Tracker",
    url: "https://www.trytimetracker.com/",
    links: [
      { label: "Open", url: "https://www.trytimetracker.com/" },
      { label: "Source", url: "https://github.com/HustleCoding/time-tracker" },
    ],
    description: "Local-first desktop time tracking (Tauri + React)",
    status: "Open Source",
    year: "2025",
  },
  {
    name: "TYMR Digital",
    url: "https://www.tymr.digital/",
    description: "Track time, not complexity. One timer. Clean entries. Beautiful invoices. Built for freelancers who value focus over features.",
    status: "Active",
    year: "2026",
  },
  {
    name: "Am I Raining",
    url: "https://v0-weather-dashboard-pink.vercel.app",
    description: "Weather dashboard app",
    status: "Active",
    year: "2026",
  },
  {
    name: "tuned.today",
    url: "https://tuned.today",
    description: "Work in progress",
    status: "Active",
    year: "2026",
    highlight: true,
  },
  {
    name: "Paje.ai",
    url: "https://paje.ai",
    description: "AI-driven page optimization",
    status: "Active",
    year: "2025",
  },
  {
    name: "Deeproductivity",
    url: "https://deeproductivity.com",
    description: "High-performance focus tools",
    status: "Active",
    year: "2025",
  },
  {
    name: "MarketRoute",
    url: "https://getmarketroute.com",
    description: "GTM strategy automation",
    status: "Active",
    year: "2025",
  },
  {
    name: "UIforSaaS",
    url: "https://uiforsaas.dev",
    description: "Design systems for developers",
    status: "Sold",
    year: "2025",
  },
  {
    name: "Nunta Maria & Florin",
    url: "https://www.mariasiflorin.site",
    description: "Private wedding planning site for the big day.",
    status: "Active",
    year: "2026",
  },
  {
    name: "Web Dev Iași",
    url: "https://www.webdev-iasi.com",
    description: "Web development agency in Iași — sites that bring clients, shipped in three weeks.",
    status: "Active",
    year: "2025",
  },
  {
    name: "Louis Purple Iasi",
    url: "https://louispurpleiasi.com",
    description: "Specialized retail digital transformation",
    status: "Active",
    year: "2024",
  },
  {
    name: "Complex Cristina",
    url: "https://www.complexcristina.ro",
    description: "Booking site for a mountain retreat in Durău & Bicaz — cazare, restaurant & spa.",
    status: "Active",
    year: "2024",
  },
]

function StatusPill({ status, links }: { status: string; links?: { label: string; url: string }[] }) {
  if (links && links.length > 0) {
    return (
      <div className="flex gap-1.5">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-400 hover:bg-sky-500/20 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    )
  }

  const styles: Record<string, string> = {
    Active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    Building: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    "Open Source": "bg-sky-500/10 text-sky-700 dark:text-sky-400",
    Sold: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    WIP: "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  }

  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${styles[status] ?? "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400"}`}>
      {status}
    </span>
  )
}

export function ShippingLog() {
  return (
    <ul className="divide-y divide-border">
      {projects.map((project) => (
        <li key={project.name} className="flex items-start justify-between gap-6 py-4">
          <div className="min-w-0 flex-1">
            <Link
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm font-medium hover:text-muted-foreground transition-colors ${project.highlight ? "text-foreground" : ""}`}
            >
              {project.name}
            </Link>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{project.description}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0 pt-0.5">
            <StatusPill status={project.status} links={project.links} />
            <span className="text-xs text-muted-foreground tabular-nums">{project.year}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}
