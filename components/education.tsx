"use client"

import { motion } from "framer-motion"
import { BeamCard } from "@/components/ui/beam-card"

export function Education() {
  return (
    <section id="education" className="border-b">
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold">Education</h2>
          <ul className="space-y-2 text-muted-foreground">
            <li>
              <span className="font-medium text-foreground">B.Tech (CSE)</span> — Shri Vaishnav Vidyapeeth
              Vishwavidyalaya (2021–2025)
            </li>
            <li>
              <span className="font-medium text-foreground">HSC (CISCE)</span> — St. Joseph Hr. Sec. School (2020–2021)
            </li>
            <li>
              <span className="font-medium text-foreground">SSC (CISCE)</span> — St. Joseph Hr. Sec. School (2018–2019)
            </li>
          </ul>

          <BeamCard className="mt-4 p-4">
            <h3 className="mb-2 text-sm font-medium text-foreground">Relevant Coursework</h3>
            <div className="text-sm text-muted-foreground">
              Data Structures & Algorithms, Object‑Oriented Programming, Web Development, Databases, Operating Systems,
              Computer Networks
            </div>
          </BeamCard>
        </motion.div>
      </div>
    </section>
  )
}
