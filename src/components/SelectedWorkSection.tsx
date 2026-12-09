import { useMemo, useState } from 'react'
import { ArrowUpRight, Film, Image as ImageIcon, Layers, Play } from 'lucide-react'
import { useRuntime } from '../data/runtime'
import { useProjectsOV, useShowcaseOV, useWorkflowsOV } from '../data/overrides'
import { CHARACTER } from '../data/character'
import type { MediaItem, Project } from '../data/projects'
import Lightbox from './Lightbox'

type LightboxEntry = MediaItem & {
  note?: string
  output?: { src: string; label?: string }
}

type WorkFilter = 'all' | 'campaigns' | 'films' | 'photography' | 'character'

const WORK_TABS: { key: WorkFilter; label: string }[] = [
  { key: 'all', label: 'All Work' },
  { key: 'campaigns', label: 'Brand & E-Commerce' },
  { key: 'films', label: 'AI Commercial Films' },
  { key: 'photography', label: 'Product & Skincare' },
  { key: 'character', label: 'Character & 3D-to-AI' },
]

const FEATURED_SLUGS = [
  'sleep-brand-image-system',
  'concept-7up',
  'concept-happydent-white-gum',
  'bedroom-lifestyle-comp',
  'ecommerce-image-system',
  'futuristic-neon-chase',
]

function categoryForProject(p: Project): WorkFilter {
  if (p.slug === 'concept-7up' || p.slug === 'concept-happydent-white-gum') return 'films'
  if (p.slug === 'futuristic-neon-chase') return 'character'
  return 'campaigns'
}

