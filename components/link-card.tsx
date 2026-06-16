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
        "group relative flex items-center gap-4 rounded-2xl border bg-card/70 p-3 pr-4 shadow-sm backdrop-blur",
        "transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md",
        "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        featured && "border-primary/40 ring-1 ring-primary/20 hover:border-primary/60"
      )}
    >
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm",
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
