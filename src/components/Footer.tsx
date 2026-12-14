import BrandLogo from './BrandLogo'
import LinkedInIcon from './LinkedInIcon'
import GitHubIcon from './GitHubIcon'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, STUDIO_NAME, WHATSAPP_NUMBER } from '../data/social'
import { useT } from '../data/runtime'

const FOOTER_LINKS = [
  { href: '#showreel', label: 'Showreel' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Selected Work' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#approach', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#payment-policy', label: 'Payment Policy' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Start a Project' },
]

export default function Footer() {
  const t = useT()
  const year = new Date().getFullYear()
  const linkedinUrl = t('social.linkedin', LINKEDIN_URL).trim()
  const githubUrl = t('social.github', GITHUB_URL).trim()
  const email = t('social.email', EMAIL).trim()
  const whatsappDigits = t('social.whatsapp', WHATSAPP_NUMBER).replace(/[^\d]/g, '')

  return (
    <footer className="site-footer border-t border-skyBlue/20 bg-[#050507] text-snow">
      <div className="container-site py-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="shrink-0 space-y-3">
            <BrandLogo size="md" tone="dark" />
            <p className="max-w-[250px] font-mono text-[11px] uppercase tracking-wideish text-snow/65">
              Ideas Into Visuals. Products Into Experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2.5 lg:justify-end">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wideish text-snow/70 transition-colors hover:text-skyBlue"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-snow/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-snow/55">
            © {year} {STUDIO_NAME}. Independent AI Creative Production Studio.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {email && (
              <a
                href={`mailto:${email}`}
                className="font-mono text-[11px] uppercase tracking-wideish text-snow/70 transition-colors hover:text-skyBlue"
              >
                Email
              </a>
            )}
            {whatsappDigits && (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-wideish text-snow/70 transition-colors hover:text-skyBlue"
              >
                WhatsApp
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wideish text-snow/70 transition-colors hover:text-skyBlue"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wideish text-snow/70 transition-colors hover:text-skyBlue"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
            <a
              href="#/admin"
              className="border border-snow/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wideish text-snow/50 transition-colors hover:border-skyBlue hover:text-skyBlue"
            >
              Studio Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
