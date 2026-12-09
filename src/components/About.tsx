import { ArrowUpRight } from 'lucide-react'
import { FOUNDER_NAME, STUDIO_LOCATION, STUDIO_NAME } from '../data/social'

export default function About() {
  return (
    <section id="about" className="border-b hairline bg-mist">
      <div className="container-site section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="eyebrow-green mb-4">08 / About S-WAYS</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Creative Thinking Meets Generative Technology.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p className="text-paper/90">
                S-WAYS AI Solutions is an independent AI creative production studio focused on transforming product ideas, brand concepts and advertising briefs into visually compelling digital content.
              </p>
              <p>
                We combine creative direction, generative AI and controlled production workflows to create photorealistic product imagery, cinematic advertisements and scalable brand visuals.
              </p>
              <p>
                Our approach brings together the imagination of creative production and the flexibility of modern AI tools.
              </p>
            </div>

            <div className="mt-8">
              <a href="#contact" className="btn-green">
                Start a Conversation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <aside className="border border-ink-500 bg-canvas p-7 sm:p-8 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
              Founder-Led Creative Studio
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold text-paper">
              Direct creative leadership from brief to delivery.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Led directly by founder {FOUNDER_NAME}, every project receives hands-on creative direction, consistent product art supervision and controlled AI execution without agency middle layers.
            </p>

            <dl className="mt-6 space-y-3 border-t hairline pt-5 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-wideish text-muted">Studio</dt>
                <dd className="text-right font-medium text-paper">{STUDIO_NAME}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-wideish text-muted">Founder</dt>
                <dd className="text-right font-medium text-paper">{FOUNDER_NAME}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-wideish text-muted">Focus</dt>
                <dd className="text-right text-paper/90">D2C, E-Commerce, Agencies &amp; Startups</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-wideish text-muted">Availability</dt>
                <dd className="text-right text-paper/90">{STUDIO_LOCATION}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
