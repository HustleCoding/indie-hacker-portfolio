"use client"

import { useState } from "react"

export function AgentFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      const response = await fetch("/llms.txt")
      const text = await response.text()
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <footer className="pt-12 border-t border-border">
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://github.com/HustleCoding"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://x.com/florin_dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            X / Twitter
          </a>
          <a
            href="mailto:florin.dobinciuc.dev@gmail.com"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Email
          </a>
          <a
            href="/llms.txt"
            target="_blank"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            rel="noreferrer"
          >
            llms.txt
          </a>
        </div>
        <button
          onClick={handleCopy}
          className="self-start text-xs px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-secondary transition-colors"
        >
          {copied ? "Copied!" : "Copy for AI"}
        </button>
      </div>
      <p className="text-[10px] text-muted-foreground mt-6">Machine-readable at /llms.txt</p>
    </footer>
  )
}
