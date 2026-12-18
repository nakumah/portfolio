/**
 * "graph" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/GraphMotif
 */

const NODES: Array<[number, number]> = [
  [60, 60],
  [150, 40],
  [250, 70],
  [100, 140],
  [200, 130],
  [280, 160],
  [40, 170],
];
const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [2, 5],
  [3, 4],
  [4, 5],
  [3, 6],
];
const START_NODE = 1;

/**
 * Linked pages as nodes and edges, the start page highlighted.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function GraphMotif() {
  return (
    <>
      {EDGES.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={NODES[a][0]}
          y1={NODES[a][1]}
          x2={NODES[b][0]}
          y2={NODES[b][1]}
          stroke="var(--art-4)"
          strokeWidth={3}
        />
      ))}
      {NODES.map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={index === START_NODE ? 14 : 10}
          fill={index === START_NODE ? 'var(--brand)' : 'var(--bg)'}
          stroke="var(--art-4)"
          strokeWidth={3}
        />
      ))}
    </>
  );
}
