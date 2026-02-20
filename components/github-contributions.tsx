"use client"

import { useEffect, useState } from "react"

interface ContributionDay {
  date: string
  count: number
  level: number
}

interface ContributionWeek {
  days: ContributionDay[]
}

interface ContributionData {
  totalContributions: number
  weeks: ContributionWeek[]
}

export function GithubContributions({ username }: { username: string }) {
  const [data, setData] = useState<ContributionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchContributions() {
      try {
        const response = await fetch(`/api/github?username=${username}`)
        if (!response.ok) {
          throw new Error("Failed to fetch contributions")
        }
        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
      } finally {
        setLoading(false)
      }
    }
    fetchContributions()
  }, [username])

  if (loading) {
    return (
      <div className="py-4">
        <p className="text-xs text-muted-foreground">Loading contributions...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-4">
        <p className="text-xs text-muted-foreground">
          Could not load contributions. Add GITHUB_TOKEN to environment variables.
        </p>
      </div>
    )
  }

  if (!data) return null

  const getLevelClass = (level: number) => {
    switch (level) {
      case 0:
        return "bg-zinc-100 dark:bg-zinc-800"
      case 1:
        return "bg-emerald-200 dark:bg-emerald-900"
      case 2:
        return "bg-emerald-300 dark:bg-emerald-700"
      case 3:
        return "bg-emerald-400 dark:bg-emerald-500"
      case 4:
        return "bg-emerald-500 dark:bg-emerald-400"
      default:
        return "bg-zinc-100 dark:bg-zinc-800"
    }
  }

  // Take the last 30 weeks for display
  const recentWeeks = data.weeks.slice(-30)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{data.totalContributions.toLocaleString()}</span>{" "}
          contributions in the last year
        </p>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          @{username}
        </a>
      </div>
      <div className="overflow-x-auto">
        <div className="flex gap-[3px]">
          {recentWeeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-[3px]">
              {week.days.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`w-[11px] h-[11px] rounded-sm ${getLevelClass(day.level)}`}
                  title={`${day.date}: ${day.count} contributions`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5 mt-3">
        <span className="text-[10px] text-muted-foreground">Less</span>
        <div className="flex gap-[3px]">
          {[0, 1, 2, 3, 4].map((level) => (
            <div key={level} className={`w-[11px] h-[11px] rounded-sm ${getLevelClass(level)}`} />
          ))}
        </div>
        <span className="text-[10px] text-muted-foreground">More</span>
      </div>
    </div>
  )
}
