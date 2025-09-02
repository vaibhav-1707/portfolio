import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-sm text-muted-foreground md:flex-row md:px-6">
        <p>© 2025 Vaibhav Gautam</p>
        {/* <p>
          Built with{" "}
          <Link
            href="https://nextjs.org"
            target="_blank"
            className="underline underline-offset-4 transition hover:text-accent"
          >
            Next.js
          </Link>{" "}
          +{" "}
          <Link
            href="https://tailwindcss.com"
            target="_blank"
            className="underline underline-offset-4 transition hover:text-accent"
          >
            Tailwind CSS
          </Link>
        </p> */}
      </div>
    </footer>
  )
}
