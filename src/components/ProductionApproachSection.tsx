import { PRODUCTION_STEPS } from '../data/studio'

export function ProductionApproachSection() {
  return (
    <section id="approach" className="border-b hairline bg-canvas">
      <div className="container-site section-pad">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow-green mb-3">05 / Our Production Approach</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              More Than AI Generation. Creative Control at Every Stage.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every commercial deliverable passes through five structured stages so product geometry, lighting continuity and brand tone stay consistent from concept to final export.
          </p>
        </div>

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCTION_STEPS.map((item) => (
            <li
              key={item.num}
              className="flex flex-col justify-between border border-ink-500 bg-mist p-6 transition-colors duration-300 hover:border-green/70"
            >
              <div>
                <div className="flex items-center justify-between border-b hairline pb-3">
                  <span className="font-mono text-sm font-semibold text-green">
                    {item.num}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-green/60" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-paper">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
