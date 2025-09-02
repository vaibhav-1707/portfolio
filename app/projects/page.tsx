import { Header } from "@/components/header"
import { Projects } from "@/components/projects"
import { Footer } from "@/components/footer"

export default function ProjectsPage() {
  return (
    <main id="main" className="min-h-screen pt-14 md:pt-16">
      <Header />
      <Projects />
      <Footer />
    </main>
  )
}
