import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import ThemeSelect from './ThemeSelect'
import BrandLogo from './BrandLogo'

const NAV_LINKS = [
  { href: '#showreel', label: 'Showreel' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#approach', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
]

export default function Header() {
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-ink-500/80 bg-canvas/90 backdrop-blur-md">
      <div aria-hidden="true" className="header-strip absolute inset-x-0 top-0 h-[2px] bg-green" />
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#/"
            className="flex shrink-0 items-center py-1 transition-opacity duration-200 hover:opacity-90"
            aria-label="S-WAYS AI Solutions home"
            onClick={() => setOpen(false)}
          >
            <BrandLogo size="header" />
          </a>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wideish text-muted transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeSelect />
          <a href="#contact" className="btn-green !px-4 !py-2">
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile / tablet controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSelect />
          <a href="#contact" className="btn-green hidden !px-3 !py-1.5 sm:inline-flex">
            Start a Project
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center border border-ink-500 text-paper transition-colors hover:border-green hover:text-green"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-200 ${
                  open ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] h-[2px] w-full bg-current transition-opacity duration-200 ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[12px] h-[2px] w-full bg-current transition-transform duration-200 ${
                  open ? '-translate-y-[6px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t hairline bg-canvas/98 backdrop-blur-md lg:hidden"
        >
          <div className="container-site flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink-600/60 py-3.5 font-mono text-xs uppercase tracking-wideish text-paper transition-colors hover:text-green"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-green mt-4 w-full justify-center !py-3"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </nav>
      )}

      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="header-progress absolute bottom-0 left-0 h-[2px] bg-green transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </header>
  )
}
