"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import Link from "next/link"
import { BeamCard } from "@/components/ui/beam-card"

const projects = [
  {
    title: "Personal Portfolio",
    desc: "This website — minimalist developer portfolio inspired by klmnko.de.",
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    links: [
      { label: "Live", href: "/" },
      { label: "GitHub", href: "https://github.com/vaibhav-1707/portfolio" },
    ],
    image: "/minimalist-portfolio-landing-screenshot.png",
  },
  {
    title: "Online Banking Application",
    desc: "Java-based console app for account creation and transactions.",
    tech: ["Java", "OOP"],
    links: [{ label: "GitHub", href: "https://github.com/vaibhav-1707/Online-Banking-Application" }],
    image: "/online-banking-console-app.png",
  },
  {
    title: "Placement Prediction App",
    desc: "Predicts student placement chances using CGPA/IQ.",
    tech: ["Python", "Flask", "Scikit-learn", "Pandas", "HTML/CSS"],
    links: [{ label: "GitHub", href: "https://github.com/vaibhav-1707/plactment_prediction" }],
    image: "/placement-prediction-ui.png",
  },
  {
    title: "AI Interview Mocker (Group Project)",
    desc: "AI-powered interview simulator using NLP & Gemini API.",
    tech: ["Express.js", "React.js", "Node.js"],
    links: [{ label: "GitHub", href: "https://github.com/vaibhav-1707/ai-interview-mocker" }],
    image: "/ai-interview-simulator.png",
  },
  {
    title: "Gaherva Website",
    desc: "Responsive website design.",
    tech: ["HTML", "CSS", "JS"],
    links: [{ label: "GitHub", href: "https://github.com/vaibhav-1707/gahervawebsite" }],
    image: "/project-preview-thumbnail.png",
  },
  {
    title: "Go Bookstore",
    desc: "CRUD APIs in Go.",
    tech: ["Go"],
    links: [{ label: "GitHub", href: "https://github.com/vaibhav-1707/go-bookstore" }],
    image: "/project-preview-thumbnail.png",
  },
  {
    title: "Go Movies CRUD",
    desc: "RESTful CRUD service for movies in Go.",
    tech: ["Go"],
    links: [{ label: "GitHub", href: "https://github.com/vaibhav-1707/go-movies-crud" }],
    image: "/project-preview-thumbnail.png",
  },
  {
    title: "Itech Universal Website",
    desc: "Business site for Amazon FBA services (UAE & EU).",
    tech: ["Next.js", "React.js", "SEO"],
    links: [
      { label: "Live", href: "https://www.itechuniversal.com" },
      { label: "GitHub", href: "https://github.com/vaibhav-1707/Itech_Universal" },
    ],
    image: "/business-website-nextjs.png",
  },
]

const coverMap: Record<string, string> = {
  "Personal Portfolio": "/minimalist-portfolio-landing-screenshot.png",
  "Online Banking Application": "/banking-console-app-dashboard.png",
  "Placement Prediction App": "/student-placement-prediction-ui.png",
  "AI Interview Mocker (Group Project)": "/ai-interview-simulator-web-app.png",
  "Gaherva Website": "/business-website-landing-hero.png",
  "Go Bookstore": "/go-bookstore-api.png",
  "Go Movies CRUD": "/go-movies-crud-api.png",
  "Itech Universal Website": "/business-website-nextjs.png",
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-b">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((p) => {
              const generic = p.image === "/project-preview-thumbnail.png"
              const cover = (!generic && p.image) || coverMap[p.title] || "/minimal-project-cover.png"
              return (
                <BeamCard key={p.title} className="h-full">
                  <Card className="border-none shadow-none transition will-change-transform hover:-translate-y-0.5 hover:ring-1 hover:ring-accent/30 h-full">
                    <div className="overflow-hidden rounded-t-lg border-b">
                      <img
                        src={cover || "/placeholder.svg"}
                        alt={`Thumbnail for ${p.title}`}
                        className="h-44 w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="tracking-tight">{p.title}</CardTitle>
                      <CardDescription>{p.desc}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <Badge
                            key={t}
                            variant="secondary"
                            className="border-border/70 bg-transparent text-foreground/80"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex flex-wrap gap-3">
                      {p.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm underline underline-offset-4 transition hover:text-accent"
                          aria-label={`${l.label} link for ${p.title}`}
                        >
                          {l.label}
                        </Link>
                      ))}
                    </CardFooter>
                  </Card>
                </BeamCard>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
