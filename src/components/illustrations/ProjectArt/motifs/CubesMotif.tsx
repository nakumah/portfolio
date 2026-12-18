/**
 * "cubes" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/CubesMotif
 */

/** One isometric cube. `front` colours the left face. */
function Cube({ x, y, size, front }: { x: number; y: number; size: number; front: string }) {
  const half = size / 2;
  return (
    <g>
      <path
        d={`M${x} ${y} l${size} ${-half} l${size} ${half} l${-size} ${half}Z`}
        fill="var(--art-2)"
      />
      <path d={`M${x} ${y} l${size} ${half} v${size} l${-size} ${-half}Z`} fill={front} />
      <path
        d={`M${x + size} ${y + half} l${size} ${-half} v${size} l${-size} ${half}Z`}
        fill="var(--art-4)"
      />
    </g>
  );
}

/**
 * Three isometric cubes of different sizes, like folders in 3D.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function CubesMotif() {
  return (
    <>
      <Cube x={40} y={110} size={40} front="var(--art-3)" />
      <Cube x={130} y={80} size={55} front="var(--brand)" />
      <Cube x={240} y={120} size={30} front="var(--art-3)" />
    </>
  );
}
