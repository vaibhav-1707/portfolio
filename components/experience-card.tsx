import { cn } from "@/lib/utils"

type ExperienceCardProps = {
  role: string
  company: string
  location?: string
  period?: string
  bullets: string[]
  className?: string
}

export function ExperienceCard({ role, company, location, period, bullets, className }: ExperienceCardProps) {
  return (
    <article
      className={cn("rounded-lg border border-border/60 bg-background/50 p-5 md:p-6", "transition-colors", className)}
      aria-labelledby={`${company.replace(/\s+/g, "-").toLowerCase()}-${role.replace(/\s+/g, "-").toLowerCase()}`}
    >
      <header className="mb-3">
        <h3
          id={`${company.replace(/\s+/g, "-").toLowerCase()}-${role.replace(/\s+/g, "-").toLowerCase()}`}
          className="text-lg md:text-xl font-semibold text-foreground"
        >
          {role}
        </h3>
        <p className="text-sm md:text-base text-muted-foreground">
          <span className="font-medium">{company}</span>
          {location ? ` • ${location}` : ""}
          {period ? ` • ${period}` : ""}
        </p>
      </header>
      <ul className="list-disc pl-5 space-y-2 text-sm md:text-[15px] leading-relaxed text-foreground/90">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </article>
  )
}
