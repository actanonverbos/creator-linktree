import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { track } from "@vercel/analytics/react"

import { TrackedLink } from "@/components/tracked-link"

describe("TrackedLink", () => {
  it("renders an anchor with the passed-through props and children", () => {
    render(
      <TrackedLink
        event="scorecard"
        href="https://example.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Scorecard"
      >
        Open
      </TrackedLink>
    )

    const link = screen.getByRole("link", { name: "Scorecard" })
    expect(link).toHaveAttribute("href", "https://example.com")
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noopener noreferrer")
    expect(link).toHaveTextContent("Open")
  })

  it("fires the analytics event with its event name and data on click", async () => {
    const user = userEvent.setup()
    render(
      <TrackedLink event="social" eventData={{ network: "YouTube" }} href="#">
        YouTube
      </TrackedLink>
    )

    await user.click(screen.getByRole("link", { name: "YouTube" }))

    expect(track).toHaveBeenCalledTimes(1)
    expect(track).toHaveBeenCalledWith("social", { network: "YouTube" })
  })

  it("omits event data when none is provided", async () => {
    const user = userEvent.setup()
    render(
      <TrackedLink event="scorecard" href="#">
        Go
      </TrackedLink>
    )

    await user.click(screen.getByRole("link"))

    expect(track).toHaveBeenCalledWith("scorecard", undefined)
  })

  it("still calls a caller-supplied onClick handler", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <TrackedLink event="book_call" href="#" onClick={onClick}>
        Book
      </TrackedLink>
    )

    await user.click(screen.getByRole("link", { name: "Book" }))

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(track).toHaveBeenCalledTimes(1)
  })
})
