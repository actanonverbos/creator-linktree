"use client"

import * as React from "react"
import { track } from "@vercel/analytics/react"

import { cn } from "@/lib/utils"

function bangkokTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bangkok",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date())
}

export function Availability({
  href,
  className,
}: {
  href?: string
  className?: string
}) {
  // Lazy init renders a time on the server; the client reconciles to the real
  // local value (hydration warning suppressed) and the interval keeps it live.
  const [time, setTime] = React.useState(bangkokTime)

  React.useEffect(() => {
    const id = setInterval(() => setTime(bangkokTime()), 30_000)
    return () => clearInterval(id)
  }, [])

  const classes = cn(
    "inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-3 py-1",
    href &&
      "transition-colors duration-200 hover:border-foreground/20 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
    className
  )

  const body = (
    <>
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
      </span>
      <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-primary uppercase dark:text-foreground">
        Available
      </span>
      <span aria-hidden="true" className="h-3 w-px bg-border" />
      <span
        suppressHydrationWarning
        className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground"
      >
        <span aria-hidden="true" className="text-sm leading-none">
          🇹🇭
        </span>
        {time} ICT
      </span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("book_call", { source: "available" })}
        className={classes}
      >
        {body}
      </a>
    )
  }

  return <div className={classes}>{body}</div>
}
