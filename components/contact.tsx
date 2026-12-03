"use client"

import type React from "react"
import { useRef, useState } from "react"
import dynamic from "next/dynamic"
import { useInView } from "react-intersection-observer"
import { Mail, Phone, Clock, Github, Linkedin, Instagram, Upload, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { cn } from "@/lib/utils"
import SectionHeader from "./section-header"
import BoardingPass, { type Pass } from "./boarding-pass"
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact"
import { projects } from "@/data/projects"

const Globe = dynamic(() => import("./motion/globe"), { ssr: false })

/** [country, client projects] for the globe, most first. */
const regions: [string, number][] = Object.entries(
  projects.reduce<Record<string, number>>((acc, p) => {
    const r = p.category === "professional" ? p.board?.region : undefined
    if (r) acc[r] = (acc[r] ?? 0) + 1
    return acc
  }, {}),
).sort((a, b) => b[1] - a[1])

/**
 * Submissions go to Web3Forms (https://web3forms.com). Its access key is meant
 * to be public, so it lives in NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY (.env.local).
 * File attachments need a paid Web3Forms plan: the upload field only shows when
 * NEXT_PUBLIC_FORM_ATTACHMENTS="true".
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
const ATTACHMENTS_ENABLED = process.env.NEXT_PUBLIC_FORM_ATTACHMENTS === "true"

const projectTypes = [
  "Web Development",
  "Mobile App",
  "E-commerce",
  "Portfolio Website",
  "Business Website",
  "Custom Software",
  "UI/UX Design",
  "Other",
]
const budgetRanges = ["Under $1,000", "$1,000 - $5,000", "$5,000 - $10,000", "$10,000 - $25,000", "$25,000+", "To be discussed"]
const timelineOptions = ["1-2 weeks", "1 month", "2-3 months", "3-6 months", "6+ months", "Flexible"]

const socials = [
  { name: "GitHub", href: "https://github.com/Dark-Clover", Icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/usman-arshad-647235247", Icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/usmaniii", Icon: Instagram },
]

const emptyForm = {
  name: "",
  email: "",
  message: "",
  phone: "",
  preferredContact: "email",
  projectType: "",
  budget: "",
  timeline: "",
}

const field =
  "block w-full rounded-xl border border-rule bg-ink px-3.5 py-3 text-base text-bone placeholder:text-ash transition-colors duration-ui hover:border-ash/50 aria-[invalid=true]:border-destructive"

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-bone">
      {children}
    </label>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 text-sm text-destructive">
      {message}
    </p>
  )
}

export default function Contact() {
  // The globe's code and WebGL setup wait until Contact is near the screen.
  const { ref: globeRef, inView: globeNear } = useInView({ triggerOnce: true, rootMargin: "400px 0px" })
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [pass, setPass] = useState<Pass | null>(null)
  const [formData, setFormData] = useState(emptyForm)
  const [attachments, setAttachments] = useState<File[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const e: Record<string, string> = {}
    if (!formData.name.trim()) e.name = "Name is required"
    if (!formData.email.trim()) e.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Please enter a valid email"
    if (!formData.message.trim()) e.message = "Message is required"
    else if (formData.message.length < 10) e.message = "Message must be at least 10 characters"
    if (formData.phone && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/\s/g, "")))
      e.phone = "Please enter a valid phone number"
    setErrors(e)
    return e
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const valid = files.filter((file) => {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: `${file.name} is larger than 10MB. Please choose a smaller file.`,
          variant: "destructive",
        })
        return false
      }
      return true
    })
    setAttachments((prev) => [...prev, ...valid])
    e.target.value = ""
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validateForm()
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      toast({ title: "Validation Error", description: "Please fix the errors in the form.", variant: "destructive" })
      return
    }

    if (!ACCESS_KEY) {
      // No form service: hand the message to the visitor's own email app, already written and addressed.
      const lines = [
        formData.message,
        "",
        "—",
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        formData.phone && `Phone: ${formData.phone}`,
        `Preferred contact: ${formData.preferredContact}`,
        formData.projectType && `Project type: ${formData.projectType}`,
        formData.budget && `Budget: ${formData.budget}`,
        formData.timeline && `Timeline: ${formData.timeline}`,
      ].filter(Boolean)
      const subject = formData.projectType ? `${formData.projectType} enquiry from ${formData.name}` : `Project enquiry from ${formData.name}`
      const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`
      window.location.href = mailto
      // Print the boarding pass in place of the form.
      setPass({ name: formData.name, email: formData.email, kind: formData.projectType, via: formData.preferredContact, mailto })
      return
    }

    // Honeypot: bots fill hidden fields, people don't.
    const botcheck = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked
    if (botcheck) return

    setIsSubmitting(true)
    const payload: Record<string, string> = {
      access_key: ACCESS_KEY,
      subject: `New portfolio enquiry from ${formData.name}`,
      from_name: "Usman Arshad portfolio",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      preferred_contact: formData.preferredContact,
      project_type: formData.projectType,
      budget: formData.budget,
      timeline: formData.timeline,
      message: formData.message,
    }

    try {
      let body: BodyInit
      const headers: HeadersInit = { Accept: "application/json" }
      if (ATTACHMENTS_ENABLED && attachments.length) {
        const fd = new FormData()
        Object.entries(payload).forEach(([k, v]) => fd.append(k, v))
        attachments.forEach((f) => fd.append("attachment", f))
        body = fd
      } else {
        headers["Content-Type"] = "application/json"
        body = JSON.stringify(payload)
      }

      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers, body })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.success) throw new Error(json.message || `HTTP ${res.status}`)

      toast({
        title: "Message sent successfully! 🎉",
        description: `Thanks for reaching out, ${formData.name}! I'll get back to you within 24 hours via ${formData.preferredContact}.`,
      })
      setPass({ name: formData.name, email: formData.email, kind: formData.projectType, via: formData.preferredContact })
      setFormData(emptyForm)
      setAttachments([])
      setErrors({})
    } catch {
      toast({
        title: "Message not sent",
        description: `Something went wrong while sending. Please try again, or email me at ${EMAIL}.`,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const errProps = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-container">
      <SectionHeader
        id="contact-title"
        index="05"
        label="Contact Me"
        ghost="HELLO"
        title="Ready to start your next project?"
        aside={<p className="leading-relaxed">Let&apos;s discuss how I can help bring your ideas to life.</p>}
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Contact information */}
        <aside className="spotlight self-start rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)] p-6 sm:p-7 lg:col-span-4">
          <div ref={globeRef} className="relative -mx-2 -mt-2 mb-2">
            <div className="mx-auto aspect-square w-full max-w-[22rem]">
              {globeNear && <Globe regions={regions} className="size-full" />}
            </div>
            <p className="board-label absolute inset-x-0 bottom-1 text-center">
              Clients in <span className="text-emerald">{regions.length} countries</span> · drag to spin
            </p>
          </div>
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-bone">Get in Touch</h3>
          <dl className="mt-6">
            <div className="flex gap-4 border-t border-rule py-5">
              <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ash" />
              <div className="min-w-0">
                <dt className="text-sm text-ash">Email</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`} className="break-all text-bone underline decoration-rule underline-offset-4 hover:decoration-emerald">
                    {EMAIL}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4 border-t border-rule py-5">
              <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ash" />
              <div>
                <dt className="text-sm text-ash">Phone &amp; WhatsApp</dt>
                <dd className="flex flex-col items-start gap-1.5">
                  <a href={`tel:${PHONE_TEL}`} className="tabular text-bone underline decoration-rule underline-offset-4 hover:decoration-emerald">
                    {PHONE_DISPLAY}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-emerald underline decoration-emerald/40 underline-offset-4 hover:decoration-emerald"
                  >
                    Chat on WhatsApp
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4 border-y border-rule py-5">
              <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ash" />
              <div>
                <dt className="text-sm text-ash">Response Time</dt>
                <dd className="text-bone">Within 24 hours</dd>
              </div>
            </div>
          </dl>

          <h4 className="mt-10 text-sm font-medium text-bone">Follow Me</h4>
          <ul className="mt-3 flex gap-2">
            {socials.map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (opens in a new tab)`}
                  className="pressable grid size-11 place-items-center rounded-sm border border-rule text-ash hover:border-ash/60 hover:text-bone"
                >
                  <Icon aria-hidden="true" className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* Form, or the boarding pass once the message has been handed to the email app */}
        {pass ? (
          <BoardingPass
            pass={pass}
            onReset={() => {
              setPass(null)
              setFormData(emptyForm)
              setErrors({})
            }}
          />
        ) : (
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="lg:col-span-8" aria-describedby="form-note">
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <input id="name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} placeholder="Your full name" className={field} {...errProps("name")} />
              <FieldError id="name-error" message={errors.name} />
            </div>
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} placeholder="your.email@example.com" className={field} {...errProps("email")} />
              <FieldError id="email-error" message={errors.email} />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 123-4567" className={field} {...errProps("phone")} />
              <FieldError id="phone-error" message={errors.phone} />
            </div>
            <div>
              <Label htmlFor="preferredContact">Preferred Contact Method</Label>
              <select id="preferredContact" name="preferredContact" value={formData.preferredContact} onChange={handleChange} className={field}>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="linkedin">LinkedIn</option>
              </select>
            </div>
            <div>
              <Label htmlFor="projectType">Project Type</Label>
              <select id="projectType" name="projectType" value={formData.projectType} onChange={handleChange} className={field}>
                <option value="">Select project type</option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="budget">Budget Range</Label>
              <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={field}>
                <option value="">Select budget range</option>
                {budgetRanges.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="timeline">Project Timeline</Label>
              <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange} className={field}>
                <option value="">Select timeline</option>
                {timelineOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="message">Project Details *</Label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project, requirements, and any specific features you need..."
                className={cn(field, "resize-y")}
                {...errProps("message")}
              />
              <FieldError id="message-error" message={errors.message} />
            </div>

            {ATTACHMENTS_ENABLED && (
              <div className="sm:col-span-2">
                <Label htmlFor="attachments">Attachments (Optional)</Label>
                <label
                  htmlFor="attachments"
                  className="flex cursor-pointer flex-col items-center gap-2 rounded-sm border border-dashed border-rule px-6 py-8 text-center transition-colors duration-ui hover:border-ash/60"
                >
                  <Upload aria-hidden="true" className="size-5 text-ash" />
                  <span className="text-sm text-bone">Drop files here or click to upload</span>
                  <span className="text-xs text-ash">Max file size: 10MB. Supported: Images, PDFs, Documents</span>
                </label>
                <input id="attachments" type="file" multiple accept="image/*,.pdf,.txt,.doc,.docx" onChange={handleFileUpload} className="sr-only" />
                {attachments.length > 0 && (
                  <ul className="mt-3 space-y-2" aria-label="Uploaded Files">
                    {attachments.map((f, i) => (
                      <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-sm bg-flap px-3 py-2 text-sm">
                        <span className="truncate text-bone">{f.name}</span>
                        <button
                          type="button"
                          onClick={() => setAttachments((prev) => prev.filter((_, j) => j !== i))}
                          aria-label={`Remove ${f.name}`}
                          className="pressable grid size-8 place-items-center rounded-sm text-ash hover:text-bone"
                        >
                          <X aria-hidden="true" className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <span className="border-beam">
            <Button type="submit" size="lg" loading={isSubmitting}>
              {isSubmitting ? (
                "Sending Message..."
              ) : (
                <>
                  <Send aria-hidden="true" />
                  Send Message
                </>
              )}
            </Button>
            </span>
            <p id="form-note" className="text-sm text-ash">
              I typically respond within 24 hours during business days
            </p>
          </div>
        </form>
        )}
      </div>
    </section>
  )
}
