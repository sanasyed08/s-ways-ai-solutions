import { useState } from 'react'
import { ArrowUpRight, Check, Lock, ShieldCheck } from 'lucide-react'
import {
  CURRENCIES,
  type CurrencyCode,
  PAYMENT_DELIVERY_POLICY,
  PRICING_TIERS,
  VIDEO_EDITING_ADDON_INFO,
  formatCurrency,
  getSecondaryConversions,
} from '../data/studio'

const PRICING_DISCLAIMER =
  'Final pricing depends on creative complexity, production requirements and deliverables. GBP, AED, USD and EUR figures are approximate conversions from INR.'

interface PricingSectionProps {
  currency?: CurrencyCode
  onCurrencyChange?: (code: CurrencyCode) => void
  onSelectPackage?: (projectType: string, budget: string, addonNote?: string) => void
}

export function PricingSection({
  currency: controlledCurrency,
  onCurrencyChange,
  onSelectPackage,
}: PricingSectionProps) {
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({})
  const [localCurrency, setLocalCurrency] = useState<CurrencyCode>('INR')
  const currency = controlledCurrency ?? localCurrency
  const setCurrency = (code: CurrencyCode) => {
    setLocalCurrency(code)
    onCurrencyChange?.(code)
  }

  const toggleAddon = (tierId: string) => {
    setSelectedAddons((prev) => ({ ...prev, [tierId]: !prev[tierId] }))
  }

  return (
    <section id="pricing" className="border-b hairline bg-mist">
      <div className="container-site section-pad">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow-green mb-3">06 / Transparent Introductory Pricing</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Clear starting packages for fast-moving brands.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Start any package with a minimal upfront advance (₹500 to ₹2,500, 100% deducted from your final total) before production begins. Optional video editing is +₹2,500 for 15-20s videos and +₹5,000 for 30s and 2-min films.
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-3 border border-ink-500 bg-canvas px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wideish text-muted">
              Currency
            </span>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Display currency">
              {CURRENCIES.map((c) => {
                const active = currency === c.code
                return (
                  <button
                    key={c.code}
                    type="button"
                    data-currency={c.code}
                    aria-pressed={active}
                    onClick={() => setCurrency(c.code)}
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
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wideish text-muted">
            INR base · UK (GBP), UAE (AED), US (USD) &amp; EU (EUR) conversions
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {PRICING_TIERS.map((pkg, idx) => {
            const isLastOddOnTablet =
              PRICING_TIERS.length % 2 === 1 && idx === PRICING_TIERS.length - 1
            const spanClass = pkg.featured
              ? isLastOddOnTablet
                ? 'md:col-span-2 lg:col-span-6'
                : 'lg:col-span-6'
              : 'lg:col-span-4'
            const withAddon = Boolean(pkg.addon && selectedAddons[pkg.id])
            const activeInr = withAddon && pkg.addon ? pkg.addon.totalInr : pkg.amountInr
            const activePrice = formatCurrency(activeInr, currency, {
              approx: currency !== 'INR',
            })
            const secondaryPrices = getSecondaryConversions(activeInr, currency)
            const advanceFormatted = formatCurrency(pkg.advanceInr, currency, {
              approx: currency !== 'INR',
            })
            const advanceSecondary = getSecondaryConversions(pkg.advanceInr, currency)
            const activeBudget = withAddon && pkg.addon ? pkg.addon.budgetValue : pkg.budgetValue
            const addonDisplayLabel = pkg.addon
              ? `${formatCurrency(pkg.addon.amountInr, currency, {
                  plus: true,
                  approx: currency !== 'INR',
                })} extra`
              : ''
            const addonSecondary = pkg.addon
              ? getSecondaryConversions(pkg.addon.amountInr, currency, { plus: true })
              : []
            const activeAddonNote =
              withAddon && pkg.addon
                ? currency === 'INR'
                  ? `Selected add-on: ${pkg.addon.label} (${pkg.addon.priceLabel}, total ${pkg.addon.totalPrice}).`
                  : `Selected add-on: ${pkg.addon.label} (${pkg.addon.priceLabel} / ${addonDisplayLabel}, total ${pkg.addon.totalPrice} / ${activePrice}).`
                : ''

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between border p-7 transition-all duration-300 sm:p-8 ${spanClass} ${
                  pkg.featured
                    ? 'border-green border-t-2 bg-charcoal text-snow shadow-xl'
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
                      {pkg.eyebrow ?? 'Introductory Price'}
                    </span>
                    {pkg.badge && (
                      <span
                        className={`whitespace-nowrap border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wideish ${
                          pkg.featured
                            ? 'border-skyBlue/50 bg-skyBlue/15 text-skyBlue'
                            : 'border-ink-500 bg-mist text-muted'
                        }`}
                      >
                        {pkg.badge}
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
                    className={`mt-2 min-h-[2.5rem] text-xs leading-relaxed ${
                      pkg.featured ? 'text-snow/75' : 'text-muted'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <div className="mt-5 border-y border-current/15 py-4">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-mono text-xs uppercase tracking-wideish ${
                          pkg.featured ? 'text-snow/70' : 'text-muted'
                        }`}
                      >
                        {withAddon ? 'With editing' : 'Starting at'}
                      </span>
                      <span
                        className={`font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl ${
                          pkg.featured ? 'text-skyBlue' : 'text-paper'
                        }`}
                      >
                        {activePrice}
                      </span>
                    </div>
                    <p
                      data-currency-strip={pkg.id}
                      className={`mt-2 font-mono text-[11px] leading-relaxed tabular-nums ${
                        pkg.featured ? 'text-snow/70' : 'text-muted'
                      }`}
                    >
                      {currency === 'INR' ? '≈ ' : ''}
                      {secondaryPrices.map((item) => item.formatted).join(' · ')}
                    </p>
                  </div>

                  <div
                    data-pricing-advance={pkg.id}
                    className={`mt-4 border px-3.5 py-2.5 ${
                      pkg.featured
                        ? 'border-skyBlue/35 bg-skyBlue/10'
                        : 'border-green/35 bg-green/[0.06]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wideish ${
                          pkg.featured ? 'text-skyBlue' : 'text-green'
                        }`}
                      >
                        Kickoff Advance
                      </span>
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          pkg.featured ? 'text-skyBlue' : 'text-paper'
                        }`}
                      >
                        {advanceFormatted}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] leading-snug ${
                        pkg.featured ? 'text-snow/75' : 'text-muted'
                      }`}
                    >
                      Before work starts · Deducted from final total
                    </p>
                    <p
                      className={`mt-1 font-mono text-[10px] leading-snug tabular-nums ${
                        pkg.featured ? 'text-snow/60' : 'text-muted/90'
                      }`}
                    >
                      {currency === 'INR' ? '≈ ' : ''}
                      {advanceSecondary.map((item) => item.formatted).join(' · ')}
                    </p>
                  </div>

                  {pkg.highlights && pkg.highlights.length > 0 && (
                    <div className="mt-5 grid grid-cols-3 divide-x divide-snow/15 border border-snow/15 bg-snow/[0.03] text-center">
                      {pkg.highlights.map((item) => (
                        <div key={item} className="px-2 py-2.5">
                          <span className="font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <ul
                    className={`mt-6 ${
                      pkg.featured
                        ? 'grid gap-3 sm:grid-cols-2 sm:gap-x-6'
                        : 'space-y-3'
                    }`}
                  >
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
                  {pkg.addon && (
                    <button
                      type="button"
                      aria-pressed={withAddon}
                      data-addon-toggle={pkg.id}
                      onClick={() => toggleAddon(pkg.id)}
                      className={`mb-3 block w-full border px-3.5 py-2.5 text-left transition-colors ${
                        pkg.featured
                          ? withAddon
                            ? 'border-skyBlue bg-skyBlue/15 text-snow'
                            : 'border-snow/20 bg-snow/[0.04] text-snow hover:border-skyBlue/70'
                          : withAddon
                            ? 'border-green bg-green/10 text-paper'
                            : 'border-ink-500 bg-mist/60 text-paper hover:border-green/70'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                              pkg.featured
                                ? withAddon
                                  ? 'border-skyBlue bg-skyBlue text-charcoal'
                                  : 'border-snow/35 bg-transparent text-transparent'
                                : withAddon
                                  ? 'border-green bg-green text-onAccent'
                                  : 'border-ink-500 bg-canvas text-transparent'
                            }`}
                          >
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span className="truncate font-mono text-[11px] font-medium uppercase tracking-wideish">
                            {pkg.addon.label}
                          </span>
                        </span>
                        <span
                          className={`shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold tabular-nums ${
                            pkg.featured ? 'text-skyBlue' : 'text-green'
                          }`}
                        >
                          {addonDisplayLabel}
                        </span>
                      </span>
                      <span
                        className={`mt-1 block pl-6 text-[11px] leading-snug ${
                          pkg.featured ? 'text-snow/65' : 'text-muted'
                        }`}
                      >
                        {pkg.addon.description}
                      </span>
                      <span
                        className={`mt-1 block pl-6 font-mono text-[10px] leading-snug tabular-nums ${
                          pkg.featured ? 'text-snow/55' : 'text-muted/90'
                        }`}
                      >
                        {currency === 'INR' ? '≈ ' : ''}
                        {addonSecondary.map((item) => item.formatted).join(' · ')}
                      </span>
                    </button>
                  )}

                  <a
                    href="#contact"
                    onClick={() => onSelectPackage?.(pkg.projectType, activeBudget, activeAddonNote)}
                    className={`w-full ${pkg.featured ? 'btn-green-dark' : 'btn-ghost'}`}
                  >
                    Start with {advanceFormatted} Advance
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col gap-5 border border-ink-500 border-l-2 border-l-green bg-canvas px-6 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-7">
          <div className="max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
              {VIDEO_EDITING_ADDON_INFO.eyebrow}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-paper">
              {VIDEO_EDITING_ADDON_INFO.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {VIDEO_EDITING_ADDON_INFO.summary}
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-1 gap-4 border-t border-ink-500/70 pt-4 sm:grid-cols-2 sm:gap-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            {VIDEO_EDITING_ADDON_INFO.rates.map((rate, i) => {
              const rateMain = formatCurrency(rate.amountInr, currency, {
                plus: true,
                approx: currency !== 'INR',
              })
              const rateSecondary = getSecondaryConversions(rate.amountInr, currency)
              return (
                <div
                  key={rate.id}
                  className={i > 0 ? 'border-t border-ink-500/60 pt-3 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0' : ''}
                >
                  <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                    {rate.label}
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-semibold tracking-tight tabular-nums text-paper">
                    {rateMain}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wideish text-muted">
                    {rate.detail}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tabular-nums text-muted">
                    {currency === 'INR' ? '≈ ' : ''}
                    {rateSecondary.map((item) => item.formatted).join(' · ')}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <aside
          id="payment-policy"
          aria-labelledby="payment-policy-heading"
          className="mt-6 scroll-mt-24 border border-ink-500 border-l-2 border-l-green bg-canvas px-6 py-6 lg:px-7 lg:py-7"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wideish text-green">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {PAYMENT_DELIVERY_POLICY.eyebrow}
              </p>
              <h3
                id="payment-policy-heading"
                className="mt-2 font-display text-lg font-semibold tracking-tight text-paper sm:text-xl"
              >
                {PAYMENT_DELIVERY_POLICY.title}
              </h3>
              <ol className="mt-4 space-y-2 border-t border-ink-500/70 pt-4">
                {PAYMENT_DELIVERY_POLICY.stages.map((stage) => (
                  <li
                    key={stage.num}
                    className="flex items-baseline gap-2.5 font-mono text-[10px] uppercase tracking-wideish text-muted"
                  >
                    <span className="font-semibold text-green">{stage.num}</span>
                    <span>{stage.label}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-ink-500/70 lg:pl-7">
              <div className="max-w-[66ch] space-y-3 text-sm leading-relaxed text-paper/90">
                {PAYMENT_DELIVERY_POLICY.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-2.5 border-t border-ink-500/70 pt-4">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" aria-hidden="true" />
                <p className="font-mono text-xs font-medium leading-relaxed text-paper">
                  {PAYMENT_DELIVERY_POLICY.enforcement}
                </p>
              </div>
            </div>
          </div>
        </aside>

        <p className="mt-6 border-l-2 border-green/70 pl-4 font-mono text-xs leading-relaxed text-muted">
          {PRICING_DISCLAIMER}
        </p>
      </div>
    </section>
  )
}
