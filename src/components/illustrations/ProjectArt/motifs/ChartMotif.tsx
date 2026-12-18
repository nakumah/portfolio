/**
 * "chart" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/ChartMotif
 */

const POINTS: Array<[number, number]> = [
  [90, 120],
  [150, 135],
  [210, 70],
  [290, 90],
];

/**
 * A rating line chart with a chip shape.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function ChartMotif() {
  return (
    <>
      <path
        d="M30 160 L90 120 L150 135 L210 70 L290 90"
        stroke="var(--brand)"
        strokeWidth={6}
        fill="none"
        strokeLinejoin="round"
      />
      {POINTS.map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={7}
          fill="var(--bg)"
          stroke="var(--brand)"
          strokeWidth={4}
        />
      ))}
      <ellipse cx={60} cy={60} rx={30} ry={20} fill="var(--art-3)" transform="rotate(-20 60 60)" />
    </>
  );
}
