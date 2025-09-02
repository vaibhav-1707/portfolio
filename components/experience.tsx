"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import Link from "next/link"
import { BeamCard } from "@/components/ui/beam-card"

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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* InnoSecure */}
            <BeamCard className="h-full">
              <Card className="transition hover:shadow-md h-full flex flex-col border-none bg-card/80">
                <CardHeader>
                  <CardTitle>Software Engineer Intern — InnoSecure Technologies Pvt Ltd</CardTitle>
                  <CardDescription>Aug 2025 — Present • Backend APIs, auth, and security</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground flex-1">
                  <ul className="list-inside list-disc space-y-1.5">
                    <li>
                      <span className="font-medium">API development:</span> built REST endpoints with Java/Spring Boot;
                      structured DTOs and validation.
                    </li>
                    <li>
                      <span className="font-medium">Auth & security:</span> implemented JWT auth, RBAC, input
                      sanitization, and OWASP checks.
                    </li>
                    <li>
                      <span className="font-medium">Data layer:</span> wrote efficient queries and pagination; added
                      caching for frequent reads.
                    </li>
                    <li>
                      <span className="font-medium">Testing & CI:</span> unit/integration tests (JUnit); GitHub Actions
                      for build/test pipelines.
                    </li>
                    <li>
                      <span className="font-medium">Observability:</span> added structured logging and basic request
                      metrics for performance insight.
                    </li>
                    <li>
                      <span className="font-medium">Collaboration:</span> worked with React team on API contracts and
                      error handling UX.
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </BeamCard>

            {/* BluCursor */}
            <BeamCard className="h-full" delay={0.6}>
              <Card className="transition hover:shadow-md h-full flex flex-col border-none bg-card/80">
                <CardHeader>
                  <CardTitle>AI/ML Intern — BluCursor Infotech Pvt. Ltd.</CardTitle>
                  <CardDescription>Jan 2025 – May 2025</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground flex-1">
                  <ul className="list-inside list-disc space-y-1.5">
                    <li>Data preprocessing and model training/evaluation (Python, Pandas, Scikit‑learn).</li>
                    <li>Worked on NLP and classification problems with clear experiment tracking.</li>
                    <li>Led a small intern team to streamline workflows and task delivery.</li>
                    <li>Collaborated on evaluation metrics, error analysis, and reporting.</li>
                    <li>Documented findings and presented weekly updates to mentors.</li>
                    <li>Built small utilities for preprocessing and results aggregation.</li>
                  </ul>
                </CardContent>
              </Card>
            </BeamCard>

            {/* Itech Universal */}
            <BeamCard className="h-full">
              <Card className="transition hover:shadow-md h-full flex flex-col border-none bg-card/80">
                <CardHeader>
                  <CardTitle>Buyer & Web Developer — Itech Universal FZE</CardTitle>
                  <CardDescription>Feb – Jun • Procurement, Amazon FBA ops, and website development</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground flex-1">
                  <ul className="list-inside list-disc space-y-1.5">
                    <li>
                      <span className="font-medium">Procurement & buying:</span> sourced products, negotiated
                      pricing/terms, profitability sheets.
                    </li>
                    <li>
                      <span className="font-medium">Market research:</span> competitive analysis across UAE/EU to
                      identify trends and risks.
                    </li>
                    <li>
                      <span className="font-medium">E‑commerce & FBA:</span> assisted with FBA operations; monitored
                      inventory/pricing and KPIs.
                    </li>
                    <li>
                      <span className="font-medium">Inventory planning:</span> coordinated restocking with logistics/ops
                      to maintain optimal stock.
                    </li>
                    <li>
                      <span className="font-medium">3PL coordination:</span> shipments, labeling, storage, and
                      documentation with 3PL partners.
                    </li>
                    <li>
                      <span className="font-medium">Website & branding:</span> SEO‑optimized site (Next.js/React) —{" "}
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
                        Source code
                      </Link>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </BeamCard>

            {/* AYG */}
            <BeamCard className="h-full" delay={0.6}>
              <Card className="transition hover:shadow-md h-full flex flex-col border-none bg-card/80">
                <CardHeader>
                  <CardTitle>Assistant Buyer — AYG Holdings Group LLC</CardTitle>
                  <CardDescription>Oct 2022 – Nov 2024 • Procurement & vendor operations</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground flex-1">
                  <ul className="list-inside list-disc space-y-1.5">
                    <li>
                      <span className="font-medium">Procurement:</span> sourced products, gathered quotations,
                      negotiated pricing, maintained POs.
                    </li>
                    <li>
                      <span className="font-medium">Market research:</span> analyzed trends/competitors to identify
                      profitable items and reliable vendors.
                    </li>
                    <li>
                      <span className="font-medium">Inventory:</span> tracked stock, planned replenishment, and verified
                      received goods for quality/accuracy.
                    </li>
                    <li>
                      <span className="font-medium">Vendor comms:</span> maintained relationships and followed up on
                      order status and delivery timelines.
                    </li>
                    <li>
                      <span className="font-medium">Cost optimization:</span> identified bulk‑buy opportunities and
                      prepared comparison reports.
                    </li>
                    <li>
                      <span className="font-medium">Reporting & coordination:</span> kept purchase records/compliance
                      docs and collaborated with finance/logistics.
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </BeamCard>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
