import { useMemo, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { useProjectsOV } from '../data/overrides'

const FEATURED_CASE_STUDY_SLUGS = [
  'sleep-brand-image-system',
  'concept-7up',
  'concept-happydent-white-gum',
  'futuristic-neon-chase',
  'ecommerce-image-system',
]

export function CaseStudiesSection() {
  const projects = useProjectsOV()

  const featuredStudies = useMemo(() => {
    const bySlug = new Map(projects.map((p) => [p.slug, p]))
    const picked = FEATURED_CASE_STUDY_SLUGS.map((s) => bySlug.get(s)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p && p.caseStudy),
    )
    return picked.length > 0 ? picked : projects.filter((p) => p.caseStudy).slice(0, 5)
  }, [projects])

  const [activeSlug, setActiveSlug] = useState<string>(
    featuredStudies[0]?.slug ?? 'sleep-brand-image-system',
  )

  const current =
    featuredStudies.find((p) => p.slug === activeSlug) ?? featuredStudies[0]

  if (!current || !current.caseStudy) return null

  const cs = current.caseStudy

  return (
    <section id="case-studies" className="border-b hairline bg-mist">
      <div className="container-site section-pad">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-green mb-3">04 / Case Studies</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              How creative direction turns into deliverables.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every study below is clearly marked as an Independent Concept Project demonstrating repeatable commercial quality, product consistency and end-to-end production control.
          </p>
        </div>

        {/* Study selector strip */}
        <div
          role="tablist"
          aria-label="Featured case studies"
          className="mb-8 flex flex-wrap gap-2 border-b hairline pb-6"
        >
          {featuredStudies.map((study, idx) => {
            const selected = study.slug === current.slug
            return (
              <button
                key={study.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSlug(study.slug)}
                className={`border px-4 py-2.5 text-left transition-all ${
                  selected
                    ? 'border-green bg-green text-onAccent'
                    : 'border-ink-500 bg-canvas text-paper hover:border-green/60'
                }`}
              >
                <span
                  className={`block font-mono text-[10px] uppercase tracking-wideish ${
                    selected ? 'text-onAccent/80' : 'text-muted'
                  }`}
                >
                  0{idx + 1} · {study.caseStudy?.category}
                </span>
                <span className="mt-0.5 block font-display text-sm font-semibold">
                  {study.title}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active Case Study Detail Panel */}
        <article className="grid gap-8 border border-ink-500 bg-canvas p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-ink-500 bg-charcoal">
              <img
                src={current.cover}
                alt={`${current.title} case study hero frame`}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>

            <div className="mt-6 border border-ink-500 bg-mist p-5">
              <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                Key Capabilities Demonstrated
              </p>
              <ul className="mt-3 space-y-2.5">
                {cs.keyCapabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-paper">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="border border-green/50 bg-green/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wideish text-green">
                  {cs.classification}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wideish text-muted">
                  {cs.category}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                {current.title}
              </h3>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="border-t hairline pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                    Creative Objective
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/90">
                    {cs.creativeObjective}
                  </p>
                </div>

                <div className="border-t hairline pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                    Creative Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/90">
                    {cs.creativeSolution}
                  </p>
                </div>

                <div className="border-t hairline pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                    Verified Deliverables
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {cs.deliverables}
                  </p>
                </div>

                <div className="border-t hairline pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                    Production Approach
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {cs.productionApproach}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6">
              <a
                href={`#/project/${current.slug}`}
                className="btn-green"
              >
                Open Full Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                className="btn-ghost"
              >
                Request Something Similar
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
