import { useEffect, useRef, useState } from 'react'
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { SHOWREEL_CHAPTERS, SHOWREEL_MEDIA } from '../data/studio'

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function ShowreelSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(28.5)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onTime = () => setCurrentTime(v.currentTime)
    const onMeta = () => {
      if (v.duration && Number.isFinite(v.duration)) setDuration(v.duration)
    }
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => setPlaying(false)
    const onError = () => setHasError(true)

    v.addEventListener('timeupdate', onTime)
    v.addEventListener('loadedmetadata', onMeta)
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    v.addEventListener('ended', onEnded)
    v.addEventListener('error', onError)
    return () => {
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('loadedmetadata', onMeta)
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('ended', onEnded)
      v.removeEventListener('error', onError)
    }
  }, [])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v || hasError) return
    if (v.paused) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const seekTo = (sec: number) => {
    const v = videoRef.current
    if (!v || hasError) return
    v.currentTime = Math.min(Math.max(sec, 0), duration)
    setCurrentTime(v.currentTime)
    if (v.paused) {
      v.play().catch(() => {})
    }
  }

  const enterFullscreen = () => {
    const el = containerRef.current
    if (!el) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {})
    } else if (videoRef.current && 'webkitEnterFullscreen' in videoRef.current) {
      ;(videoRef.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.()
    }
  }

  const activeChapterIndex = SHOWREEL_CHAPTERS.reduce((acc, ch, i) => {
    return currentTime >= ch.time ? i : acc
  }, 0)

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <section id="showreel" className="border-b hairline bg-canvas">
      <div className="container-site section-pad">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-green mb-3">01 / Studio Showreel</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Commercial work in motion.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            A 28-second edit compiled directly from our studio portfolio: photorealistic product photography, luxury visuals, sleep brand campaigns and AI commercial film concepts.
          </p>
        </div>

        <div
          ref={containerRef}
          className="group relative overflow-hidden border border-ink-500 bg-charcoal shadow-2xl"
        >
          <div className="relative aspect-video w-full bg-[#08080A]">
            {hasError ? (
              <div className="relative flex h-full w-full items-center justify-center">
                <img
                  src={SHOWREEL_MEDIA.poster}
                  alt="S-WAYS AI Solutions studio showreel preview frame"
                  className="h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal/70 px-6 text-center">
                  <p className="font-mono text-xs uppercase tracking-wideish text-skyBlue">
                    Showreel playback unavailable
                  </p>
                  <p className="mt-2 max-w-md text-sm text-snow/80">
                    Explore the individual films and full campaign case studies below.
                  </p>
                  <a href="#work" className="btn-green-dark mt-5">
                    Explore Selected Work
                  </a>
                </div>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  src={SHOWREEL_MEDIA.src}
                  poster={SHOWREEL_MEDIA.poster}
                  playsInline
                  muted={muted}
                  preload="metadata"
                  onClick={togglePlay}
                  aria-label="S-WAYS AI Solutions Studio Showreel"
                  className="h-full w-full cursor-pointer object-cover"
                />

                {!playing && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play S-WAYS AI Solutions Studio Showreel"
                    className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-charcoal/20 transition-opacity duration-300"
                  >
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border border-skyBlue/80 bg-charcoal/85 text-skyBlue shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </span>
                    <span className="mt-4 font-mono text-[11px] uppercase tracking-wideish text-snow">
                      Play Studio Showreel · {SHOWREEL_MEDIA.duration}
                    </span>
                  </button>
                )}

                <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 border border-snow/15 bg-charcoal/75 px-3 py-1.5 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-skyBlue" />
                  <span className="font-mono text-[10px] uppercase tracking-wideish text-snow/90">
                    {SHOWREEL_CHAPTERS[activeChapterIndex]?.title}
                  </span>
                </div>
              </>
            )}
          </div>

          {!hasError && (
            <div className="border-t border-snow/15 bg-[#0A0A0E] px-4 py-3 text-snow sm:px-5">
              <div className="mb-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? 'Pause showreel' : 'Play showreel'}
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-snow/20 text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const ratio = (e.clientX - rect.left) / rect.width
                    seekTo(ratio * duration)
                  }}
                  aria-label="Seek showreel timeline"
                  className="relative h-2 flex-1 cursor-pointer bg-snow/15"
                >
                  <span
                    className="block h-full bg-skyBlue transition-[width] duration-100"
                    style={{ width: `${progressPct}%` }}
                  />
                </button>

                <span className="shrink-0 font-mono text-[11px] tabular-nums text-snow/75">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-snow/20 text-snow/80 transition-colors hover:border-skyBlue hover:text-skyBlue"
                >
                  {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={enterFullscreen}
                  aria-label="Toggle fullscreen"
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-snow/20 text-snow/80 transition-colors hover:border-skyBlue hover:text-skyBlue"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
                {SHOWREEL_CHAPTERS.map((ch, idx) => {
                  const isActive = idx === activeChapterIndex
                  return (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => seekTo(ch.time)}
                      className={`border px-2.5 py-2 text-left transition-colors ${
                        isActive
                          ? 'border-skyBlue/70 bg-skyBlue/10 text-snow'
                          : 'border-snow/10 bg-transparent text-snow/65 hover:border-snow/30 hover:text-snow'
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                        {ch.range}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-medium">
                        {ch.title}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
