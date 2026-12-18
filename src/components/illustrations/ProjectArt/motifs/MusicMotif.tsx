/**
 * "music" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/MusicMotif
 */

const LEVELS = [30, 60, 44, 80, 52, 70, 36];

/**
 * A vinyl record beside an audio level meter.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function MusicMotif() {
  return (
    <>
      <circle cx={110} cy={100} r={66} fill="var(--ink)" />
      <circle cx={110} cy={100} r={44} fill="none" stroke="var(--art-4)" strokeWidth={2} />
      <circle cx={110} cy={100} r={16} fill="var(--brand)" />
      {LEVELS.map((height, index) => (
        <rect
          key={index}
          x={200 + index * 15}
          y={100 - height / 2}
          width={9}
          height={height}
          rx={4}
          fill={index === 3 ? 'var(--brand)' : 'var(--art-4)'}
        />
      ))}
    </>
  );
}
