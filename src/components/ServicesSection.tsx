import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/studio'

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b hairline bg-mist">
      <div className="container-site section-pad">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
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

        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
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

              <div className="mt-8 flex items-center justify-between border-t hairline pt-5">
                <a
                  href="#contact"
                  onClick={() => onSelectService?.(service.projectType)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wideish text-green transition-colors group-hover:text-paper"
                >
                  Discuss this service
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#work"
                  className="font-mono text-[11px] uppercase tracking-wideish text-muted transition-colors hover:text-paper"
                >
                  See examples
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
