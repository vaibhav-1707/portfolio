import { Header } from "@/components/header"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <main id="main" className="min-h-screen pt-14 md:pt-16">
      <Header />
      <About />
      <Footer />
    </main>
  )
}