export function SelectedWorkSection() {
  const { content } = useRuntime()
  const projects = useProjectsOV()
  const showcase = useShowcaseOV()
  const workflows = useWorkflowsOV()
  const conceptImages = useMemo(() => content?.conceptImages ?? [], [content?.conceptImages])
  const character = CHARACTER
  const [filter, setFilter] = useState<WorkFilter>('all')
  const [lightboxItems, setLightboxItems] = useState<LightboxEntry[] | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openLightbox = (items: LightboxEntry[], index: number) => {
    setLightboxItems(items)
    setLightboxIndex(index)
  }

  // Group real product photography & skincare visuals from content.json
  const productPhotos = useMemo(
    () => conceptImages.filter((item) => item.group === 'photos' && item.src),
    [conceptImages],
  )
  const studioConceptStills = useMemo(
    () => conceptImages.filter((item) => item.group !== 'photos' && item.src),
    [conceptImages],
  )

  // Standalone commercial video showcases that do not duplicate full case studies
  const extraFilms = useMemo(
    () =>
      showcase.filter(
        (s) =>
          s.src &&
          s.id !== 'sa8' &&
          s.id !== 'sa7' &&
          s.id !== 'sa5',
      ),
    [showcase],
  )

  const skincareLead = productPhotos[0]
  const visibleProjects = useMemo(() => {
    if (filter === 'all') return projects
    if (filter === 'photography') {
      return projects.filter((p) =>
        ['mattress-hero-studio', 'bedroom-lifestyle-comp', 'reference-controlled-imaging'].includes(p.slug),
      )
    }
    return projects.filter((p) => categoryForProject(p) === filter)
  }, [projects, filter])

  const primaryProjects = useMemo(() => {
    if (filter !== 'all') return visibleProjects
    const map = new Map(projects.map((p) => [p.slug, p]))
    const ordered = FEATURED_SLUGS.map((s) => map.get(s)).filter((p): p is Project => Boolean(p))
    const remaining = projects.filter((p) => !FEATURED_SLUGS.includes(p.slug))
    return [...ordered, ...remaining]
  }, [projects, visibleProjects, filter])

  const allPhotoLightbox: LightboxEntry[] = useMemo(
    () =>
      [...productPhotos, ...studioConceptStills].map((img) => ({
        kind: img.kind ?? 'image',
        src: img.src,
        label: img.caption ?? 'Studio product visual',
      })),
    [productPhotos, studioConceptStills],
  )

  const extraFilmLightbox: LightboxEntry[] = useMemo(
    () =>
      extraFilms.map((item) => ({
        kind: item.kind,
        src: item.src,
        poster: item.poster,
        label: item.title,
        note: item.note,
      })),
    [extraFilms],
  )

  const characterLightbox: LightboxEntry[] = useMemo(
    () =>
      character
        .filter((c) => c.src)
        .map((c) => ({
          kind: c.kind,
          src: c.src,
          poster: c.poster,
          label: c.caption,
        })),
    [character],
  )

  const showSkincareCollection = filter === 'all' || filter === 'photography'
  const showVideoExperiments = filter === 'all' || filter === 'films' || filter === 'character'
  const showCharacterStudies = filter === 'all' || filter === 'character'

  return (
    <section id="work" className="border-b hairline bg-canvas">
      <div className="container-site section-pad">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow-green mb-3">03 / Selected Work</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-5xl">
              Campaigns, films &amp; product worlds.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="flex flex-wrap gap-2"
          >
            {WORK_TABS.map((tab) => {
              const active = filter === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-wideish transition-colors ${
                    active
                      ? 'border-green bg-green text-onAccent'
                      : 'border-ink-500 bg-transparent text-muted hover:border-paper hover:text-paper'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Primary Portfolio Project Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {primaryProjects.map((project, idx) => {
            const isLead = filter === 'all' && idx === 0
            const hasVideo = project.results?.some((r) => r.kind === 'video')
            const category = project.caseStudy?.category ?? 'Creative Production'
            return (
              <a
                key={project.slug}
                href={`#/project/${project.slug}`}
                className={`group flex flex-col overflow-hidden border border-ink-500 bg-mist transition-all duration-300 hover:border-green/80 ${
                  isLead ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-charcoal ${
                    isLead ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={project.cover}
                    alt={`${project.title} campaign visual by S-WAYS AI Solutions`}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-80" />
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <span className="border border-snow/20 bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wideish text-skyBlue backdrop-blur-sm">
                      {category}
                    </span>
                    {hasVideo && (
                      <span className="inline-flex items-center gap-1 border border-snow/20 bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wideish text-snow backdrop-blur-sm">
                        <Film className="h-3 w-3 text-skyBlue" />
                        Film
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    isLead ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wideish text-muted">
                      {project.caseStudy?.classification ?? 'Independent Concept Project'} · {project.year}
                    </p>
                    <h3
                      className={`mt-2.5 font-display font-semibold tracking-tight text-paper transition-colors group-hover:text-green ${
                        isLead ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {project.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t hairline pt-4">
                    <span className="font-mono text-[11px] text-muted">
                      {project.spec.find((s) => s.label === 'deliverables' || s.label === 'output')?.value ??
                        `${project.results?.length ?? 0} deliverables`}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wideish text-green">
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>

        {/* Skincare, Cosmetics & Luxury Product Photography Collection */}
        {showSkincareCollection && (productPhotos.length > 0 || studioConceptStills.length > 0) && (
          <div className="mt-16 border-t hairline pt-14">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow mb-2">Product Photography &amp; Beauty Collection</p>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                  Skincare, luxury &amp; commercial product visuals.
                </h3>
              </div>
              {skincareLead && (
                <button
                  type="button"
                  onClick={() => openLightbox(allPhotoLightbox, 0)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wideish text-green hover:text-paper"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Inspect Full Collection ({allPhotoLightbox.length} HD Visuals)
                </button>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...productPhotos, ...studioConceptStills].map((img, i) => {
                const rawCaption = img.caption ?? 'Commercial AI Product Visual'
                const [headline, ...rest] = rawCaption.split(' · ')
                const detail = rest.join(' · ')
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => openLightbox(allPhotoLightbox, i)}
                    className="group relative flex flex-col overflow-hidden border border-ink-500 bg-mist text-left transition-all duration-300 hover:border-green/80"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                      <img
                        src={img.src}
                        alt={`${headline} by S-WAYS AI Solutions`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute right-3 top-3 border border-snow/20 bg-charcoal/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wideish text-skyBlue backdrop-blur-sm">
                        {img.group === 'photos' ? 'Product Photo' : 'AI Visual'}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <h4 className="font-display text-base font-semibold capitalize text-paper transition-colors group-hover:text-green">
                          {headline}
                        </h4>
                        {detail && (
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                            {detail}
                          </p>
                        )}
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wideish text-green">
                        Inspect Visual
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Additional Commercial Video Spots & Character Studies */}
        {(showVideoExperiments && extraFilms.length > 0) || (showCharacterStudies && character.length > 0) ? (
          <div className="mt-16 border-t hairline pt-14">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow mb-2">Motion Experiments &amp; Character Consistency</p>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                  Commercial spots, 3D-to-AI films &amp; talent continuity.
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-muted">
                Every film and study opens in full-resolution lightbox view. Workflow recordings include their linked final output.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {showVideoExperiments &&
                extraFilms.map((film, idx) => (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => openLightbox(extraFilmLightbox, idx)}
                    className="group flex flex-col overflow-hidden border border-ink-500 bg-mist text-left transition-all duration-300 hover:border-green/80"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
                      {film.poster ? (
                        <img
                          src={film.poster}
                          alt={film.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <video
                          src={film.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                      )}
                      <span className="absolute inset-0 flex items-center justify-center bg-charcoal/35 transition-colors group-hover:bg-charcoal/20">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-skyBlue/80 bg-charcoal/85 text-skyBlue">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </span>
                      <span className="absolute left-3 top-3 border border-snow/20 bg-charcoal/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                        AI Video Spot
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h4 className="font-display text-base font-semibold text-paper group-hover:text-green">
                          {film.title}
                        </h4>
                        {film.note && (
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{film.note}</p>
                        )}
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wideish text-green">
                        Watch Spot <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                ))}

              {showCharacterStudies &&
                character.map((item, idx) => {
                  const [title, ...rest] = item.caption.split(' · ')
                  const note = rest.join(' · ')
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openLightbox(characterLightbox, idx)}
                      className="group flex flex-col overflow-hidden border border-ink-500 bg-mist text-left transition-all duration-300 hover:border-green/80"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
                        <img
                          src={item.src}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <span className="absolute left-3 top-3 border border-snow/20 bg-charcoal/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                          Character Consistency
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h4 className="font-display text-base font-semibold text-paper group-hover:text-green">
                            {title}
                          </h4>
                          {note && (
                            <p className="mt-1.5 text-xs leading-relaxed text-muted">{note}</p>
                          )}
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wideish text-green">
                          Inspect Study <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </button>
                  )
                })}
            </div>
          </div>
        ) : null}

        {/* Attached ComfyUI Workflow Runs (keeps output thumbnails paired with parent videos) */}
        {filter === 'character' && workflows.length > 0 && (
          <div className="mt-12 border-t hairline pt-10">
            <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wideish text-muted">
              <Layers className="h-3.5 w-3.5 text-green" />
              Production Workflow Recordings (outputs attached to each run)
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {workflows.map((wf, idx) => {
                const wfLightbox: LightboxEntry[] = workflows.map((w) => ({
                  kind: w.kind,
                  src: w.src,
                  poster: w.poster,
                  label: w.title,
                  note: w.note,
                  output: w.output,
                }))
                return (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => openLightbox(wfLightbox, idx)}
                    className="group flex flex-col overflow-hidden border border-ink-500 bg-mist text-left transition-all duration-300 hover:border-green/80"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
                      <img
                        src={wf.poster || wf.output?.src}
                        alt={wf.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-charcoal/35">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-skyBlue bg-charcoal/85 text-skyBlue">
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        </span>
                      </span>
                      {wf.output?.src && (
                        <img
                          src={wf.output.src}
                          alt={wf.output.label ?? 'Workflow output'}
                          className="absolute bottom-2.5 right-2.5 h-14 w-14 border border-skyBlue/80 object-cover shadow-lg"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <h4 className="font-display text-sm font-semibold text-paper group-hover:text-green">
                        {wf.title}
                      </h4>
                      {wf.note && (
                        <p className="mt-1 line-clamp-2 text-xs text-muted">{wf.note}</p>
                      )}
                    </div>
                  </button>
                )
              })}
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
