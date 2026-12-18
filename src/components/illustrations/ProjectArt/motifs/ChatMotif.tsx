/**
 * "chat" project illustration.
 *
 * @module components/illustrations/ProjectArt/motifs/ChatMotif
 */

/**
 * Two chat bubbles: one typing, one smiling.
 *
 * @remarks
 * Drawn on a 320 × 200 canvas. Returns SVG shapes only; {@link components/illustrations/ProjectArt!ProjectArt | ProjectArt}
 * supplies the `<svg>` element and background.
 *
 * @category Illustrations
 */
export function ChatMotif() {
  return (
    <>
      <rect x={40} y={40} width={170} height={50} rx={20} fill="var(--bg)" />
      <rect x={110} y={110} width={170} height={50} rx={20} fill="var(--brand)" />
      {[85, 125, 165].map((cx) => (
        <circle key={cx} cx={cx} cy={65} r={6} fill="var(--art-4)" />
      ))}
      <path
        d="M170 132 q25 22 50 0"
        stroke="var(--on-brand)"
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}
