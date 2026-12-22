'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'react-hot-toast'
import { ArrowUpRight, Download, Mail, Send } from 'lucide-react'
import { GithubIcon, HackerRankIcon, LinkedinIcon } from '@/components/icons'
import { sendContactMessage, CONTACT_TO_EMAIL } from '@/lib/contact'

const channels = [
  { label: 'tuhinchakrabarty14@gmail.com', href: 'mailto:tuhinchakrabarty14@gmail.com', icon: Mail, note: 'fastest' },
  { label: 'GitHub', href: 'https://github.com/Tuhin-SnapD', icon: GithubIcon, note: 'code' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/tuhin-chakrabarty-1074aa19b/',
    icon: LinkedinIcon,
    note: 'profile',
  },
  {
    label: 'HackerRank',
    href: 'https://www.hackerrank.com/profile/tuhinchakrabart1',
    icon: HackerRankIcon,
    note: 'practice',
  },
  { label: 'Resume', href: '/Tuhin_Chakrabarty_Resume.pdf', icon: Download, note: 'pdf', download: true },
]

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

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
        toast.error(`Couldn't send the message. Email me directly at ${CONTACT_TO_EMAIL}.`, { duration: 8000 })
      }
    } catch {
      toast.error(`Something went wrong. Email me directly at ${CONTACT_TO_EMAIL}.`, { duration: 8000 })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="scroll-mt-28 border-t-[3px] border-foreground py-16 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="label text-accent">04 / Contact</p>
            <h2 className="section-heading mt-4">Have something interesting to build?</h2>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-8 text-muted-foreground">
              I&apos;m currently a Software Engineer 2 at PayU, working on secure, multi-tenant financial platforms. I
              like conversations about backend engineering, distributed systems, and fintech software.
            </p>
            <ul className="mt-9 border-t-[3px] border-foreground">
              {channels.map(({ label, href, icon: Icon, note, download }) => (
                <li key={label} className="border-b-[3px] border-foreground">
                  <a
                    href={href}
                    {...(download
                      ? { download: true }
                      : href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    className="group flex min-h-14 items-center justify-between gap-4 py-3 transition-colors hover:text-accent"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" />
                      <span className="truncate text-[0.98rem] font-medium sm:text-base">{label}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="label hidden text-muted-foreground sm:inline">{note}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="brut bg-card p-5 shadow-hard-accent sm:p-7">
            <p className="label text-accent">Or write here</p>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label mb-2 block">
                    Name
                  </label>
                  <input id="name" {...register('name')} placeholder="Your name" className="field" />
                  {errors.name && <p className="label mt-1.5 text-accent">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="label mb-2 block">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder="you@example.com"
                    className="field"
                  />
                  {errors.email && <p className="label mt-1.5 text-accent">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="label mb-2 block">
                  Subject
                </label>
                <input id="subject" {...register('subject')} placeholder="What's this about?" className="field" />
                {errors.subject && <p className="label mt-1.5 text-accent">{errors.subject.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="label mb-2 block">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  placeholder="Tell me about it..."
                  className="field resize-y"
                />
                {errors.message && <p className="label mt-1.5 text-accent">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="push brut inline-flex min-h-12 items-center gap-2 bg-accent px-6 label text-background disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin border-2 border-current border-t-transparent" />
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
