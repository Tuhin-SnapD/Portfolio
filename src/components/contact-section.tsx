"use client"

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'react-hot-toast'
import { ArrowUpRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react'
import { HackerRankIcon } from '@/components/icons'
import { sendContactMessage, CONTACT_TO_EMAIL } from '@/lib/contact'

const channels = [
  { label: 'tuhinchakrabarty14@gmail.com', href: 'mailto:tuhinchakrabarty14@gmail.com', icon: Mail, note: 'fastest' },
  { label: 'GitHub', href: 'https://github.com/Tuhin-SnapD', icon: Github, note: 'code' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tuhin-chakrabarty-1074aa19b/', icon: Linkedin, note: 'profile' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/tuhinchakrabart1', icon: HackerRankIcon, note: 'practice' },
  { label: 'Resume', href: '/Tuhin_Chakrabarty_Resume.pdf', icon: Download, note: 'pdf', download: true },
]

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

const inputClass =
  'w-full border border-border bg-transparent px-4 py-3 text-[0.95rem] outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary'

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      const result = await sendContactMessage(data)
      if (result.success) {
        toast.success("Message sent. I'll get back to you soon.")
        reset()
      } else {
        toast.error(`Couldn&apos;t send the message. Email me directly at ${CONTACT_TO_EMAIL}.`, { duration: 8000 })
      }
    } catch {
      toast.error(`Something went wrong. Email me directly at ${CONTACT_TO_EMAIL}.`, { duration: 8000 })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="editorial-rule py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="mono-label">04 / Contact</p>
            <h2 className="section-heading mt-5">Have something interesting to build?</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              I&apos;m currently a Software Engineer 2 at PayU, working on secure, multi-tenant financial platforms. I like conversations about backend engineering, distributed systems, and fintech software.
            </p>
            <ul className="mt-10 border-t border-border">
              {channels.map(({ label, href, icon: Icon, note, download }) => (
                <li key={label} className="border-b border-border">
                  <a
                    href={href}
                    {...(download ? { download: true } : href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex min-h-14 items-center justify-between gap-4 py-3 transition-colors"
                  >
                    <span className="flex items-center gap-4">
                      <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                      <span className="text-base font-medium transition-colors group-hover:text-primary sm:text-lg">{label}</span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="mono-label hidden sm:inline">{note}</span>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label">Or write here</p>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mono-label mb-2 block">Name</label>
                  <input id="name" {...register('name')} placeholder="Your name" className={inputClass} />
                  {errors.name && <p className="mt-1.5 text-sm text-primary">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mono-label mb-2 block">Email</label>
                  <input id="email" type="email" {...register('email')} placeholder="you@example.com" className={inputClass} />
                  {errors.email && <p className="mt-1.5 text-sm text-primary">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mono-label mb-2 block">Subject</label>
                <input id="subject" {...register('subject')} placeholder="What's this about?" className={inputClass} />
                {errors.subject && <p className="mt-1.5 text-sm text-primary">{errors.subject.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="mono-label mb-2 block">Message</label>
                <textarea id="message" rows={5} {...register('message')} placeholder="Tell me about it..." className={`${inputClass} resize-y`} />
                {errors.message && <p className="mt-1.5 text-sm text-primary">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 items-center gap-2 bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
