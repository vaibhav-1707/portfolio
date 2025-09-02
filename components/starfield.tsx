"use client"

import * as React from "react"

export function Starfield() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const rafRef = React.useRef<number | null>(null)
  const starsRef = React.useRef<{ x: number; y: number; z: number }[]>([])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    const STAR_COUNT = Math.min(350, Math.floor((width * height) / 8000))

    const init = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      starsRef.current = Array.from({ length: STAR_COUNT }, () => ({
        x: (Math.random() - 0.5) * width,
        y: (Math.random() - 0.5) * height,
        z: Math.random() * width,
      }))
    }

    const draw = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)

      // subtle vignette background
      const grd = ctx.createRadialGradient(width / 2, height * 0.2, 0, width / 2, height * 0.7, Math.max(width, height))
      grd.addColorStop(0, "rgba(124, 58, 237, 0.05)") // violet
      grd.addColorStop(0.5, "rgba(14, 165, 233, 0.04)") // sky
      grd.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = grd
      ctx.fillRect(0, 0, width, height)

      // stars
      for (const s of starsRef.current) {
        s.z -= 0.8
        if (s.z <= 1) s.z = width
        const k = 128 / s.z
        const px = s.x * k + width / 2
        const py = s.y * k + height / 2
        if (px < 0 || px >= width || py < 0 || py >= height) continue
        const size = (1 - s.z / width) * 1.6 + 0.2
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)"
        ctx.fillRect(px, py, size, size)
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    init()
    draw()
    const onResize = () => init()
    window.addEventListener("resize", onResize)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* soft color washes like the reference */}
      <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_70%_15%,rgba(59,130,246,0.12),transparent_60%)] dark:bg-[radial-gradient(900px_600px_at_70%_15%,rgba(56,189,248,0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(800px_600px_at_20%_80%,rgba(168,85,247,0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/35" />
    </div>
  )
}
