"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import Link from "next/link"
import type { ReactNode } from "react"
import { BeamCard } from "@/components/ui/beam-card"

type Role = {
  title: string
  meta: string
  points: ReactNode[]
  delay?: number
}

const roles: Role[] = [
  {
    title: "Quality Analyst — Teleperformance Global Business",
    meta: "Oct 2026 — Present · GoPuff · Noida, Uttar Pradesh",
    points: [
      "Headed the Quality team for CS and Compliance process of GoPuff at Teleperformance, Noida.",
      "Dip-check and live-monitor GoPuff interactions against quality parameters.",
      "Join Gemba walks, record Day-1 observations, and note process gaps.",
      "Run touch-base and QA Sup sessions to align scores and quality markdowns.",
      "Maintain DAL Tracker and QA Utilization Tracker under Teleperformance BEST standards.",
    ],
  },
  {
    title: "Operations Expert — Teleperformance Global Business",
    meta: "Nov 2025 — Sep 2026 · Western Union · Indore, Madhya Pradesh",
    delay: 0.15,
    points: [
      "Handled inbound calls on international transfers, status, delays, and refunds.",
      "Investigated non-payment claims and traced transfers reported as not received.",
      "Ran inbound customer-protection interviews after Western Union’s systems had already held a transfer.",
      "Documented findings under KYC, AML, sanctions, and Dodd-Frank rules, then escalated for the specialised team’s decision.",
    ],
  },
  {
    title: "Software Engineer Intern — InnoSecure Technologies",
    meta: "Aug 2025 — Present · Backend APIs, auth, and security",
    points: [
      "Built REST endpoints with Java and Spring Boot, including DTOs and validation.",
      "Added JWT auth, role-based access, input checks, and OWASP security reviews.",
      "Wrote queries, pagination, and caching, plus JUnit tests and GitHub Actions.",
      "Logged requests for basic metrics and aligned API errors with the React team.",
    ],
  },
  {
    title: "AI/ML Intern — BluCursor Infotech Pvt. Ltd.",
    meta: "Jan 2025 — May 2025",
    delay: 0.15,
    points: [
      "Prepared data and trained models in Python, Pandas, and Scikit-learn.",
      "Worked on NLP and classification problems with tracked experiments.",
      "Led a small intern team so tasks and weekly mentor updates stayed on time.",
      "Compared metrics, reviewed errors, and built small tools to collect results.",
    ],
  },
  {
    title: "Buyer & Web Developer — Itech Universal FZE",
    meta: "Feb — Jun · Buying, Amazon FBA, and web",
    points: [
      "Sourced products, negotiated terms, and kept profitability sheets up to date.",
      "Researched UAE and EU markets and planned stock with logistics and 3PL partners.",
      "Supported Amazon FBA work, including inventory, pricing, and key metrics.",
      <>
        Built the company site in Next.js —{" "}
        <Link
          href="https://www.itechuniversal.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
        >
          itechuniversal.com
        </Link>
        {" · "}
        <Link
          href="https://github.com/vaibhav-1707/Itech_Universal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
        >
          source code
        </Link>
      </>,
    ],
  },
  {
    title: "Assistant Buyer — AYG Holdings Group LLC",
    meta: "Oct 2022 — Nov 2024 · Procurement and vendors",
    delay: 0.15,
    points: [
      "Sourced products, collected quotes, negotiated price, and kept purchase orders.",
      "Compared vendors and trends to pick reliable, profitable items.",
      "Tracked stock, planned replenishment, and checked goods on arrival.",
      "Kept vendor follow-ups, cost comparisons, and records with finance and logistics.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="border-b">
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold">Experience</h2>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {roles.map((role) => (
              <BeamCard key={role.title} className="h-full" delay={role.delay}>
                <Card className="flex h-full min-h-[22rem] flex-col border-none bg-card/80 shadow-none">
                  <CardHeader className="min-h-[6.75rem] gap-2">
                    <CardTitle className="text-lg leading-snug">{role.title}</CardTitle>
                    <CardDescription className="leading-relaxed">{role.meta}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    <ul className="list-inside list-disc space-y-2">
                      {role.points.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </BeamCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
