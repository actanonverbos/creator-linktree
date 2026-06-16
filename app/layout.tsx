import type { Metadata } from "next"
import { IBM_Plex_Mono, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://links.convert-labs.com"
const TITLE = "Isaac Cullinane | Links"
const DESCRIPTION =
  "Isaac Cullinane, founder of Convert Labs. Take the free AI scorecard, see recent website case studies, or book a call."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Isaac Cullinane",
    "Convert Labs",
    "AI scorecard",
    "AI workflows",
    "web design",
    "small business websites",
  ],
  authors: [{ name: "Isaac Cullinane", url: "https://www.convert-labs.com" }],
  creator: "Isaac Cullinane",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Isaac Cullinane",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/profile.jpeg",
        width: 640,
        height: 640,
        alt: "Isaac Cullinane",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@isaac_cullinane",
    images: ["/profile.jpeg"],
  },
  icons: { icon: "/profile.jpeg", apple: "/profile.jpeg" },
}

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
