import { useState, type ReactNode } from 'react'
import Hero from '../components/Hero'
import { ShowreelSection } from '../components/ShowreelSection'
import { ServicesSection } from '../components/ServicesSection'
import { SelectedWorkSection } from '../components/SelectedWorkSection'
import { CaseStudiesSection } from '../components/CaseStudiesSection'
import { ProductionApproachSection } from '../components/ProductionApproachSection'
import { PricingSection } from '../components/PricingSection'
import { TechnologySection } from '../components/TechnologySection'
import About from '../components/About'
import { EnquirySection } from '../components/EnquirySection'
import { useRuntime } from '../data/runtime'
import type { CurrencyCode } from '../data/studio'

export default function HomePage() {
  const { content } = useRuntime()
  const [currency, setCurrency] = useState<CurrencyCode>('INR')
  const [enquiryPreset, setEnquiryPreset] = useState<{
    projectType?: string
    budget?: string
    addonNote?: string
  }>({})

  const handleSelectService = (serviceTitle: string, suggestedBudget?: string) => {
    setEnquiryPreset((prev) => ({
      ...prev,
      projectType: serviceTitle,
      budget: suggestedBudget || prev.budget,
      addonNote: '',
    }))
  }

  const handleSelectPackage = (projectType: string, budget: string, addonNote?: string) => {
    setEnquiryPreset({ projectType, budget, addonNote: addonNote ?? '' })
  }

  const all: { k: string; node: ReactNode }[] = [
    { k: 'hero', node: <Hero key="hero" /> },
    { k: 'showreel', node: <ShowreelSection key="showreel" /> },
    {
      k: 'services',
      node: (
        <ServicesSection
          key="services"
          currency={currency}
          onCurrencyChange={setCurrency}
          onSelectService={handleSelectService}
        />
      ),
    },
    { k: 'selected-work', node: <SelectedWorkSection key="selected-work" /> },
    { k: 'case-studies', node: <CaseStudiesSection key="case-studies" /> },
    { k: 'approach', node: <ProductionApproachSection key="approach" /> },
    {
      k: 'pricing',
      node: (
        <PricingSection
          key="pricing"
          currency={currency}
          onCurrencyChange={setCurrency}
          onSelectPackage={handleSelectPackage}
        />
      ),
    },
    { k: 'technology', node: <TechnologySection key="technology" /> },
    { k: 'about', node: <About key="about" /> },
    {
      k: 'contact',
      node: (
        <EnquirySection
          key="contact"
          currency={currency}
          presetProjectType={enquiryPreset.projectType}
          presetBudget={enquiryPreset.budget}
          presetAddonNote={enquiryPreset.addonNote}
        />
      ),
    },
  ]

  // Only honor saved sectionOrder if it references the current 10-section schema
  const savedOrder = content?.sectionOrder?.home
  const validKeys = new Set(all.map((s) => s.k))
  const hasCurrentOrder =
    Array.isArray(savedOrder) && savedOrder.some((k) => validKeys.has(k))

  const visible = hasCurrentOrder
    ? (savedOrder!
        .map((k) => all.find((s) => s.k === k))
        .filter(Boolean) as { k: string; node: ReactNode }[])
    : all

  return <main>{visible.map((s) => s.node)}</main>
}
