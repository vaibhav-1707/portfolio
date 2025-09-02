"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { BeamCard } from "@/components/ui/beam-card"
import emailjs from '@emailjs/browser'

export function Contact() {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitStatus, setSubmitStatus] = React.useState<"idle" | "success" | "error">("idle")
  const [submitMessage, setSubmitMessage] = React.useState("")

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setSubmitMessage("")

    try {
      // EmailJS configuration
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'your_service_id'
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'your_template_id'
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'your_public_key'

      // Check if EmailJS is configured
      if (serviceId === 'your_service_id' || templateId === 'your_template_id' || publicKey === 'your_public_key') {
        setSubmitStatus("error")
        setSubmitMessage("EmailJS not configured. Please set up your EmailJS credentials.")
        return
      }

      // Prepare template parameters
      const templateParams = {
        from_name: name,
        from_email: email,
        message: message,
        to_email: 'vaibhavgautam1707@gmail.com'
      }

      // Send email using EmailJS
      const result = await emailjs.send(serviceId, templateId, templateParams, publicKey)
      
      if (result.status === 200) {
        setSubmitStatus("success")
        setSubmitMessage("Message sent successfully!")
        // Clear form
        setName("")
        setEmail("")
        setMessage("")
      } else {
        setSubmitStatus("error")
        setSubmitMessage("Failed to send message. Please try again.")
      }
    } catch (error) {
      console.error('EmailJS error:', error)
      setSubmitStatus("error")
      setSubmitMessage("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="border-b">
      <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Contact</h2>
            <p className="text-muted-foreground">
              Want to collaborate or have an opportunity? Reach out via email or the form. I&apos;ll get back soon.
            </p>
            <p className="text-xs text-foreground/60">
              Preferred contact: email. Typical response time: within 24 hours.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://www.linkedin.com/in/vaibhav-gautam-a79418234"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 transition hover:text-blue-600"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://github.com/vaibhav-1707"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 transition hover:text-blue-600"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="mailto:vaibhavgautam1707@gmail.com"
                className="text-foreground/80 transition hover:text-blue-600"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>
                Email:{" "}
                <a
                  className="text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                  href="mailto:vaibhavgautam1707@gmail.com"
                >
                  vaibhavgautam1707@gmail.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  className="text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                  href="tel:+917770867042"
                >
                  +91 7770867042
                </a>
              </p>
            </div>
          </div>

          <BeamCard className="bg-card">
            <form onSubmit={onSubmit} className="p-4 md:p-6">
              <div className="grid grid-cols-1 gap-4">
                <label className="grid gap-2">
                  <span className="text-sm font-medium">Name</span>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-medium">Email</span>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-medium">Message</span>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can I help?"
                    rows={5}
                    required
                  />
                </label>
                <Button type="submit" className="mt-2" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
                
                {submitStatus === "success" && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                    {submitMessage}
                  </p>
                )}
                
                {submitStatus === "error" && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                    {submitMessage}
                  </p>
                )}
              </div>
            </form>
          </BeamCard>
        </motion.div>
      </div>
    </section>
  )
}
