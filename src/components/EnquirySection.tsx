import { type FormEvent, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { useT } from '../data/runtime'
import {
  EMAIL,
  FORM_ENDPOINT,
  FOUNDER_NAME,
  GITHUB_URL,
  LINKEDIN_URL,
  PORTFOLIO_URL,
  STUDIO_LOCATION,
  STUDIO_NAME,
  WHATSAPP_NUMBER,
} from '../data/social'
import {
  BUDGET_OPTIONS,
  type CurrencyCode,
  PAYMENT_DELIVERY_POLICY,
  PROJECT_TYPES,
  formatAdvanceBriefLabel,
  formatBudgetOptionLabel,
  formatCurrency,
  getProjectAdvanceInr,
  getSecondaryConversions,
} from '../data/studio'

interface EnquirySectionProps {
  currency?: CurrencyCode
  presetProjectType?: string
  presetBudget?: string
  presetAddonNote?: string
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'dispatched' | 'ready_to_share' | 'error'

interface FormFields {
  name: string
  company: string
  email: string
  whatsapp: string
  projectType: string
  budget: string
  description: string
}

function buildBriefText(f: FormFields): string {
  const advanceInr = getProjectAdvanceInr(f.projectType)
  return [
    `New Project Enquiry for ${STUDIO_NAME}`,
    '----------------------------------------',
    `Name: ${f.name.trim()}`,
    `Company / Brand: ${f.company.trim() || 'Not specified'}`,
    `Email: ${f.email.trim()}`,
    `WhatsApp: ${f.whatsapp.trim() || 'Not provided'}`,
    `Project Type: ${f.projectType}`,
    `Estimated Budget: ${f.budget}`,
    `Minimal Kickoff Advance: ${formatAdvanceBriefLabel(advanceInr)} (before work starts, 100% adjusted into final invoice)`,
    '',
    'Project Description:',
    f.description.trim(),
    '',
    `Source: ${PORTFOLIO_URL}`,
  ].join('\n')
}

export function EnquirySection({
  currency = 'INR',
  presetProjectType,
  presetBudget,
  presetAddonNote,
}: EnquirySectionProps) {
  const t = useT()
  const email = t('social.email', EMAIL).trim()
  const whatsappRaw = t('social.whatsapp', WHATSAPP_NUMBER).trim()
  const whatsappDigits = whatsappRaw.replace(/[^\d]/g, '')
  const linkedin = t('social.linkedin', LINKEDIN_URL).trim()
  const github = t('social.github', GITHUB_URL).trim()
  const formEndpoint = t('contact.formEndpoint', FORM_ENDPOINT).trim()

  const [fields, setFields] = useState<FormFields>({
    name: '',
    company: '',
    email: '',
    whatsapp: '',
    projectType: presetProjectType || PROJECT_TYPES[0],
    budget: presetBudget || BUDGET_OPTIONS[1],
    description: presetAddonNote ? `${presetAddonNote}\n` : '',
  })

  const [lastPresetKey, setLastPresetKey] = useState(
    `${presetProjectType ?? ''}|${presetBudget ?? ''}|${presetAddonNote ?? ''}`,
  )
  const currentPresetKey = `${presetProjectType ?? ''}|${presetBudget ?? ''}|${presetAddonNote ?? ''}`
  if (currentPresetKey !== lastPresetKey && (presetProjectType || presetBudget || presetAddonNote)) {
    setLastPresetKey(currentPresetKey)
    setFields((prev) => {
      const cleaned = prev.description.replace(/^Selected add-on:[^\n]*\n?/, '')
      const nextDescription = presetAddonNote
        ? `${presetAddonNote}\n${cleaned}`
        : cleaned
      return {
        ...prev,
        projectType: presetProjectType || prev.projectType,
        budget: presetBudget || prev.budget,
        description: nextDescription,
      }
    })
  }

  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [validationError, setValidationError] = useState('')
  const [copied, setCopied] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  const updateField = <K extends keyof FormFields>(key: K, value: FormFields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }))
    if (validationError) setValidationError('')
  }

  const validate = (): string | null => {
    if (!fields.name.trim()) return 'Please enter your name.'
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      return 'Please enter a valid email address.'
    }
    if (!fields.description.trim() || fields.description.trim().length < 10) {
      return 'Please share a brief description of your product, campaign or idea (at least 10 characters).'
    }
    return null
  }

  const briefText = buildBriefText(fields)
  const activeAdvanceInr = getProjectAdvanceInr(fields.projectType)
  const activeAdvanceDisplay = formatCurrency(activeAdvanceInr, currency, {
    approx: currency !== 'INR',
  })
  const activeAdvanceSecondary = getSecondaryConversions(activeAdvanceInr, currency)
  const activeAdvanceBrief = formatAdvanceBriefLabel(activeAdvanceInr)
  const isCustomAdvance = fields.projectType === 'Custom Commercial Production'

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setValidationError('Unable to copy automatically. You can download the brief file below.')
    }
  }

  const handleDownloadBrief = () => {
    const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `s-ways-project-brief-${Date.now()}.txt`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) {
      setValidationError(err)
      return
    }

    setValidationError('')

    // Mode 1: Real serverless form endpoint configured (Apps Script / Formspree / JSON webhook)
    if (formEndpoint) {
      setSubmitState('submitting')
      setStatusMessage('')
      try {
        // Google Apps Script Web Apps do not support CORS OPTIONS preflight;
        // text/plain keeps it a CORS simple request while Apps Script parses JSON cleanly.
        const isAppsScript = /script\.google\.com/i.test(formEndpoint)
        const headers: Record<string, string> = isAppsScript
          ? { 'Content-Type': 'text/plain;charset=utf-8' }
          : { 'Content-Type': 'application/json', Accept: 'application/json' }

        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            name: fields.name.trim(),
            company: fields.company.trim(),
            email: fields.email.trim(),
            whatsapp: fields.whatsapp.trim(),
            projectType: fields.projectType,
            budget: fields.budget,
            kickoffAdvance: activeAdvanceBrief,
            description: fields.description.trim(),
            source: PORTFOLIO_URL,
            _gotcha: honeypot,
            _subject: `S-WAYS Project Enquiry: ${fields.projectType} (${fields.name.trim()}) [Advance: ${formatCurrency(activeAdvanceInr, 'INR')}]`,
          }),
        })
        if (!res.ok) {
          throw new Error(`Submission endpoint returned status ${res.status}.`)
        }
        const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
        if (data && data.ok === false) {
          throw new Error(data.error || 'Submission rejected by endpoint.')
        }
        setSubmitState('sent')
        setStatusMessage(
          `Your project enquiry has been delivered to S-WAYS AI Solutions. We will send your private ${activeAdvanceDisplay} kickoff advance payment link shortly so production can begin right away.`,
        )
        setFields((prev) => ({
          ...prev,
          name: '',
          company: '',
          email: '',
          whatsapp: '',
          description: '',
        }))
        return
      } catch (error) {
        setSubmitState('error')
        setStatusMessage(
          error instanceof Error
            ? `Direct submission failed (${error.message}). You can copy or download your formatted brief below.`
            : 'Direct submission failed. You can copy or download your formatted brief below.',
        )
        return
      }
    }

    // Mode 2: Direct verified studio email configured -> launch prefilled email client
    if (email) {
      const subject = encodeURIComponent(
        `Project Enquiry: ${fields.projectType} (${fields.company.trim() || fields.name.trim()})`,
      )
      const body = encodeURIComponent(briefText)
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
      setSubmitState('dispatched')
      setStatusMessage(
        `Your email client has been opened with a pre-filled brief addressed to ${email}. You can also copy or download your brief below.`,
      )
      return
    }

    // Mode 3: Direct verified WhatsApp number configured -> launch WhatsApp brief
    if (whatsappDigits) {
      const waUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(briefText)}`
      window.open(waUrl, '_blank', 'noopener,noreferrer')
      setSubmitState('dispatched')
      setStatusMessage(
        'WhatsApp has been opened with your formatted project brief. You can also copy or download a copy below.',
      )
      return
    }

    // Mode 4: Transparent static-site mode (no fake delivery claim!)
    setSubmitState('ready_to_share')
    setStatusMessage(
      'Your project brief is validated and ready. Because this static portfolio does not yet have a live form endpoint or public studio email configured, the brief has NOT been transmitted to a server. Copy or download your formatted brief below to share it directly, or connect a Formspree endpoint in src/data/social.ts or #/admin.',
    )
  }

  const deliveryModeLabel = formEndpoint
    ? 'Direct Studio Enquiry Active'
    : email
      ? `Direct Email Dispatch (${email})`
      : whatsappDigits
        ? 'Direct WhatsApp Dispatch'
        : 'Brief Builder Mode (connect Formspree, email or WhatsApp in social.ts / #/admin for live delivery)'

  const submitButtonLabel = formEndpoint
    ? `Submit Brief & Get ${activeAdvanceDisplay} Advance Link`
    : email
      ? 'Open Prefilled Email Brief'
      : whatsappDigits
        ? 'Send Brief via WhatsApp'
        : 'Prepare Formatted Project Brief'

  return (
    <section id="contact" className="bg-charcoal text-snow">
      <div className="container-site section-pad">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left column: Positioning & Direct Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="eyebrow-green eyebrow-on-dark mb-4">09 / Start a Project</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-snow sm:text-5xl">
                Let&apos;s Build Your Next Campaign.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-snow/80">
                Have a product, campaign or creative idea? Let&apos;s turn it into visuals your audience remembers.
              </p>

              <div className="mt-8 space-y-3 border-t border-snow/15 pt-7">
                <p className="font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                  Studio Details &amp; Direct Links
                </p>

                <div className="space-y-2 text-sm text-snow/85">
                  <p>
                    <span className="font-mono text-xs uppercase tracking-wideish text-snow/55">Studio: </span>
                    {STUDIO_NAME} (Founder-led by {FOUNDER_NAME})
                  </p>
                  <p>
                    <span className="font-mono text-xs uppercase tracking-wideish text-snow/55">Location: </span>
                    {STUDIO_LOCATION}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 pt-2">
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center justify-between border border-snow/20 px-4 py-3 text-sm text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Mail className="h-4 w-4 text-skyBlue" />
                        {email}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {whatsappDigits && (
                    <a
                      href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                        'Hi S-WAYS AI Solutions, I would like to discuss a creative project.',
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between border border-snow/20 px-4 py-3 text-sm text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <MessageCircle className="h-4 w-4 text-skyBlue" />
                        WhatsApp Studio Direct
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {linkedin && (
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between border border-snow/20 px-4 py-3 text-sm text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <ExternalLink className="h-4 w-4 text-skyBlue" />
                        LinkedIn Profile
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between border border-snow/20 px-4 py-3 text-sm text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <ExternalLink className="h-4 w-4 text-skyBlue" />
                        GitHub
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  <a
                    href="#work"
                    className="flex items-center justify-between border border-snow/20 px-4 py-3 text-sm text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                  >
                    <span>Explore Portfolio &amp; Case Studies</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 border border-snow/15 bg-snow/[0.03] p-4">
              <p className="font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                Enquiry Routing Status
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-snow/70">
                {deliveryModeLabel}
              </p>
            </div>
          </div>

          {/* Right column: Functional Project Enquiry Form */}
          <div className="border border-snow/20 bg-[#0E0E13] p-6 sm:p-9 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div aria-hidden="true" className="hidden">
                <label htmlFor="enq-website">Website</label>
                <input
                  id="enq-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-wideish text-snow/80"
                  >
                    Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={fields.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    className="w-full border border-snow/20 bg-charcoal px-4 py-3 text-sm text-snow placeholder:text-snow/40 focus:border-skyBlue focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enq-company"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-wideish text-snow/80"
                  >
                    Company / Brand
                  </label>
                  <input
                    id="enq-company"
                    type="text"
                    value={fields.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="Brand, agency or startup name"
                    className="w-full border border-snow/20 bg-charcoal px-4 py-3 text-sm text-snow placeholder:text-snow/40 focus:border-skyBlue focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-wideish text-snow/80"
                  >
                    Email *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={fields.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@brand.com"
                    className="w-full border border-snow/20 bg-charcoal px-4 py-3 text-sm text-snow placeholder:text-snow/40 focus:border-skyBlue focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enq-whatsapp"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-wideish text-snow/80"
                  >
                    WhatsApp (Optional)
                  </label>
                  <input
                    id="enq-whatsapp"
                    type="tel"
                    value={fields.whatsapp}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    placeholder="+91 or country code + number"
                    className="w-full border border-snow/20 bg-charcoal px-4 py-3 text-sm text-snow placeholder:text-snow/40 focus:border-skyBlue focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-type"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-wideish text-snow/80"
                  >
                    Project Type
                  </label>
                  <select
                    id="enq-type"
                    value={fields.projectType}
                    onChange={(e) => updateField('projectType', e.target.value)}
                    className="w-full border border-snow/20 bg-charcoal px-4 py-3 text-sm text-snow focus:border-skyBlue focus:outline-none"
                  >
                    {PROJECT_TYPES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enq-budget"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-wideish text-snow/80"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="enq-budget"
                    value={fields.budget}
                    onChange={(e) => updateField('budget', e.target.value)}
                    className="w-full border border-snow/20 bg-charcoal px-4 py-3 text-sm text-snow focus:border-skyBlue focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {formatBudgetOptionLabel(opt)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                data-contact-advance={fields.projectType}
                className="border border-skyBlue/35 bg-skyBlue/10 px-4 py-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                    <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Minimal Kickoff Advance · Required Before Work Starts
                  </p>
                  <p className="font-display text-lg font-semibold tracking-tight tabular-nums text-snow">
                    {isCustomAdvance ? `From ${activeAdvanceDisplay}` : activeAdvanceDisplay}
                  </p>
                </div>
                <p className="mt-1 font-mono text-[10px] leading-relaxed tabular-nums text-snow/65">
                  {currency === 'INR' ? '≈ ' : ''}
                  {activeAdvanceSecondary.map((item) => item.formatted).join(' · ')}
                  {isCustomAdvance ? ' · Starting minimum for custom scope' : ''}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-snow/80">
                  100% adjusted into your final invoice. Submit your brief below and we will send your private payment link immediately to lock your slot and start production.
                </p>
              </div>

              <div>
                <label
                  htmlFor="enq-description"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-wideish text-snow/80"
                >
                  Project Description *
                </label>
                <textarea
                  id="enq-description"
                  rows={4}
                  required
                  value={fields.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Tell us about your product, target platform (e-commerce, Meta/Instagram ads, launch film), deliverable count and timeline."
                  className="w-full resize-y border border-snow/20 bg-charcoal px-4 py-3 text-sm text-snow placeholder:text-snow/40 focus:border-skyBlue focus:outline-none"
                />
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-red-400/50 bg-red-950/30 p-3.5 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="border border-snow/15 border-l-2 border-l-skyBlue bg-charcoal/80 px-4 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wideish text-skyBlue">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {PAYMENT_DELIVERY_POLICY.title}
                  </p>
                  <a
                    href="#payment-policy"
                    className="font-mono text-[10px] uppercase tracking-wideish text-snow/65 underline-offset-4 transition-colors hover:text-skyBlue hover:underline"
                  >
                    View Full Policy
                  </a>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-snow/80">
                  {PAYMENT_DELIVERY_POLICY.shortNotice}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="btn-green-dark disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitState === 'submitting' ? 'Sending Enquiry...' : submitButtonLabel}
                </button>

                {whatsappDigits && (
                  <a
                    href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(briefText)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost-dark"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Brief
                  </a>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-4 border p-4 text-sm leading-relaxed ${
                    submitState === 'sent'
                      ? 'border-emerald-400/50 bg-emerald-950/30 text-emerald-100'
                      : submitState === 'error'
                        ? 'border-amber-400/50 bg-amber-950/30 text-amber-100'
                        : 'border-skyBlue/45 bg-skyBlue/10 text-snow/90'
                  }`}
                >
                  <p>{statusMessage}</p>

                  {submitState !== 'sent' && (
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 border border-snow/25 bg-charcoal px-3 py-2 font-mono text-[11px] uppercase tracking-wideish text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-skyBlue" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Brief Copied' : 'Copy Formatted Brief'}
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadBrief}
                        className="inline-flex items-center gap-1.5 border border-snow/25 bg-charcoal px-3 py-2 font-mono text-[11px] uppercase tracking-wideish text-snow transition-colors hover:border-skyBlue hover:text-skyBlue"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download Brief (.txt)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
