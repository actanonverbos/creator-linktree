import * as React from "react"
import { cleanup } from "@testing-library/react"
import { afterEach, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

// Render next/image as a plain <img> in jsdom: keeps src/alt assertable while
// dropping Next-only props (fill, priority, sizes) that aren't valid DOM attrs.
vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    priority,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    fill,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    sizes,
    ...rest
  }: Record<string, unknown>) =>
    React.createElement("img", {
      src: typeof src === "string" ? src : (src as { src?: string })?.src,
      alt,
      ...rest,
    }),
}))

// Analytics is a network side effect — stub it so tests can assert calls.
vi.mock("@vercel/analytics/react", () => ({
  track: vi.fn(),
}))

afterEach(() => {
  cleanup()
})
