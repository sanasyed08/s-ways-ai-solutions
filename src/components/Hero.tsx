import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react'
import { HERO_SERVICES, SHOWREEL_MEDIA } from '../data/studio'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b hairline bg-canvas pb-16 pt-28 sm:pb-24 sm:pt-36"
    >
      <div aria-hidden="true" className="hero-aura pointer-events-none absolute inset-0" />

      <div className="container-site relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial positioning column */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 border border-green/40 bg-green/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wideish text-green">
              <span className="h-1.5 w-1.5 rounded-full bg-green" />
              S-WAYS AI Solutions · AI Creative Production Studio
            </p>

            <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-paper sm:text-5xl lg:text-[3.5rem]">
              Ideas Into Visuals.
              <br />
              <span className="text-green">Products Into Experiences.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              We create premium AI-powered product advertisements, photorealistic brand visuals and cinematic promotional videos that help businesses stand out.
            </p>

            {/* Supporting services */}
            <ul
              aria-label="Core creative services"
              className="mt-7 flex flex-wrap gap-2"
            >
              {HERO_SERVICES.map((item) => (
                <li
                  key={item}
                  className="border border-ink-500 bg-mist px-3 py-1.5 font-mono text-[11px] uppercase tracking-wideish text-paper/90"
                >
                  {item}
                </li>
              ))}
            </ul>

            {/* Conversion CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a href="#work" className="btn-green !px-6 !py-3">
                View Our Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn-ghost !px-6 !py-3">
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Cinematic commercial reel preview */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden border border-green/35 bg-charcoal shadow-2xl">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#08080A]">
                <video
                  src={SHOWREEL_MEDIA.src}
                  poster={SHOWREEL_MEDIA.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="S-WAYS AI Solutions commercial portfolio preview reel"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                      Studio Showreel · {SHOWREEL_MEDIA.duration}
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-snow">
                      Product, Luxury, Sleep &amp; Commercial Film Concepts
                    </p>
                  </div>
                  <a
                    href="#showreel"
                    aria-label="Watch full studio showreel"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-skyBlue/80 bg-charcoal/85 text-skyBlue transition-transform duration-300 hover:scale-105 hover:bg-skyBlue hover:text-[#08080A]"
                  >
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-snow/10 border-t border-snow/15 bg-[#0A0A0E] text-center">
                <div className="px-3 py-3">
                  <p className="font-display text-base font-semibold text-snow">9</p>
                  <p className="font-mono text-[9px] uppercase tracking-wideish text-snow/60">
                    Case Studies
                  </p>
                </div>
                <div className="px-3 py-3">
                  <p className="font-display text-base font-semibold text-snow">4</p>
                  <p className="font-mono text-[9px] uppercase tracking-wideish text-snow/60">
                    Core Services
                  </p>
                </div>
                <div className="px-3 py-3">
                  <p className="font-display text-base font-semibold text-skyBlue">100%</p>
                  <p className="font-mono text-[9px] uppercase tracking-wideish text-snow/60">
                    Original Work
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
