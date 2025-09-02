import { Header } from "@/components/header"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <main id="main" className="min-h-screen pt-14 md:pt-16">
      <Header />
      <Contact />
      <Footer />
    </main>
  )
}
