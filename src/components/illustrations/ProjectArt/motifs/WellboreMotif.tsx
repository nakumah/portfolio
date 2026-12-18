/**
 * "wellbore" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/WellboreMotif
 */

/**
 * Rock layers with a deviated well curving through them.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function WellboreMotif() {
  return (
    <>
      <path d="M0 70 Q160 55 320 75 V200 H0Z" fill="var(--art-2)" />
      <path d="M0 120 Q160 105 320 128 V200 H0Z" fill="var(--art-3)" />
      <path d="M0 165 Q160 152 320 170 V200 H0Z" fill="var(--art-4)" />
      <path
        d="M110 20 C110 110 150 150 300 170"
        stroke="var(--brand)"
        strokeWidth={10}
        fill="none"
        strokeLinecap="round"
      />
      <path d="M98 20 L110 2 L122 20Z" fill="var(--ink)" />
    </>
  );
}
