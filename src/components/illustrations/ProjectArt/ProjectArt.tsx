/**
 * Placeholder illustration for a project, used until real screenshots exist.
 *
 * @module components/illustrations/ProjectArt
 */
import type { ArtMotif } from '@/types';
import { MOTIFS } from './motifs';

/**
 * Props for {@link ProjectArt}.
 *
 * @category Illustrations
 */
export interface ProjectArtProps {
  /** Which drawing to show. */
  motif: ArtMotif;
  /** Extra classes for the `<svg>`. It fills its parent by default. */
  className?: string;
}

/**
 * Draws a project's motif on a cream background. The SVG scales to cover its
 * container, so give the parent an aspect ratio (e.g. `aspect-[16/10]`).
 *
 * @remarks
 * Colours come from the `--art-*` and `--brand` tokens, so the drawing
 * follows light and dark mode automatically.
 *
 * @category Illustrations
 */
export function ProjectArt({ motif, className = 'h-full w-full' }: ProjectArtProps) {
  const Motif = MOTIFS[motif];
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <rect width={320} height={200} fill="var(--art-1)" />
      <Motif />
    </svg>
  );
}
