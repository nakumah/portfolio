/**
 * "mesh" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/MeshMotif
 */

const POINTS: Array<[number, number]> = [
  [60, 150],
  [120, 60],
  [180, 140],
  [240, 50],
  [280, 150],
  [150, 180],
  [210, 185],
  [100, 110],
  [230, 105],
];
const TRIANGLES: Array<[number, number, number]> = [
  [0, 1, 7],
  [1, 7, 2],
  [1, 2, 3],
  [2, 3, 8],
  [3, 8, 4],
  [2, 8, 4],
  [0, 7, 5],
  [7, 2, 5],
  [5, 2, 6],
  [2, 4, 6],
];

/**
 * A triangle mesh with one selected vertex.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function MeshMotif() {
  return (
    <>
      {TRIANGLES.map(([a, b, c], index) => (
        <path
          key={index}
          d={`M${POINTS[a]} L${POINTS[b]} L${POINTS[c]}Z`}
          fill={`var(--art-${(index % 3) + 2})`}
          stroke="var(--bg)"
          strokeWidth={2}
        />
      ))}
      <circle cx={180} cy={140} r={7} fill="var(--brand)" />
    </>
  );
}
