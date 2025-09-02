"use client"

import { motion } from "framer-motion"
import { BorderBeam } from "./border-beam"
import { BeamCard } from "@/components/ui/beam-card"

export function About() {
  return (
    <section id="about" className="border-b">
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
        <div className="relative overflow-hidden rounded-2xl border bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
          <BorderBeam />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6 p-6 md:p-10"
          >
            <h2 className="text-2xl font-semibold">About Me</h2>
            <p className="text-pretty text-muted-foreground">
              I am a passionate software developer with strong expertise in Java, full-stack development, and emerging
              AI/ML technologies. I enjoy building scalable applications, solving complex problems, and continuously
              learning to stay ahead in the tech industry.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 text-sm md:grid-cols-3">
              <BeamCard className="p-4 bg-background/40">
                <h3 className="mb-2 font-medium text-foreground">Focus Areas</h3>
                <ul className="list-inside list-disc text-muted-foreground">
                  <li>Java backend (APIs, auth, data)</li>
                  <li>Full‑stack apps with Next.js + React</li>
                  <li>Practical AI/ML workflows (NLP, classification)</li>
                </ul>
              </BeamCard>

              <BeamCard className="p-4 bg-background/40" delay={0.6}>
                <h3 className="mb-2 font-medium text-foreground">Currently Learning</h3>
                <ul className="list-inside list-disc text-muted-foreground">
                  <li>Go services and clean architecture</li>
                  <li>Advanced Scikit‑learn + model evaluation</li>
                  <li>Deployment on Vercel / Render & Docker</li>
                </ul>
              </BeamCard>

              <BeamCard className="p-4 bg-background/40" delay={1.2}>
                <h3 className="mb-2 font-medium text-foreground">Open To</h3>
                <ul className="list-inside list-disc text-muted-foreground">
                  <li>Java/Backend Developer roles</li>
                  <li>Full‑stack internships</li>
                  <li>Collaboration on OSS & startup projects</li>
                </ul>
              </BeamCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
