"use client"

import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { BeamCard } from "@/components/ui/beam-card"

const sections = [
  {
    title: "Languages",
    items: ["Java (Proficient)", "Python (Beginner)", "Go (Beginner)"],
  },
  {
    title: "Frameworks",
    items: ["Spring Boot", "Flask", "Next.js", "React.js", "Express.js"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Docker", "Render", "IntelliJ IDEA", "VS Code", "Cursor"],
  },
  {
    title: "Concepts",
    items: ["OOP", "DSA", "OS", "CN", "JWT Auth", "REST APIs"],
  },
  {
    title: "Soft Skills",
    items: ["Communication", "Team Collaboration", "Problem Solving"],
  },
  {
    title: "Currently Learning",
    items: ["Go Web APIs", "Gemini API", "Advanced Scikit‑learn", "Docker Compose"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="border-b">
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold">Skills</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {sections.map((sec, i) => (
              <BeamCard key={sec.title} className="p-4" delay={i * 0.3}>
                <h3 className="mb-3 font-medium">{sec.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {sec.items.map((item) => (
                    <Badge
                      key={item}
                      variant="secondary"
                      className="border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-300"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </BeamCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
