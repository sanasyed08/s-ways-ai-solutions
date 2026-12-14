import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { PRICING_TIERS, VIDEO_EDITING_ADDON_INFO } from '../data/studio'

const PRICING_DISCLAIMER =
  'Final pricing depends on creative complexity, production requirements and deliverables.'

interface PricingSectionProps {
  onSelectPackage?: (projectType: string, budget: string, addonNote?: string) => void
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({})

  const toggleAddon = (tierId: string) => {
    setSelectedAddons((prev) => ({ ...prev, [tierId]: !prev[tierId] }))
  }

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
            Introductory starting rates for D2C product shoots, 15s and 30s commercial ads, launch bundles and 2-minute AI micro dramas. Full post-production video editing is available as a +₹5,000 add-on.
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
            const activePrice = withAddon && pkg.addon ? pkg.addon.totalPrice : pkg.price
            const activeBudget = withAddon && pkg.addon ? pkg.addon.budgetValue : pkg.budgetValue
            const activeAddonNote =
              withAddon && pkg.addon
                ? `Selected add-on: ${pkg.addon.label} (${pkg.addon.priceLabel}, total ${pkg.addon.totalPrice}).`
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

                  <div className="mt-5 flex items-baseline gap-2 border-y border-current/15 py-4">
                    <span
                      className={`font-mono text-xs uppercase tracking-wideish ${
                        pkg.featured ? 'text-snow/70' : 'text-muted'
                      }`}
                    >
                      {withAddon ? 'With editing' : 'Starting at'}
                    </span>
                    <span
                      className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
                        pkg.featured ? 'text-skyBlue' : 'text-paper'
                      }`}
                    >
                      {activePrice}
                    </span>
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
                          className={`shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold ${
                            pkg.featured ? 'text-skyBlue' : 'text-green'
                          }`}
                        >
                          {pkg.addon.priceLabel}
                        </span>
                      </span>
                      <span
                        className={`mt-1 block pl-6 text-[11px] leading-snug ${
                          pkg.featured ? 'text-snow/65' : 'text-muted'
                        }`}
                      >
                        {pkg.addon.description}
                      </span>
                    </button>
                  )}

                  <a
                    href="#contact"
                    onClick={() => onSelectPackage?.(pkg.projectType, activeBudget, activeAddonNote)}
                    className={`w-full ${pkg.featured ? 'btn-green-dark' : 'btn-ghost'}`}
                  >
                    Discuss Your Project
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col gap-4 border border-ink-500 border-l-2 border-l-green bg-canvas px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
              {VIDEO_EDITING_ADDON_INFO.eyebrow}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-paper">
              {VIDEO_EDITING_ADDON_INFO.title} ({VIDEO_EDITING_ADDON_INFO.priceLabel} extra)
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {VIDEO_EDITING_ADDON_INFO.summary}
            </p>
          </div>
          <div className="shrink-0 sm:border-l sm:border-ink-500/70 sm:pl-6 sm:text-right">
            <p className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
              {VIDEO_EDITING_ADDON_INFO.priceLabel}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wideish text-muted">
              {VIDEO_EDITING_ADDON_INFO.unitLabel}
            </p>
          </div>
        </div>

        <p className="mt-6 border-l-2 border-green/70 pl-4 font-mono text-xs leading-relaxed text-muted">
          {PRICING_DISCLAIMER}
        </p>
      </div>
    </section>
  )
}
