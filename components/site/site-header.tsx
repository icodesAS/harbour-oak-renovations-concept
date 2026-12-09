'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Phone, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BrandMark } from '@/components/site/brand-mark'
import { Button } from '@/components/ui/button'
import { company, mainNav, quoteHref } from '@/lib/data'
import { cn } from '@/lib/utils'

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab' || !headerRef.current) return
      const focusable = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia('(min-width: 64rem)')
    const onDesktop = () => desktop.matches && close(false)

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      root.style.overflow = previous
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open, close])

  // Only the home page has a dark hero for the header to float over.
  const overlaysHero = pathname === '/'
  const solid = scrolled || open || !overlaysHero

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 h-[72px] border-b text-text-on-dark transition-colors duration-200 ease-soft',
        overlaysHero && '-mb-[72px]',
        solid ? 'border-line-dark bg-bg-dark' : 'border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only rounded-full bg-accent px-4 py-3 font-display font-semibold text-bg-dark focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-20"
      >
        Skip to content
      </a>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1240px] items-center justify-between gap-6 px-6 md:px-12">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="inline-flex min-h-12 items-center gap-3 rounded-full font-display text-xl font-semibold tracking-tight"
        >
          <BrandMark />
          <span>{company.shortName}</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {mainNav.map((link) => {
              const current = isCurrent(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-12 items-center rounded-full px-3 font-display text-base font-medium underline-offset-[10px] decoration-2 transition-colors duration-200',
                      current
                        ? 'underline decoration-accent'
                        : 'text-muted-on-dark hover:text-text-on-dark hover:underline hover:decoration-line-dark',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={company.phoneHref}
            className="inline-flex min-h-12 items-center gap-2 rounded-full font-display text-base font-medium underline-offset-[6px] hover:underline"
          >
            <Phone aria-hidden="true" className="size-4 text-accent" />
            {company.phone}
          </a>
          <Button href={quoteHref}>Get a free quote</Button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line-dark px-5 font-display text-base font-semibold lg:hidden"
        >
          {open ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        id="mobile-menu"
        aria-label="Menu"
        role="dialog"
        aria-modal="true"
        inert={!open}
        className={cn(
          'fixed inset-0 flex flex-col bg-bg-dark pt-[72px] ease-soft lg:hidden',
          open ? 'visible translate-y-0' : 'invisible -translate-y-full',
        )}
        style={{
          transition: open
            ? 'transform 300ms var(--ease-out-soft), visibility 0s'
            : 'transform 300ms var(--ease-out-soft), visibility 0s 300ms',
        }}
      >
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pt-6 md:px-12">
          <ul className="flex flex-col border-t border-line-dark">
            {mainNav.map((link) => {
              const current = isCurrent(pathname, link.href)
              return (
                <li key={link.href} className="border-b border-line-dark">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center py-4 font-display text-[40px] font-semibold leading-none tracking-tight underline-offset-8 decoration-2',
                      current && 'underline decoration-accent',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="flex flex-col gap-4 border-t border-line-dark px-6 py-6 md:px-12">
          <a
            href={company.phoneHref}
            className="inline-flex min-h-12 items-center gap-3 self-start rounded-full font-display text-xl font-semibold"
          >
            <Phone aria-hidden="true" className="size-5 text-accent" />
            {company.phone}
          </a>
          <Button href={quoteHref} onClick={() => setOpen(false)} className="justify-between self-stretch">
            Get a free quote
          </Button>
        </div>
      </div>
    </header>
  )
}
