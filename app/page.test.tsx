import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"

import Page from "@/app/page"

const BOOKING_URL = "https://cal.com/isaac-cullinane/1-1?overlayCalendar=true"

describe("Page", () => {
  it("renders the profile name and bio", () => {
    render(<Page />)

    expect(
      screen.getByRole("heading", { level: 1, name: /Isaac Cullinane/ })
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Sharing AI workflows for businesses/)
    ).toBeInTheDocument()
  })

  it("surfaces the AI scorecard as the primary CTA", () => {
    render(<Page />)

    const cta = screen.getByRole("link", {
      name: /See where AI can save you time/,
    })
    expect(cta).toHaveAttribute(
      "href",
      "https://www.convert-labs.com/scorecard"
    )
  })

  it("links every social profile", () => {
    render(<Page />)

    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/channel/UCUrw7rsQTWcmVPty72E5NIw"
    )
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/isaaccullinane"
    )
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/447401164344"
    )
  })

  it("offers a booking link to the call scheduler", () => {
    render(<Page />)

    expect(
      screen.getByRole("link", { name: /Book a call/ })
    ).toHaveAttribute("href", BOOKING_URL)
  })

  it("shows the portfolio slideshow", () => {
    render(<Page />)

    expect(
      screen.getByRole("link", { name: /Portfolio/ })
    ).toHaveAttribute("href", "https://www.convert-labs.com/work")
  })
})
