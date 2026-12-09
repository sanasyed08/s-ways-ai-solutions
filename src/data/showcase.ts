// ---------------------------------------------------------------------------
// Personal showcase, concept ads and personal images.
// (ComfyUI workflow demos live in their own section, see workflows.ts.)
//
// HOW TO ADD MEDIA:
//   1. Drop files into  public/media/showcase/  (see README.md):
//        ads/*.mp4|webm|jpg|png      , concept ad spots (video or still)
//        images/*.jpg|png            , personal / experiment images
//   2. Fill `src` below. Empty src renders an intentional placeholder.
// ---------------------------------------------------------------------------

import type { MediaItem } from './projects'

export type ShowcaseTag = 'concept-ad' | 'image'

export interface ShowcaseItem extends MediaItem {
  id: string
  title: string
  tag: ShowcaseTag
  note?: string
}

export const SHOWCASE: ShowcaseItem[] = [
  {
    id: 'sa8',
    title: '7UP Advertising Concept',
    tag: 'concept-ad',
    kind: 'video',
    poster: 'media/showcase/ads/7up-concept-poster.jpg',
    label: '7UP · Independent Concept Project · Seedance 2.5',
    note: 'Independent commercial concept for 7UP: a colour-drained wasteland snaps into a vibrant city after one sip. Generated with Seedance 2.5.',
    src: 'media/showcase/ads/7up-concept.mp4',
  },
  {
    id: 'sa7',
    title: 'Happydent White Advertising Concept',
    tag: 'concept-ad',
    kind: 'video',
    poster: 'media/showcase/ads/happydent-white-gum-concept-poster.jpg',
    label: 'Happydent White · Independent Concept Project · Seedance 2.5',
    note: 'Independent commercial film concept for Happydent White: when stage lights fail during a school show, a radiant smile lights the venue. Directed and edited with Seedance 2.5.',
    src: 'media/showcase/ads/happydent-white-gum-concept.mp4',
  },
  {
    id: 'sa6',
    title: '3D-to-AI Bedroom Commercial Scene',
    tag: 'concept-ad',
    kind: 'video',
    poster: 'media/showcase/ads/bedroom-mcp-astra-seedance25-poster.jpg',
    label: 'Bedroom Scene · Blender 3D Blocking vs Seedance 2.5 Render',
    note: 'Interior scene and camera blocked in Blender via MCP, then rendered into photorealistic commercial motion using Seedance 2.5. Top: 3D blocking pass. Bottom: final AI film.',
    src: 'media/showcase/ads/bedroom-mcp-astra-seedance25.mp4',
  },
  {
    id: 'sa5',
    title: 'Futuristic Neon Chase · 3D Clay vs AI Film',
    tag: 'concept-ad',
    kind: 'video',
    poster: 'media/futuristic-neon-chase/video/side-by-side-comparison-poster.jpg',
    label: 'Futuristic Neon Chase · Blender Clay Pass vs Seedance 2.5',
    note: 'Side-by-side breakdown showing the 3D Blender clay camera pass driving the final Seedance 2.5 neon night film.',
    src: 'media/futuristic-neon-chase/video/side-by-side-comparison.mp4',
  },
]

export const SHOWCASE_TAGS: { key: 'all' | ShowcaseTag; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'concept-ad', label: 'Concept ads' },
  { key: 'image', label: 'Images' },
]
