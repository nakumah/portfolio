/**
 * "bars" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/BarsMotif
 */

const BAR_HEIGHTS = [60, 120, 40, 150, 90, 30, 130, 75, 110, 55];
const HIGHLIGHTED = [3, 6];

/**
 * Bar heights mid-sort, two highlighted as if being compared.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function BarsMotif() {
  return (
    <>
      {BAR_HEIGHTS.map((height, index) => (
        <rect
          key={index}
          x={22 + index * 29}
          y={180 - height}
          width={20}
          height={height}
          rx={4}
          fill={HIGHLIGHTED.includes(index) ? 'var(--brand)' : 'var(--art-3)'}
        />
      ))}
    </>
  );
}
