"use client"

import Image from "next/image"
import { ArrowUpRight, CalendarClock, Info } from "lucide-react"
import { track } from "@vercel/analytics/react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const BOOKING_URL = "https://cal.com/isaac-cullinane/1-1?overlayCalendar=true"

export function AboutDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-lg" aria-label="About Isaac">
          <Info className="size-5" />
        </Button>
      </DialogTrigger>

      <DialogContent className="flex flex-col gap-5 p-6 sm:max-w-md">
        <div className="flex items-center gap-4">
          <Image
            src="/profile.jpeg"
            alt="Isaac Cullinane"
            width={80}
            height={80}
            className="size-16 shrink-0 rounded-2xl border border-border object-cover"
          />
          <div className="min-w-0">
            <DialogTitle className="text-lg">Isaac Cullinane</DialogTitle>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Founder, Designer &amp; Developer
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            I&apos;m Isaac. For{" "}
            <span className="font-medium text-foreground">12 years</span>{" "}
            I&apos;ve built websites for small businesses. These days I also
            install AI workspaces and share the workflows I use to run my own
            studio.
          </p>
          <p>
            Sharp design, clean code, fast turnaround. No long discovery cycles
            and no bloated process. Just clear scope and predictable delivery.
          </p>
          <p>
            I take on a few clients at a time so each project gets real
            attention, and most stay on a monthly plan after launch. If you want
            something live and working, let&apos;s talk.
          </p>
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("book_call", { source: "about_dialog" })}
          className="group flex w-full items-center gap-4 rounded-2xl bg-primary p-4 text-primary-foreground shadow-lg shadow-primary/30 transition-shadow duration-200 hover:shadow-xl hover:shadow-primary/45 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <CalendarClock className="size-5" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="leading-tight font-medium">
              Book a one-on-one call
            </span>
            <span className="mt-0.5 text-xs text-primary-foreground/80">
              Let&apos;s discuss working together on your project
            </span>
          </span>
          <ArrowUpRight className="ml-auto size-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </DialogContent>
    </Dialog>
  )
}
