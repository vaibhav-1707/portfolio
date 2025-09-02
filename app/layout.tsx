import type React from "react"
import type { Metadata } from "next"
import { Source_Sans_3, Playfair_Display } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
})
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Vaibhav Gautam | Java Developer | Full-Stack Enthusiast | AI/ML Learner",
  description:
    "I am a passionate software developer with strong expertise in Java, full-stack development, and emerging AI/ML technologies. I enjoy building scalable applications, solving complex problems, and continuously learning to stay ahead in the tech industry.",
  metadataBase: new URL("https://example.com"),
  keywords: ["Vaibhav Gautam", "Java Developer", "Full-Stack", "AI/ML", "Next.js", "React", "Spring Boot", "Go"],
  authors: [{ name: "Vaibhav Gautam" }],
  icons: {
    icon: "/favic.png",
    shortcut: "/favic.png",
    apple: "/favic.png",
  },
  openGraph: {
    title: "Vaibhav Gautam | Java Developer | Full-Stack Enthusiast | AI/ML Learner",
    description:
      "I am a passionate software developer with strong expertise in Java, full-stack development, and emerging AI/ML technologies.",
    url: "https://example.com",
    siteName: "Vaibhav Gautam",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Portfolio — Vaibhav Gautam",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaibhav Gautam | Java Developer | Full-Stack Enthusiast | AI/ML Learner",
    description:
      "I am a passionate software developer with strong expertise in Java, full-stack development, and emerging AI/ML technologies.",
    images: ["/og.jpg"],
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${sourceSans.variable} ${playfair.variable} ${GeistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <Analytics />
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  )
}
