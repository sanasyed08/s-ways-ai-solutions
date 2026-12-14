// ---------------------------------------------------------------------------
// S-WAYS AI SOLUTIONS — Studio positioning, services, process, pricing and
// verified production capabilities.
// ---------------------------------------------------------------------------

export interface ServiceItem {
  id: string
  num: string
  title: string
  description: string
  deliverables: string[]
  projectType: string
  suggestedBudget: string
}

export interface ProcessStep {
  num: string
  title: string
  description: string
}

export interface PricingAddon {
  label: string
  priceLabel: string
  totalPrice: string
  description: string
  budgetValue: string
}

export interface PricingTier {
  id: string
  name: string
  price: string
  eyebrow?: string
  badge?: string
  summary: string
  highlights?: string[]
  features: string[]
  addon?: PricingAddon
  projectType: string
  budgetValue: string
  featured?: boolean
}

export const VIDEO_EDITING_ADDON_INFO = {
  eyebrow: 'Optional Post-Production Add-On',
  title: 'Full Video Editing',
  priceLabel: '+₹5,000',
  unitLabel: 'Extra per video package',
  summary:
    'Add full post-production editing (cut, pacing, transitions, sound design, SFX and colour polish) to any video offer. Toggle it on any card above to update your package quote.',
} as const

export interface ShowreelChapter {
  time: number
  label: string
  title: string
  range: string
}

export const HERO_SERVICES = [
  'AI Product Photography',
  'AI Commercial Films',
  'AI Micro Dramas',
  'Brand Campaigns',
  'E-commerce Visuals',
] as const

export const SHOWREEL_MEDIA = {
  src: 'media/reel/studio-showreel.mp4',
  poster: 'media/reel/studio-showreel-poster.jpg',
  duration: '00:28',
  resolution: '1280×720 HD',
}

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  { time: 0, range: '00:00-00:04', label: '01', title: 'Product Photography' },
  { time: 4.1, range: '00:04-00:09', label: '02', title: 'Skincare & Luxury' },
  { time: 9.0, range: '00:09-00:14', label: '03', title: 'Sleep Brand Campaign' },
  { time: 14.0, range: '00:14-00:20', label: '04', title: '7UP Ad Concept' },
  { time: 19.9, range: '00:20-00:25', label: '05', title: 'Happydent Concept' },
  { time: 24.8, range: '00:25-00:28', label: '06', title: 'S-WAYS AI Solutions' },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-product-photography',
    num: '01',
    title: 'AI Product Photography',
    description:
      'Premium product imagery, lifestyle compositions and photorealistic environments designed for e-commerce, advertising and brand campaigns.',
    deliverables: [
      'Product lifestyle photography',
      'Studio product visuals',
      'Campaign image collections',
      'Product image variations',
    ],
    projectType: 'AI Product Photography',
    suggestedBudget: 'Starting around ₹2,500',
  },
  {
    id: 'ai-video-advertisements',
    num: '02',
    title: 'AI Video Ads & Micro Dramas',
    description:
      'Short-form 15s and 30s promotional commercials, cinematic product films and 2-minute AI micro dramas built with consistent characters and pacing.',
    deliverables: [
      '15s & 30s AI commercial ads',
      '2-minute AI micro dramas',
      'Product reveal & social films',
      'AI-generated narrative scenes',
    ],
    projectType: 'AI Video Advertisement (15s)',
    suggestedBudget: 'Starting around ₹5,000',
  },
  {
    id: 'brand-campaign-creatives',
    num: '03',
    title: 'Brand Campaign Creatives',
    description:
      'Cohesive visual campaigns built around consistent creative direction, product identity and brand storytelling.',
    deliverables: [
      'Campaign key visuals',
      'Social media creatives',
      'Advertising concepts',
      'Multi-format campaign assets',
    ],
    projectType: 'Brand Campaign Creatives',
    suggestedBudget: 'Starting around ₹12,000',
  },
  {
    id: 'ecommerce-visual-systems',
    num: '04',
    title: 'E-commerce Visual Systems',
    description:
      'Product listing images, lifestyle photography, banners and consistent visual assets that make online products more appealing.',
    deliverables: [
      'E-commerce product imagery',
      'Marketplace creatives',
      'Lifestyle scenes',
      'Product catalogue visuals',
    ],
    projectType: 'E-commerce Visual System',
    suggestedBudget: 'Starting around ₹5,000',
  },
]

