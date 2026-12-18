/**
 * "waves" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/WavesMotif
 */

const WAVE_ROWS = [0, 1, 2, 3, 4, 5];

/**
 * Flowing bands like an animated wallpaper, with a sun.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function WavesMotif() {
  return (
    <>
      {WAVE_ROWS.map((row) => (
        <path
          key={row}
          d={`M0 ${60 + row * 22} C80 ${30 + row * 22} 160 ${100 + row * 22} 320 ${50 + row * 22}`}
          stroke={`var(--art-${(row % 4) + 1})`}
          strokeWidth={12}
          fill="none"
        />
      ))}
      <circle cx={250} cy={50} r={22} fill="var(--brand)" />
    </>
  );
}
