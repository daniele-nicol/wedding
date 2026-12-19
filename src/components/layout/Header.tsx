import { ArrowRight, MailOpen, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useT, type Localized } from '../../i18n.tsx'
import { navItems, type NavId } from '../../sectionOrder.ts'
import { wedding } from '../../wedding.ts'
import { LanguageSwitch } from '../ui/LanguageSwitch.tsx'

const text: Localized<{ nav: Record<NavId, string>; rsvp: string; skip: string; open: string; close: string; menu: string }> = {
  it: {
    nav: { story: 'La nostra storia', day: 'Il giorno', gifts: 'Regali', faq: 'Info' },
    rsvp: 'Conferma',
    skip: 'Vai al contenuto',
    open: 'Apri menu',
    close: 'Chiudi menu',
    menu: 'Menu',
  },
  en: {
    nav: { story: 'Our story', day: 'The day', gifts: 'Gifts', faq: 'Info' },
    rsvp: 'RSVP',
    skip: 'Skip to content',
    open: 'Open menu',
    close: 'Close menu',
    menu: 'Menu',
  },
}

export function Header() {
  const t = useT(text)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen
  /**
   * Menu links: the page is locked while the menu is open, and a smooth scroll started
   * while the menu is still closing gets cancelled. Scroll once the menu has gone.
   */
  const pending = useRef<HTMLElement | null>(null)
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    const hash = event.currentTarget.hash
    const target = hash ? document.getElementById(hash.slice(1)) : null
    setMenuOpen(false)
    if (!target) return
    event.preventDefault()
    history.pushState(null, '', hash)
    pending.current = target
  }
  const scrollToPending = () => {
    pending.current?.scrollIntoView()
    pending.current = null
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 motion-safe:transition-colors motion-safe:duration-300 ${solid ? 'bg-surface/90 text-ink backdrop-blur-md' : 'text-surface'}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-full focus:bg-surface focus:px-4 focus:py-3 focus:text-ink"
      >
        {t.skip}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 md:h-20 md:px-10">
        <a href="#hero" className="font-title text-3xl whitespace-nowrap italic">
          {wedding.monogram}
        </a>

        <div className="flex items-center gap-2 md:gap-6">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-8 text-[0.7rem] font-semibold tracking-[0.22em] whitespace-nowrap uppercase">
              {navItems.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="relative py-2 opacity-80 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:opacity-100 hover:after:scale-x-100"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitch />
          <a
            href="#rsvp"
            className={`hidden min-h-11 items-center gap-2 rounded-full px-6 text-xs font-medium tracking-[0.18em] uppercase sm:inline-flex motion-safe:transition-colors ${solid ? 'bg-primary-strong text-surface hover:bg-ink' : 'bg-surface text-ink hover:bg-secondary'}`}
          >
            <MailOpen aria-hidden="true" className="size-4" strokeWidth={1.5} />
            {t.rsvp}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.close : t.open}
            className="grid min-h-11 min-w-11 place-items-center lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
            ) : (
              <Menu aria-hidden="true" className="size-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={scrollToPending}>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.menu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="flex h-[calc(100svh-4rem)] flex-col gap-1 overflow-y-auto px-6 pt-10 pb-10 md:h-[calc(100svh-5rem)] md:px-10">
              {navItems.map((id, index) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.05 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={go}
                    className="group flex min-h-14 items-center justify-between border-b border-ink/10 font-title text-4xl font-light"
                  >
                    {t.nav[id]}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 text-primary-strong motion-safe:transition-transform group-hover:translate-x-1"
                      strokeWidth={1.25}
                    />
                  </a>
                </motion.li>
              ))}
              <li className="mt-10">
                <a
                  href="#rsvp"
                  onClick={go}
                  className="inline-flex min-h-12 items-center rounded-full bg-primary-strong px-8 text-xs font-medium tracking-[0.18em] text-surface uppercase"
                >
                  {t.rsvp}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
