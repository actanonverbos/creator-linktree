import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"

import { ThemeProvider } from "@/components/theme-provider"

// Drive the hotkey off a controllable next-themes mock so we can observe the
// theme toggle without a real provider mutating the DOM.
const { setTheme } = vi.hoisted(() => ({ setTheme: vi.fn() }))

vi.mock("next-themes", () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => children,
  useTheme: () => ({ resolvedTheme: "light", setTheme }),
}))

afterEach(() => {
  setTheme.mockClear()
})

describe("ThemeProvider hotkey", () => {
  it("toggles the theme when 'd' is pressed", () => {
    render(<ThemeProvider>content</ThemeProvider>)

    fireEvent.keyDown(window, { key: "d" })

    expect(setTheme).toHaveBeenCalledWith("dark")
  })

  it("ignores 'd' while typing in a form field", () => {
    render(
      <ThemeProvider>
        <input aria-label="name" />
      </ThemeProvider>
    )

    fireEvent.keyDown(screen.getByLabelText("name"), { key: "d" })

    expect(setTheme).not.toHaveBeenCalled()
  })

  it("ignores 'd' when pressed with a modifier key", () => {
    render(<ThemeProvider>content</ThemeProvider>)

    fireEvent.keyDown(window, { key: "d", metaKey: true })

    expect(setTheme).not.toHaveBeenCalled()
  })

  it("ignores unrelated keys", () => {
    render(<ThemeProvider>content</ThemeProvider>)

    fireEvent.keyDown(window, { key: "x" })

    expect(setTheme).not.toHaveBeenCalled()
  })

  it("renders its children", () => {
    render(<ThemeProvider>hello world</ThemeProvider>)

    expect(screen.getByText("hello world")).toBeInTheDocument()
  })
})
