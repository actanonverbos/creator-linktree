import Image from "next/image"
import { CalendarClock, Sparkles } from "lucide-react"

import { InstagramIcon, YouTubeIcon } from "@/components/brand-icons"
import { LinkCard, type LinkCardProps } from "@/components/link-card"
import { ThemeToggle } from "@/components/theme-toggle"

const PROFILE = {
  name: "Isaac Cullinane",
  handle: "@isaaccullinane",
  bio: "Building high-converting landing pages & sharing what I learn along the way.",
}

const LINKS: LinkCardProps[] = [
  {
    href: "https://www.youtube.com/channel/UCUrw7rsQTWcmVPty72E5NIw",
    label: "YouTube",
    sublabel: "Watch my latest videos",
    icon: <YouTubeIcon className="size-6" />,
    chipClassName: "bg-[#FF0000]",
  },
  {
    href: "https://www.instagram.com/isaaccullinane",
    label: "Instagram",
    sublabel: "@isaaccullinane",
    icon: <InstagramIcon className="size-5" />,
    chipClassName:
      "bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)]",
  },
  {
    href: "https://www.convert-labs.com",
    label: "Convert Labs",
    sublabel: "Landing page design service",
    icon: <Sparkles className="size-5" />,
    chipClassName: "bg-gradient-to-br from-indigo-500 to-violet-600",
  },
  {
    href: "https://cal.com/isaac-cullinane/1-1?overlayCalendar=true",
    label: "Book a 1-on-1 Call",
    sublabel: "Grab a time that works for you",
    icon: <CalendarClock className="size-5" />,
    chipClassName: "bg-gradient-to-br from-emerald-500 to-teal-600",
    featured: true,
  },
]

export default function Page() {
  return (
    <main className="relative flex min-h-svh flex-col items-center overflow-hidden px-5 py-14">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-[-10%] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-5%] h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="flex w-full max-w-md flex-col items-center">
        {/* Profile */}
        <div className="relative">
          <Image
            src="/profile.jpeg"
            alt={PROFILE.name}
            width={112}
            height={112}
            priority
            className="size-28 rounded-full object-cover ring-4 ring-background shadow-lg"
          />
        </div>

        <h1 className="mt-5 text-2xl font-semibold tracking-tight">
          {PROFILE.name}
        </h1>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {PROFILE.handle}
        </p>
        <p className="mt-3 max-w-xs text-center text-sm leading-relaxed text-muted-foreground">
          {PROFILE.bio}
        </p>

        {/* Links */}
        <div className="mt-9 flex w-full flex-col gap-3">
          {LINKS.map((link) => (
            <LinkCard key={link.href} {...link} />
          ))}
        </div>

        <footer className="mt-12 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {PROFILE.name}
        </footer>
      </div>
    </main>
  )
}
