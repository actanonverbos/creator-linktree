import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { track } from "@vercel/analytics/react"

import { Availability } from "@/components/availability"

describe("Availability", () => {
  it("shows the available status and a Bangkok clock", () => {
    render(<Availability />)

    expect(screen.getByText("Available")).toBeInTheDocument()
    // Rendered time is HH:MM followed by the ICT timezone label.
    expect(screen.getByText(/\d{2}:\d{2}\s*ICT/)).toBeInTheDocument()
  })

  it("renders a plain element (no link) when no href is given", () => {
    render(<Availability />)

    expect(screen.queryByRole("link")).not.toBeInTheDocument()
  })

  it("renders an external link when given an href", () => {
    render(<Availability href="https://cal.com/book" />)

    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("href", "https://cal.com/book")
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noopener noreferrer")
  })

  it("tracks a book_call event from the availability pill when clicked", async () => {
    const user = userEvent.setup()
    render(<Availability href="https://cal.com/book" />)

    await user.click(screen.getByRole("link"))

    expect(track).toHaveBeenCalledWith("book_call", { source: "available" })
  })
})
