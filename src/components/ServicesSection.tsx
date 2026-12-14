import { ArrowUpRight, Zap } from 'lucide-react'
import {
  ADVANCE_PAYMENT_INFO,
  CURRENCIES,
  type CurrencyCode,
  SERVICES,
  formatCurrency,
  getSecondaryConversions,
} from '../data/studio'

interface ServicesSectionProps {
  currency?: CurrencyCode
  onCurrencyChange?: (code: CurrencyCode) => void
  onSelectService?: (serviceTitle: string, suggestedBudget?: string) => void
}

export function ServicesSection({
  currency = 'INR',
  onCurrencyChange,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="border-b hairline bg-mist">
      <div className="container-site section-pad">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-green mb-3">02 / What We Create</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Commercial production built for modern brands.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Four focused creative production disciplines designed to turn products into campaign-ready photography, commercial films and scalable e-commerce assets.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-3 border border-ink-500 border-l-2 border-l-green bg-canvas px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between sm:px-5">
          <div className="flex items-start gap-2.5">
            <Zap className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden="true" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                {ADVANCE_PAYMENT_INFO.eyebrow}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-paper/90">
                Minimal upfront advance required before work starts ({formatCurrency(500, currency, { approx: currency !== 'INR' })} to {formatCurrency(2500, currency, { approx: currency !== 'INR' })}), 100% adjusted into your final invoice. Private payment link sent right after brief submission.
              </p>
            </div>
          </div>

          {onCurrencyChange && (
            <div className="flex shrink-0 flex-wrap items-center gap-1.5" role="group" aria-label="Services display currency">
              {CURRENCIES.map((c) => {
                const active = currency === c.code
                return (
                  <button
                    key={c.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onCurrencyChange(c.code)}
                    className={`border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wideish transition-colors ${
                      active
                        ? 'border-green bg-green font-semibold text-onAccent'
                        : 'border-ink-500 bg-mist/60 text-muted hover:border-green/70 hover:text-paper'
                    }`}
                  >
                    {c.shortLabel}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const minFormatted = formatCurrency(service.advanceInr, currency, {
              approx: currency !== 'INR',
            })
            const maxFormatted = service.advanceMaxInr
              ? formatCurrency(service.advanceMaxInr, currency, {
                  approx: currency !== 'INR',
                })
              : null
            const advanceHeadline = maxFormatted
              ? `${minFormatted} - ${maxFormatted}`
              : minFormatted
            const secondaryAdvance = getSecondaryConversions(service.advanceInr, currency)

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between border border-ink-500 bg-canvas p-7 transition-all duration-300 hover:border-green/70 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b hairline pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-wideish text-green">
                      Service {service.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wideish text-muted">
                      Commercial Production
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-paper">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t hairline pt-5">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-wideish text-muted">
                      Deliverables
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-paper/90"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-green" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7">
                  <div
                    data-service-advance={service.id}
                    className="border border-green/35 bg-green/[0.06] px-4 py-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wideish text-green">
                        Kickoff Advance · Before Work Starts
                      </span>
                      <span className="font-display text-lg font-semibold tracking-tight tabular-nums text-paper">
                        {advanceHeadline}
                      </span>
                    </div>
                    {service.advanceTiers ? (
                      <p className="mt-1 font-mono text-[10px] leading-relaxed tabular-nums text-muted">
                        {service.advanceTiers
                          .map(
                            (tier) =>
                              `${tier.label}: ${formatCurrency(tier.amountInr, currency, {
                                approx: currency !== 'INR',
                              })}`,
                          )
                          .join(' · ')}
                      </p>
                    ) : (
                      <p className="mt-1 font-mono text-[10px] leading-relaxed tabular-nums text-muted">
                        {currency === 'INR' ? '≈ ' : ''}
                        {secondaryAdvance.map((item) => item.formatted).join(' · ')}
                      </p>
                    )}
                    <p className="mt-1 text-[11px] leading-snug text-muted">
                      100% adjusted into final invoice · Private payment link sent right after brief
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t hairline pt-5">
                    <a
                      href="#contact"
                      onClick={() => onSelectService?.(service.projectType, service.suggestedBudget)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wideish text-green transition-colors group-hover:text-paper"
                    >
                      Start with {minFormatted} Advance
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href="#work"
                      className="font-mono text-[11px] uppercase tracking-wideish text-muted transition-colors hover:text-paper"
                    >
                      See examples
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
