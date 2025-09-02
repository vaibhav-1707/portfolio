"use client"

import type React from "react"
import { cn } from "@/lib/utils"

export function SectionContainer({
  className,
  children,
  id,
}: {
  className?: string
  children: React.ReactNode
  id?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "w-full",
        // spacing: generous but not cramped
        "py-12 md:py-16 lg:py-24",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">{children}</div>
    </section>
  )
}
