"use client"

import type React from "react"

import { cn } from "@/lib/utils"
import { BorderBeam } from "@/components/ui/border-beam"

type BeamCardProps = React.PropsWithChildren<{
  className?: string
  beamSize?: number
  colorFrom?: string
  colorTo?: string
  delay?: number
  reverse?: boolean
}>

/**
 * BeamCard: drop-in replacement wrapper to add animated border beam.
 * Usage: wrap any container or card markup with <BeamCard>...</BeamCard>
 */
export function BeamCard({
  children,
  className,
  beamSize = 56,
  colorFrom = "#22d3ee", // cyan
  colorTo = "#3b82f6", // blue
  delay = 0,
  reverse = false,
}: BeamCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-border/50 bg-background/40 backdrop-blur-sm",
        "shadow-sm hover:shadow-md transition-shadow",
        className,
      )}
    >
      {/* decorative animated border */}
      <BorderBeam size={beamSize} delay={delay} colorFrom={colorFrom} colorTo={colorTo} reverse={reverse} />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
