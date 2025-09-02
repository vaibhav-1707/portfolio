"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"

type BorderBeamProps = {
  className?: string
  size?: number
  color?: string
  ringOpacity?: number
}

/**
 * BorderBeam
 * Renders a subtle animated light sweep across the card border, similar to itechuniversal.com
 * Drop inside a parent with relative, overflow-hidden, and rounded-2xl to get the effect.
 */
export function BorderBeam({
  className,
  size = 280,
  color = "rgba(34, 211, 238, 0.35)", // cyan-400 with alpha
  ringOpacity = 0.12,
}: BorderBeamProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 rounded-2xl", className)} aria-hidden>
      <div
        className="absolute inset-0 rounded-2xl"
        style={{ boxShadow: `inset 0 0 0 1px rgba(255,255,255,${ringOpacity})` }}
      />
      <span
        className="absolute -left-1/3 top-0 h-full w-2/3 blur-xl will-change-transform animate-border-beam"
        style={
          {
            background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
            maxWidth: size,
          } as React.CSSProperties
        }
      />
    </div>
  )
}
