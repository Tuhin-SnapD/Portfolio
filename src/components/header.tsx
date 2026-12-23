'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Ticker } from '@/components/ticker'

const navigation = [
  { name: 'About', href: '/#about' },
  { name: 'Tools', href: '/#skills' },
  { name: 'Work', href: '/#projects' },
  { name: 'Open source', href: '/work#open-source' },
  { name: 'Writing', href: '/blog' },
  { name: 'Resume', href: '/resume' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const close = () => setMobileMenuOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  const handleNavClick = (event: React.MouseEvent, href: string) => {
    setMobileMenuOpen(false)
    if (!href.startsWith('/#')) return
    const element = document.querySelector(href.substring(1))
    if (!element) return
    event.preventDefault()
    element.scrollIntoView({ behavior: 'smooth' })
    window.history.replaceState(null, '', href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b-[3px] border-foreground bg-background">
        <div className="section-shell">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" aria-label="Tuhin Chakrabarty home" className="flex min-h-11 items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border-[3px] border-foreground bg-primary font-display text-[0.9rem] font-extrabold tracking-tight text-background">
                TC
              </span>
              <span className="font-display text-[0.8rem] font-extrabold uppercase tracking-[0.04em] sm:text-sm">
                Tuhin Chakrabarty
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  className="label px-3 py-2 text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="/#contact"
                onClick={(event) => handleNavClick(event, '/#contact')}
                className="push push-accent ml-2 inline-flex items-center gap-1.5 border-[3px] border-foreground bg-accent px-3.5 py-2 label text-background"
              >
                Contact <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </nav>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center border-[3px] border-foreground bg-card md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <Ticker />

      {mobileMenuOpen && (
        <nav className="border-b-[3px] border-foreground bg-background md:hidden" aria-label="Mobile">
          <div className="section-shell py-2">
            {[...navigation, { name: 'Contact', href: '/#contact' }].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="label flex min-h-12 items-center border-b border-border text-foreground last:border-b-0"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
