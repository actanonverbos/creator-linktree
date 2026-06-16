import { afterEach, describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { ThemeToggle } from "@/components/theme-toggle"

const { setTheme } = vi.hoisted(() => ({ setTheme: vi.fn() }))

vi.mock("next-themes", () => ({
  useTheme: () => ({ setTheme }),
}))

afterEach(() => {
  document.documentElement.classList.remove("dark")
  setTheme.mockClear()
})

describe("ThemeToggle", () => {
  it("switches to light when the page is currently dark", async () => {
    document.documentElement.classList.add("dark")
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(screen.getByRole("button", { name: "Toggle theme" }))

    expect(setTheme).toHaveBeenCalledWith("light")
  })

  it("switches to dark when the page is currently light", async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(screen.getByRole("button", { name: "Toggle theme" }))

    expect(setTheme).toHaveBeenCalledWith("dark")
  })
})
