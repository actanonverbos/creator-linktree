import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

export type LinkCardProps = {
  href: string
  label: string
  sublabel?: string
  icon: React.ReactNode
  /** Tailwind classes for the icon chip background. */
  chipClassName: string
  /** Adds a subtle primary highlight to draw attention (e.g. main CTA). */
  featured?: boolean
}

export function LinkCard({
  href,
  label,
  sublabel,
  icon,
  chipClassName,
  featured = false,
}: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center gap-4 rounded-2xl border bg-card p-3 pr-4",
        "transition-colors duration-200 hover:bg-accent hover:border-foreground/20",
        "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        featured && "border-primary/40 hover:border-primary/60"
      )}
    >
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl",
          chipClassName
        )}
      >
        {icon}
      </span>

      <span className="flex min-w-0 flex-col">
        <span className="leading-tight font-medium">{label}</span>
        {sublabel ? (
          <span className="truncate text-xs text-muted-foreground">{sublabel}</span>
        ) : null}
      </span>

      <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
    </a>
  )
}
