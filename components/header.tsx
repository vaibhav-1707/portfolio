"use client"

import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "./theme-toggle"
import { usePathname } from "next/navigation"

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 h-14 md:h-16 border-b border-border/60 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      aria-label="Site header"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-accent focus:px-3 focus:py-1.5 focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center hover:opacity-80 transition-opacity"
          aria-label="Go to home"
        >
          <Image
            src="/logo nav.png"
            alt="Vaibhav Gautam"
            width={120}
            height={40}
            className="h-8 w-auto md:h-10"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-4 text-[10px] md:flex md:text-xs">
          {nav.map((n) => {
            const active = pathname === n.href
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`rounded px-1.5 py-0.5 underline-offset-4 transition ${
                  active ? "text-accent underline" : "text-foreground/70 hover:text-accent hover:underline"
                }`}
              >
                {n.label}
              </Link>
            )
          })}
        </nav>

        {/* spacer */}
        <div className="h-1 w-1 rounded-full bg-foreground/30 md:h-1.5 md:w-1.5" aria-hidden />

        <ThemeToggle />
      </div>
    </header>
  )
}
