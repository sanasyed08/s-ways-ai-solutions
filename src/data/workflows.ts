// ---------------------------------------------------------------------------
// ComfyUI workflows, dedicated home section ("04 / workflows").
// Screen recordings of the pipelines I build and run locally, plus outputs.
//
// HOW TO ADD MEDIA:
//   1. Drop files into  public/media/workflows/  (see README.md):
//        *.mp4|webm                  , workflow screen recordings
//        *.jpg|png                   , outputs / stills
//   2. Fill `src` below. Empty src renders an intentional placeholder.
//
// OUTPUTS ARE ATTACHED, NEVER SEPARATE: a run's result image lives in the
// `output` field of its video item, small thumbnail on the tile, shown next
// to the video in the lightbox. Do NOT add output images as their own tiles
// (user requirement 2026-09-15).
// ---------------------------------------------------------------------------

import type { MediaItem } from './projects'

export interface WorkflowOutput {
  src: string
  label?: string
}

export interface WorkflowItem extends MediaItem {
  id: string // wfN, wf1, wf2, … (video or image)
  title: string
  note?: string
  /** Image produced by this run, attached to the video tile + lightbox. */
  output?: WorkflowOutput
}

export const WORKFLOWS: WorkflowItem[] = [
  {
    id: 'wf3',
    title: 'Relight & Composite · FLUX.2 Klein',
    kind: 'video',
    poster: 'media/workflows/flux2-klein-relight-poster.jpg',
    label: 'ComfyUI Relight Workflow · Screen Recording + Final Output',
    note: 'Production ComfyUI relighting workflow running FLUX.2 Klein: places a locked product onto any environment while generating matching shadows, reflections and light direction (perfume bottle relit onto driftwood). Final still attached.',
    src: 'media/workflows/flux2-klein-relight.mp4',
    output: {
      src: 'media/workflows/flux2-klein-relight-output.jpg',
      label: 'Final still · produced by this workflow',
    },
  },
  {
    id: 'wf2',
    title: 'Multi-Reference Product Edits · Qwen-Image-Edit 2511',
    kind: 'video',
    poster: 'media/workflows/qwen-image-edit-2511-poster.jpg',
    label: 'ComfyUI Instruction-Edit Workflow · Screen Recording',
    note: 'Production ComfyUI multi-reference edit workflow using Qwen-Image-Edit 2511 for targeted colourway and material changes at 2048x1536 resolution before upscaling.',
    src: 'media/workflows/qwen-image-edit-2511.mp4',
  },
  {
    id: 'wf1',
    title: 'Apparel & Lookbook Swap · Qwen Edit',
    kind: 'video',
    poster: 'media/workflows/comfyui-clothes-swap-poster.jpg',
    label: 'ComfyUI Lookbook Workflow · Screen Recording + Output',
    note: 'Reference-conditioned ComfyUI lookbook workflow built on Qwen-Image-Edit for consistent apparel and model styling, with the final lookbook frame attached.',
    src: 'media/workflows/comfyui-clothes-swap.mp4',
    output: {
      src: 'media/workflows/comfyui-clothes-swap-output.jpg',
      label: 'Lookbook output · produced by this workflow',
    },
  },
]

// Newest first, prepend new entries at the top.
