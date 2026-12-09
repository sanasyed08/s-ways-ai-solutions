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

export interface PricingTier {
  id: string
  name: string
  price: string
  badge?: string
  summary: string
  features: string[]
  projectType: string
  budgetValue: string
  featured?: boolean
}

export interface ShowreelChapter {
  time: number
  label: string
  title: string
  range: string
}

export const HERO_SERVICES = [
  'AI Product Photography',
  'AI Commercial Films',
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
    title: 'AI Video Advertisements',
    description:
      'Short-form promotional films, cinematic product videos and AI-powered advertising concepts designed for digital platforms.',
    deliverables: [
      '15-30 second advertisements',
      'Product reveal videos',
      'Social media promotional films',
      'AI-generated commercial scenes',
    ],
    projectType: 'AI Video Advertisement',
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
    badge: 'Introductory',
    summary: 'Ideal for D2C launches, product listings and refresh shoots.',
    features: [
      '5 AI product images',
      'Lifestyle or studio compositions',
      'High-resolution delivery',
      'One revision round',
    ],
    projectType: 'AI Product Photography',
    budgetValue: 'Starting around ₹2,500',
  },
  {
    id: 'video-advertisement',
    name: 'AI Video Advertisement',
    price: '₹5,000',
    badge: 'Introductory',
    summary: 'Built for paid social campaigns, reels and product reveals.',
    features: [
      '15-second AI promotional video',
      'AI-generated scenes',
      'Basic editing and sound',
      'One revision round',
    ],
    projectType: 'AI Video Advertisement',
    budgetValue: 'Starting around ₹5,000',
  },
  {
    id: 'brand-creative-bundle',
    name: 'Brand Creative Bundle',
    price: '₹12,000',
    badge: 'Complete Launch Pack',
    summary: 'A unified film and still asset suite for brand campaigns.',
    features: [
      'One 15-20 second promotional video',
      'Four product images',
      'Three social media creatives',
      'One revision round',
    ],
    projectType: 'Brand Creative Bundle',
    budgetValue: 'Starting around ₹12,000',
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
  'AI Video Advertisement',
  'Brand Creative Bundle',
  'Brand Campaign Creatives',
  'E-commerce Visual System',
  'Custom Commercial Production',
] as const

export const BUDGET_OPTIONS = [
  'Starting around ₹2,500',
  'Starting around ₹5,000',
  'Starting around ₹12,000',
  '₹25,000 - ₹50,000',
  '₹50,000+ / Agency Retainer',
  'To be discussed',
] as const
