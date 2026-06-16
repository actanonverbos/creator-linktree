"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { track } from "@vercel/analytics/react"

import { cn } from "@/lib/utils"

const IMAGES = ["/work-1.png", "/work-2.png", "/work-3.png"]
const HREF = "https://www.convert-labs.com/work"

export function PortfolioSlideshow() {
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % IMAGES.length),
      4500
    )
    return () => clearInterval(id)
  }, [])

  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("portfolio")}
      className="group relative block h-72 overflow-hidden rounded-2xl border border-border focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      {IMAGES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="(max-width: 448px) 100vw, 448px"
          priority={i === 0}
          className={cn(
            "object-cover transition-opacity duration-1000 ease-in-out",
            i === index ? "opacity-100" : "opacity-0"
          )}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 via-45% to-transparent" />

      {/* progress dots */}
      <div className="absolute top-3 right-3 flex gap-1.5">
        {IMAGES.map((src, i) => (
          <span
            key={src}
            className={cn(
              "size-1.5 rounded-full transition-colors duration-300",
              i === index ? "bg-white" : "bg-white/40"
            )}
          />
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <span className="flex flex-col">
          <span className="font-medium text-white">Portfolio</span>
          <span className="text-xs text-white/80">Website case studies</span>
        </span>
        <ArrowUpRight className="size-4 shrink-0 text-white transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </a>
  )
}
