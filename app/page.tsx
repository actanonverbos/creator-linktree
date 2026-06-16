import Image from "next/image"
import { ArrowUpRight, CalendarClock, Sparkles } from "lucide-react"

import { AboutDialog } from "@/components/about-dialog"
import { Availability } from "@/components/availability"
import {
  InstagramIcon,
  VerifiedBadge,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/brand-icons"
import { PortfolioSlideshow } from "@/components/portfolio-slideshow"
import { SectionLabel } from "@/components/section-label"
import { ThemeToggle } from "@/components/theme-toggle"
import { TrackedLink } from "@/components/tracked-link"
import { buttonVariants } from "@/components/ui/button"

const BOOKING_URL = "https://cal.com/isaac-cullinane/1-1?overlayCalendar=true"

const PROFILE = {
  name: "Isaac Cullinane",
  bio: "Sharing AI workflows for businesses and building websites that convert.",
}

const SCORECARD = {
  href: "https://www.convert-labs.com/scorecard",
  label: "See where AI can save you time",
  description: "Free 2-minute scorecard, built for your business",
}

const SOCIALS = [
  {
    href: "https://www.youtube.com/channel/UCUrw7rsQTWcmVPty72E5NIw",
    label: "YouTube",
    icon: <YouTubeIcon className="size-6" />,
  },
  {
    href: "https://www.instagram.com/isaaccullinane",
    label: "Instagram",
    icon: <InstagramIcon className="size-6" />,
  },
  {
    href: "https://wa.me/447401164344",
    label: "WhatsApp",
    icon: <WhatsAppIcon className="size-6" />,
  },
]

export default function Page() {
  return (
    <main className="flex min-h-svh justify-center px-4 py-6 sm:py-10">
      <div className="relative h-fit w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-7">
        {/* Top row: status + actions */}
        <div className="flex items-center justify-between gap-2">
          <Availability href={BOOKING_URL} />
          <div className="-mr-1.5 flex items-center">
            <AboutDialog />
            <ThemeToggle />
          </div>
        </div>

        {/* Profile */}
        <Image
          src="/profile.jpeg"
          alt={PROFILE.name}
          width={80}
          height={80}
          priority
          className="mt-5 size-16 rounded-2xl border border-border object-cover"
        />
        <h1 className="mt-4 flex items-center gap-1.5 text-xl font-semibold tracking-tight">
          {PROFILE.name}
          <VerifiedBadge className="size-[18px] text-primary" />
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          {PROFILE.bio}
        </p>

        {/* Socials + quick book */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => (
              <TrackedLink
                key={social.href}
                event="social"
                eventData={{ network: social.label }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="-m-1 p-1 text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                {social.icon}
              </TrackedLink>
            ))}
          </div>
          <TrackedLink
            event="book_call"
            eventData={{ source: "header" }}
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "secondary" })}
          >
            <CalendarClock />
            Book a call
          </TrackedLink>
        </div>

        {/* AI */}
        <SectionLabel label="AI" className="mt-8" />
        <TrackedLink
          event="scorecard"
          href={SCORECARD.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 flex w-full items-center gap-4 rounded-2xl bg-primary p-5 text-primary-foreground shadow-lg shadow-primary/30 transition-shadow duration-200 hover:shadow-xl hover:shadow-primary/45 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <Sparkles className="size-5" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="leading-snug font-medium">{SCORECARD.label}</span>
            <span className="mt-0.5 text-xs text-primary-foreground/80">
              {SCORECARD.description}
            </span>
          </span>
          <ArrowUpRight className="ml-auto size-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </TrackedLink>

        {/* Website builds */}
        <SectionLabel label="Website builds" className="mt-8" />
        <p className="mt-4 text-sm text-foreground/80">
          Custom websites built to convert, launched in weeks.
        </p>
        <div className="mt-4">
          <PortfolioSlideshow />
        </div>
      </div>
    </main>
  )
}
