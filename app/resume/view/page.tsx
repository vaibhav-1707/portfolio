import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BeamCard } from "@/components/ui/beam-card"

const RESUME_PDF_PATH = "/resume.pdf"

export default function ResumeViewPage() {
  return (
    <main id="main" className="min-h-screen pt-14 md:pt-16">
      <Header />

      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold tracking-tight">Resume</h1>
              <p className="text-sm text-muted-foreground">
                Preview the PDF below. If it doesn’t load, use the Open/Download buttons.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50"
              >
                Open PDF
              </Link>
              <a
                href={RESUME_PDF_PATH}
                download
                className="inline-flex items-center rounded-full border border-border px-5 py-2 text-sm font-medium transition hover:bg-muted"
              >
                Download
              </a>
            </div>
          </div>

          <BeamCard className="mt-6 overflow-hidden p-0">
            <div className="relative h-[75vh] w-full">
              <iframe title="Resume PDF preview" src={RESUME_PDF_PATH} className="absolute inset-0 h-full w-full" />
            </div>
          </BeamCard>

          <div className="mt-4 text-sm text-muted-foreground">
            Put your resume PDF at <span className="font-mono text-foreground">public/resume.pdf</span>.
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

