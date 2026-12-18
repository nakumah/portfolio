/**
 * The large drawing beside the home page introduction.
 *
 * @module components/illustrations/HeroArt
 */

/** Rock layer outlines, top to bottom. Each fills down to the bottom edge. */
const STRATA = [
  { d: 'M0 120 C140 100 300 135 560 112 V480 H0Z', fill: 'var(--art-2)' },
  { d: 'M0 205 C160 185 330 225 560 198 V480 H0Z', fill: 'var(--art-3)' },
  { d: 'M0 300 C170 282 360 318 560 292 V480 H0Z', fill: 'var(--art-4)' },
  { d: 'M0 390 C180 372 380 402 560 380 V480 H0Z', fill: 'var(--brand)', opacity: 0.55 },
];

/** In-place labels for each rock layer. */
const LAYER_LABELS = [
  { text: 'Shale', y: 160 },
  { text: 'Sandstone', y: 255 },
  { text: 'Limestone', y: 350 },
];

/** Path of the deviated well, from the rig down and sideways. */
const WELL_PATH = 'M170 118 C170 250 220 330 470 400';

/**
 * A deviated wellbore passing through rock layers under a drilling rig, with
 * an inset showing the 3D mesh of the cement sheath. It refers to the
 * owner's main research project.
 *
 * @remarks
 * Uses theme tokens only, so it works in light and dark mode. Scales to fill
 * its container (560 × 480 canvas).
 *
 * @category Illustrations
 */
export function HeroArt() {
  return (
    <svg
      viewBox="0 0 560 480"
      role="img"
      aria-label="Illustration of a deviated wellbore passing through rock layers, with a 3D mesh of the cement sheath"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="hero-bore" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-light)" />
          <stop offset="1" stopColor="var(--brand-deep)" />
        </linearGradient>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--art-1)" />
          <stop offset="1" stopColor="var(--art-2)" />
        </linearGradient>
      </defs>

      {/* Sky and rock layers */}
      <rect width={560} height={480} fill="url(#hero-sky)" />
      {STRATA.map((layer) => (
        <path key={layer.d} d={layer.d} fill={layer.fill} opacity={layer.opacity} />
      ))}

      {/* Drilling rig */}
      <g fill="var(--ink)">
        <path d="M150 112 L170 30 L190 112Z" opacity={0.9} />
        <rect x={132} y={108} width={76} height={10} rx={3} />
      </g>
      <path d="M170 30 L170 112" stroke="var(--bg)" strokeWidth={2} />

      {/* Wellbore: pale halo, then the gradient pipe */}
      <path
        d={WELL_PATH}
        stroke="var(--bg)"
        strokeWidth={30}
        fill="none"
        strokeLinecap="round"
        opacity={0.7}
      />
      <path
        d={WELL_PATH}
        stroke="url(#hero-bore)"
        strokeWidth={16}
        fill="none"
        strokeLinecap="round"
      />

      {/* Inset: wireframe of the cement sheath */}
      <g transform="translate(360 70)">
        <rect width={170} height={150} rx={16} fill="var(--bg)" opacity={0.94} />
        <g stroke="var(--brand)" strokeWidth={1.4} fill="none">
          <ellipse cx={85} cy={48} rx={52} ry={16} />
          <ellipse cx={85} cy={76} rx={52} ry={16} />
          <ellipse cx={85} cy={104} rx={52} ry={16} />
          <ellipse cx={85} cy={48} rx={28} ry={8.5} />
          <ellipse cx={85} cy={104} rx={28} ry={8.5} />
          <path d="M33 48 V104 M137 48 V104 M57 48 V104 M113 48 V104 M50 36 V92 M120 36 V92 M70 33 V89 M100 33 V89 M50 60 V116 M120 60 V116" />
        </g>
        <text x={85} y={140} textAnchor="middle" fontSize={13} fill="var(--muted)">
          Cement sheath mesh
        </text>
      </g>
      <path
        d="M440 220 C430 260 330 270 260 300"
        stroke="var(--ink)"
        strokeWidth={1.5}
        fill="none"
        strokeDasharray="4 4"
        opacity={0.5}
      />

      {/* Labels */}
      <g fontSize={13} fill="var(--ink)">
        {LAYER_LABELS.map((label) => (
          <text key={label.text} x={28} y={label.y}>
            {label.text}
          </text>
        ))}
        <text x={300} y={384} fontWeight={600}>
          Deviated well
        </text>
      </g>
    </svg>
  );
}
