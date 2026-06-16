import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { track } from "@vercel/analytics/react"

import { PortfolioSlideshow } from "@/components/portfolio-slideshow"

function activeSrc(container: HTMLElement) {
  const imgs = Array.from(container.querySelectorAll("img"))
  return imgs
    .find((img) => img.className.includes("opacity-100"))
    ?.getAttribute("src")
}

describe("PortfolioSlideshow", () => {
  it("links out to the portfolio in a new tab", () => {
    render(<PortfolioSlideshow />)

    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("href", "https://www.convert-labs.com/work")
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noopener noreferrer")
  })

  it("renders all three case-study images", () => {
    const { container } = render(<PortfolioSlideshow />)

    const sources = Array.from(container.querySelectorAll("img")).map((img) =>
      img.getAttribute("src")
    )
    expect(sources).toEqual(["/work-1.png", "/work-2.png", "/work-3.png"])
  })

  it("tracks a portfolio event when clicked", async () => {
    const user = userEvent.setup()
    render(<PortfolioSlideshow />)

    await user.click(screen.getByRole("link"))

    expect(track).toHaveBeenCalledWith("portfolio")
  })

  describe("auto-rotation", () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it("advances to the next slide and wraps around on its interval", () => {
      const { container } = render(<PortfolioSlideshow />)
      expect(activeSrc(container)).toBe("/work-1.png")

      act(() => vi.advanceTimersByTime(4500))
      expect(activeSrc(container)).toBe("/work-2.png")

      act(() => vi.advanceTimersByTime(4500))
      expect(activeSrc(container)).toBe("/work-3.png")

      act(() => vi.advanceTimersByTime(4500))
      expect(activeSrc(container)).toBe("/work-1.png")
    })
  })
})
