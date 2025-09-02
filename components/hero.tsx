"use client"
import type React from "react"
import { motion } from "framer-motion"

// Keep a simple ghost button for secondary action
function GhostButton({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const isExternal = href.startsWith("http")
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs md:text-sm transition hover:bg-muted"
    >
      {children}
    </a>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      // Offset for fixed header and center vertically like the reference
      className="relative pt-14 md:pt-16 min-h-[calc(100vh-56px)] md:min-h-[calc(100vh-64px)] flex items-center"
      aria-label="Intro"
    >
      <div className="mx-auto max-w-2xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6 md:gap-8"
        >
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative"
          >
            <img
              src="/vaibhav-dp.jpg"
              alt="Vaibhav Gautam portrait"
              className="h-36 w-36 md:h-44 md:w-44 rounded-full object-cover ring-2 ring-cyan-400/40 shadow-lg"
              loading="eager"
            />
          </motion.div>

          {/* Name - gradient like the reference */}
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
              Vaibhav Gautam
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-pretty text-sm text-muted-foreground md:text-base">
            Java Developer · Full‑Stack Enthusiast · AI/ML Learner
          </p>

          {/* CTAs */}
          <div className="mt-2 flex items-center justify-center gap-3">
            <a
              href="/resume"
              className="inline-flex items-center rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50"
            >
              View Resume
            </a>
            <GhostButton href="mailto:vaibhavgautam1707@gmail.com">Contact</GhostButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
