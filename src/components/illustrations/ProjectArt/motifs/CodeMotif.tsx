/**
 * "code" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/CodeMotif
 */

const CODE_LINES: Array<[number, number]> = [
  [50, 90],
  [50, 140],
  [70, 110],
  [70, 60],
  [50, 160],
  [70, 120],
];

/**
 * An editor window with lines of code and a translate badge.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function CodeMotif() {
  return (
    <>
      <rect x={30} y={26} width={260} height={150} rx={10} fill="var(--bg)" />
      {CODE_LINES.map(([x, width], index) => (
        <rect
          key={index}
          x={x}
          y={48 + index * 20}
          width={width}
          height={9}
          rx={4}
          fill={index === 3 ? 'var(--brand)' : 'var(--art-3)'}
        />
      ))}
      <rect x={190} y={70} width={84} height={40} rx={8} fill="var(--brand)" />
      <text
        x={232}
        y={96}
        textAnchor="middle"
        fontSize={15}
        fontWeight={700}
        fill="var(--on-brand)"
      >
        EN → FR
      </text>
    </>
  );
}
