import { ArrowUpRight, Check } from 'lucide-react'
import { PRICING_TIERS } from '../data/studio'

const PRICING_DISCLAIMER =
  'Final pricing depends on creative complexity, production requirements and deliverables.'

interface PricingSectionProps {
  onSelectPackage?: (projectType: string, budget: string) => void
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b hairline bg-mist">
      <div className="container-site section-pad">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow-green mb-3">06 / Transparent Introductory Pricing</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Clear starting packages for fast-moving brands.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Introductory starting rates built for D2C launches, e-commerce listings and digital campaigns. Custom production scopes are quoted after reviewing your brief.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between border p-7 transition-all duration-300 sm:p-8 ${
                pkg.featured
                  ? 'border-green bg-charcoal text-snow shadow-xl'
                  : 'border-ink-500 bg-canvas text-paper hover:border-green/70'
              }`}
            >
              <div>
                <div className="flex min-h-[26px] items-center justify-between gap-2">
                  <span
                    className={`whitespace-nowrap font-mono text-[10px] uppercase tracking-wideish ${
                      pkg.featured ? 'text-skyBlue' : 'text-green'
                    }`}
                  >
                    Introductory Price
                  </span>
                  {pkg.featured && (
                    <span className="whitespace-nowrap border border-skyBlue/50 bg-skyBlue/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wideish text-skyBlue">
                      {pkg.badge ?? 'Complete Bundle'}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-4 font-display text-2xl font-semibold tracking-tight ${
                    pkg.featured ? 'text-snow' : 'text-paper'
                  }`}
                >
                  {pkg.name}
                </h3>

                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    pkg.featured ? 'text-snow/70' : 'text-muted'
                  }`}
                >
                  {pkg.summary}
                </p>

                <div className="mt-5 flex items-baseline gap-2 border-y border-current/15 py-4">
                  <span
                    className={`font-mono text-xs uppercase tracking-wideish ${
                      pkg.featured ? 'text-snow/70' : 'text-muted'
                    }`}
                  >
                    Starting at
                  </span>
                  <span
                    className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
                      pkg.featured ? 'text-skyBlue' : 'text-paper'
                    }`}
                  >
                    {pkg.price}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((line) => (
                    <li
                      key={line}
                      className={`flex items-start gap-2.5 text-sm ${
                        pkg.featured ? 'text-snow/90' : 'text-paper/90'
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          pkg.featured ? 'text-skyBlue' : 'text-green'
                        }`}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href="#contact"
                  onClick={() => onSelectPackage?.(pkg.projectType, pkg.budgetValue)}
                  className={`w-full ${pkg.featured ? 'btn-green-dark' : 'btn-ghost'}`}
                >
                  Discuss Your Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 border-l-2 border-green/70 pl-4 font-mono text-xs leading-relaxed text-muted">
          {PRICING_DISCLAIMER}
        </p>
      </div>
    </section>
  )
}
