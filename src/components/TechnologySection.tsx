import { useState } from 'react'
import { Play } from 'lucide-react'
import { TECH_GROUPS } from '../data/studio'
import { useWorkflowsOV } from '../data/overrides'
import type { MediaItem } from '../data/projects'
import Lightbox from './Lightbox'

type WorkflowLightboxEntry = MediaItem & {
  output?: { src: string; label?: string }
}

export function TechnologySection() {
  const workflows = useWorkflowsOV()
  const [lightboxItems, setLightboxItems] = useState<WorkflowLightboxEntry[] | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const workflowLightbox: WorkflowLightboxEntry[] = workflows.map((w) => ({
    kind: w.kind,
    src: w.src,
    poster: w.poster,
    label: w.title,
    output: w.output,
  }))

  return (
    <section id="technology" className="border-b hairline bg-canvas">
      <div className="container-site section-pad">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow-green mb-3">07 / Technology &amp; Capabilities</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Production engineering behind the art direction.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Tools serve the creative brief, never the other way around. We run controlled local and cloud pipelines tailored to product fidelity, consistent lighting and repeatable campaign delivery.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {TECH_GROUPS.map((group) => (
              <div key={group.heading} className="border border-ink-500 bg-mist p-6">
                <p className="font-mono text-[10px] uppercase tracking-wideish text-green">
                  {group.heading}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-ink-500 bg-canvas px-3 py-1.5 font-mono text-xs text-paper"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Supporting ComfyUI Workflow Proof Strip (output thumbnails stay attached to video runs) */}
        {workflows.length > 0 && (
          <div className="mt-12 border-t hairline pt-10">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-mono text-[11px] uppercase tracking-wideish text-muted">
                Inside the Pipeline · ComfyUI Screen Recordings &amp; Attached Outputs
              </p>
              <span className="font-mono text-[11px] text-muted">
                Click any recording to view pipeline &amp; final output side by side
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {workflows.map((wf, idx) => (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => {
                    setLightboxItems(workflowLightbox)
                    setLightboxIndex(idx)
                  }}
                  className="group flex flex-col overflow-hidden border border-ink-500 bg-mist text-left transition-colors duration-300 hover:border-green/80"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
                    <img
                      src={wf.poster || wf.output?.src}
                      alt={wf.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-charcoal/30 transition-colors group-hover:bg-charcoal/15">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-skyBlue/80 bg-charcoal/85 text-skyBlue">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </span>
                    {wf.output?.src && (
                      <div className="absolute bottom-2.5 right-2.5 overflow-hidden border border-skyBlue/80 bg-charcoal shadow-lg">
                        <img
                          src={wf.output.src}
                          alt={wf.output.label ?? 'Workflow output still'}
                          loading="lazy"
                          className="h-14 w-14 object-cover"
                        />
                        <span className="block bg-charcoal/90 px-1 py-0.5 text-center font-mono text-[8px] uppercase tracking-wider text-skyBlue">
                          Output
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-sm font-semibold text-paper group-hover:text-green">
                      {wf.title}
                    </h3>
                    {wf.note && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                        {wf.note}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {lightboxItems && (
        <Lightbox
          items={lightboxItems}
          index={lightboxIndex}
          onClose={() => setLightboxItems(null)}
          onNav={setLightboxIndex}
          extra={
            lightboxItems[lightboxIndex]?.output?.src
              ? {
                  kind: 'image',
                  src: lightboxItems[lightboxIndex].output!.src,
                  label: lightboxItems[lightboxIndex].output!.label ?? 'Final output',
                }
              : null
          }
        />
      )}
    </section>
  )
}
