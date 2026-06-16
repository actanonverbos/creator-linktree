"use client"

import * as React from "react"
import { track } from "@vercel/analytics/react"

type TrackedLinkProps = React.ComponentProps<"a"> & {
  event: string
  eventData?: Record<string, string | number | boolean>
}

export function TrackedLink({
  event,
  eventData,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        track(event, eventData)
        onClick?.(e)
      }}
    />
  )
}