export const PRODUCTION_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Creative Direction',
    description: 'Understanding the brand, campaign objective and visual language.',
  },
  {
    num: '02',
    title: 'Concept Development',
    description: 'Creating moodboards, storyboards and visual directions.',
  },
  {
    num: '03',
    title: 'AI Production',
    description: 'Generating images, scenes and videos using controlled generative AI workflows.',
  },
  {
    num: '04',
    title: 'Refinement',
    description: 'Maintaining product identity, correcting inconsistencies and refining visual details.',
  },
  {
    num: '05',
    title: 'Final Delivery',
    description: 'Preparing polished assets in the required advertising and social media formats.',
  },
]

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'product-photography',
    name: 'AI Product Photography',
    price: '₹2,500',
    eyebrow: 'Introductory Offer',
    badge: '5 Stills',
    summary: 'Ideal for D2C launches, product listings and refresh shoots.',
    features: [
      '5 AI product images',
      'Lifestyle or studio compositions',
      'High-resolution delivery',
      '1 revision round',
    ],
    projectType: 'AI Product Photography',
    budgetValue: 'Starting around ₹2,500',
  },
  {
    id: 'video-advertisement',
    name: 'AI Video Ad (15s)',
    price: '₹5,000',
    eyebrow: 'Introductory Offer',
    badge: '15s Video',
    summary: 'Built for paid social campaigns, reels and fast product reveals.',
    features: [
      '15-second AI promotional video',
      'AI-generated commercial scenes',
      'HD social-ready delivery',
      '1 revision round',
    ],
    addon: {
      label: 'Video Editing',
      priceLabel: '+₹5,000 extra',
      totalPrice: '₹10,000',
      description: 'Cut, pacing, sound design & colour polish',
      budgetValue: 'Starting around ₹10,000',
    },
    projectType: 'AI Video Advertisement (15s)',
    budgetValue: 'Starting around ₹5,000',
  },
  {
    id: 'video-advertisement-30s',
    name: 'AI Video Ad (30s)',
    price: '₹10,000',
    eyebrow: 'Commercial Offer',
    badge: '30s Video',
    summary: 'Full 30-second commercial film for hero ads, launches and brand storytelling.',
    features: [
      '30-second AI commercial video',
      'Multi-scene story and visual continuity',
      'AI-generated commercial shots',
      '1 revision round',
    ],
    addon: {
      label: 'Video Editing',
      priceLabel: '+₹5,000 extra',
      totalPrice: '₹15,000',
      description: 'Cut, pacing, sound design & colour polish',
      budgetValue: 'Starting around ₹15,000',
    },
    projectType: 'AI Video Advertisement (30s)',
    budgetValue: 'Starting around ₹10,000',
  },
  {
    id: 'brand-creative-bundle',
    name: 'Brand Creative Bundle',
    price: '₹12,000',
    eyebrow: 'Campaign Offer',
    badge: 'Complete Launch Pack',
    summary: 'A unified film and still asset suite built for multi-channel brand launches.',
    highlights: ['15-20s Film', '4 Product Stills', '3 Social Creatives'],
    features: [
      'One 15-20 second AI promotional video',
      'Four product images',
      'Three social media creatives',
      '1 revision round',
    ],
    addon: {
      label: 'Video Editing',
      priceLabel: '+₹5,000 extra',
      totalPrice: '₹17,000',
      description: 'Cut, pacing, sound design & colour polish for the promo film',
      budgetValue: 'Starting around ₹17,000',
    },
    projectType: 'Brand Creative Bundle',
    budgetValue: 'Starting around ₹12,000',
    featured: true,
  },
  {
    id: 'ai-micro-drama',
    name: 'AI Micro Drama (2 Mins)',
    price: '₹15,000',
    eyebrow: 'Narrative Production',
    badge: '2 Mins · Micro Drama',
    summary:
      'Complete 2-minute AI drama film with character continuity and structured review rounds.',
    highlights: ['2-Min Video', '2 Revisions', '5 Feedback Rounds'],
    features: [
      '2-minute AI micro drama video',
      'Consistent character and scene direction',
      'Multi-scene AI narrative shots',
      'Vertical (9:16) or widescreen delivery',
      '2 revision rounds included',
      '5 structured feedback rounds',
    ],
    addon: {
      label: 'Video Editing',
      priceLabel: '+₹5,000 extra',
      totalPrice: '₹20,000',
      description: 'Full narrative cut, pacing, sound design & colour polish',
      budgetValue: 'Starting around ₹20,000',
    },
    projectType: 'AI Micro Drama (2 Mins)',
    budgetValue: 'Starting around ₹15,000',
    featured: true,
  },
]

export const TECH_GROUPS = [
  {
    heading: 'Generative Image & Reference Systems',
    items: [
      'ComfyUI',
      'Stable Diffusion',
      'Flux',
      'Midjourney',
      'Krea 2',
      'Qwen Image Edit',
      'ControlNet',
      'LoRA workflows',
    ],
  },
  {
    heading: 'Motion, Compositing & Consistency',
    items: [
      'Seedance',
      'MiniMax',
      'Image-to-video generation',
      'Reference-based character consistency',
      'Blender 3D camera blocking',
      'AI compositing and visual refinement',
    ],
  },
] as const

export const PROJECT_TYPES = [
  'AI Product Photography',
  'AI Video Advertisement (15s)',
  'AI Video Advertisement (30s)',
  'Brand Creative Bundle',
  'AI Micro Drama (2 Mins)',
  'Brand Campaign Creatives',
  'E-commerce Visual System',
  'Custom Commercial Production',
] as const

export const BUDGET_OPTIONS = [
  'Starting around ₹2,500',
  'Starting around ₹5,000',
  'Starting around ₹10,000',
  'Starting around ₹12,000',
  'Starting around ₹15,000',
  'Starting around ₹17,000',
  'Starting around ₹20,000',
  '₹25,000 - ₹50,000',
  '₹50,000+ / Agency Retainer',
  'To be discussed',
] as const
