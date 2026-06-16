import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"

import { SectionLabel } from "@/components/section-label"

describe("SectionLabel", () => {
  it("renders the provided label text", () => {
    render(<SectionLabel label="Website builds" />)

    expect(screen.getByText("Website builds")).toBeInTheDocument()
  })

  it("merges custom classes onto the wrapper", () => {
    const { container } = render(
      <SectionLabel label="AI" className="mt-8" />
    )

    expect(container.firstChild).toHaveClass("mt-8")
  })
})
