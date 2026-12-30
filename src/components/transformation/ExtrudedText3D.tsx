import type { CSSProperties } from 'react';

export type ExtrudedTextTone = 'red' | 'green' | 'gold';

interface ExtrudedText3DProps {
  text: string;
  tone: ExtrudedTextTone;
  isRevealed?: boolean;
  className?: string;
}

/** Interpolates smoothly between two hex colors (#rrggbb) */
function lerpColor(hexA: string, hexB: string, t: number): string {
  const a = Number.parseInt(hexA.slice(1), 16);
  const b = Number.parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * t);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

/** Samples a smooth multi-stop metallic gradient across 0..1 */
function sampleStops(stops: string[], t: number): string {
  const clamped = Math.min(Math.max(t, 0), 1);
  const scaled = clamped * (stops.length - 1);
  const index = Math.min(Math.floor(scaled), stops.length - 2);
  return lerpColor(stops[index], stops[index + 1], scaled - index);
}

/**
 * Rich glossy chrome stops mirroring the reference gold-band extrusion:
 * deep dark shadow -> bright specular metallic ridge -> dark fold -> vibrant sheen -> dark back edge
 */
const METALLIC_STOPS: Record<ExtrudedTextTone, string[]> = {
  red: [
    '#4A070D',
    '#B91C1C',
    '#FF5A5F',
    '#FFD1D1',
    '#E11D48',
    '#7F1D1D',
    '#2E0408',
    '#991B1B',
    '#EF4444',
    '#FF7A7A',
    '#9B111E',
    '#320508',
  ],
  green: [
    '#052915',
    '#047857',
    '#2ECC70',
    '#BBF7D0',
    '#00A63E',
    '#064E23',
    '#021A0C',
    '#056A30',
    '#22C55E',
    '#86EFAC',
    '#007A2E',
    '#031D0E',
  ],
  gold: [
    '#3E1E04',
    '#9A4B06',
    '#F59E0B',
    '#FEF08A',
    '#D97706',
    '#78350F',
    '#271202',
    '#B45309',
    '#FBBF24',
    '#FDE68A',
    '#92400E',
    '#291303',
  ],
};

const SLICE_COUNT = 32;
const STEP_X = 0.34;
const STEP_Y = 0.44;

/**
 * Renders bold rounded script lettering matching the reference puffy 3D PSD effect:
 * luminous inflated porcelain-white front face, ultra-smooth liquid metallic 3D extrusion
 * (crimson red for Avant, emerald green for Après), and soft studio drop shadow.
 */
export function ExtrudedText3D({
  text,
  tone,
  isRevealed = true,
  className = '',
}: ExtrudedText3DProps) {
  const faceFilterId = `porcelain-3d-${tone}`;
  const shadowFilterId = `drop-shadow-3d-${tone}`;
  const faceGradId = `porcelain-grad-${tone}`;
  const stops = METALLIC_STOPS[tone];

  const shadowColor =
    tone === 'red'
      ? 'rgba(62, 10, 14, 0.34)'
      : tone === 'gold'
        ? 'rgba(66, 36, 4, 0.34)'
        : 'rgba(3, 34, 16, 0.34)';

  // Draw deepest slice first -> closest glossy rim right beneath the white face
  const slices = Array.from({ length: SLICE_COUNT }, (_, idx) => {
    const depth = SLICE_COUNT - idx; // SLICE_COUNT (back) -> 1 (front)
    const t = (depth - 1) / (SLICE_COUNT - 1);
    return {
      depth,
      color: sampleStops(stops, t),
      dx: Number((depth * STEP_X).toFixed(2)),
      dy: Number((depth * STEP_Y).toFixed(2)),
    };
  });

  const maxDx = SLICE_COUNT * STEP_X;
  const maxDy = SLICE_COUNT * STEP_Y;

  return (
    <div
      data-revealed={isRevealed}
      style={{ '--reveal-delay': '160ms' } as CSSProperties}
      className={`motion-title-reveal pointer-events-none select-none flex justify-center ${className}`}
    >
      <svg
        viewBox="0 0 360 132"
        className={`h-auto w-[212px] overflow-visible sm:w-[248px] lg:w-[274px] ${
          tone === 'red' ? '-rotate-3' : '-rotate-2'
        }`}
        role="img"
        aria-label={text}
      >
        <defs>
          {/* Soft ambient cast shadow falling down-right onto the canvas */}
          <filter
            id={shadowFilterId}
            x="-22%"
            y="-25%"
            width="150%"
            height="170%"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
            <feOffset dx="4" dy="7" in="blur" result="offsetBlur" />
            <feFlood floodColor={shadowColor} result="flood" />
            <feComposite in="flood" in2="offsetBlur" operator="in" />
          </filter>

          {/* Clean luminous inflated porcelain-white bevel (bright top crest, soft cool pillow rim) */}
          <filter
            id={faceFilterId}
            x="-10%"
            y="-14%"
            width="124%"
            height="132%"
            colorInterpolationFilters="sRGB"
          >
            {/* Invert alpha to create a soft inner pillow shadow along lower-right edges */}
            <feComponentTransfer in="SourceAlpha" result="invAlpha">
              <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feGaussianBlur in="invAlpha" stdDeviation="3.2" result="pillowBlur" />
            <feOffset in="pillowBlur" dx="-2.4" dy="-3.2" result="pillowShifted" />
            <feFlood floodColor="#B5BEB8" floodOpacity="0.62" result="pillowColor" />
            <feComposite in="pillowColor" in2="pillowShifted" operator="in" result="innerShade" />
            <feComposite in="innerShade" in2="SourceAlpha" operator="in" result="innerShadeClip" />

            {/* Crisp glossy white top-left highlight ribbon */}
            <feGaussianBlur in="invAlpha" stdDeviation="1.6" result="glossBlur" />
            <feOffset in="glossBlur" dx="1.8" dy="2.2" result="glossShifted" />
            <feFlood floodColor="#FFFFFF" floodOpacity="0.95" result="glossColor" />
            <feComposite in="glossColor" in2="glossShifted" operator="in" result="innerGloss" />
            <feComposite in="innerGloss" in2="SourceAlpha" operator="in" result="innerGlossClip" />

            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="innerShadeClip" />
              <feMergeNode in="innerGlossClip" />
            </feMerge>
          </filter>

          <linearGradient id={faceGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="62%" stopColor="#FAFBFB" />
            <stop offset="100%" stopColor="#E4E9E6" />
          </linearGradient>
        </defs>

        {/* Grounded soft studio shadow */}
        <text
          x={172 + maxDx}
          y={94 + maxDy}
          textAnchor="middle"
          fontSize="84"
          fontFamily="'Pacifico', cursive"
          fontWeight="400"
          letterSpacing="0.5"
          filter={`url(#${shadowFilterId})`}
        >
          {text}
        </text>

        {/* Ultra-smooth 32-slice liquid metallic chrome extrusion */}
        <g aria-hidden="true">
          {slices.map((slice) => (
            <text
              key={slice.depth}
              x={172 + slice.dx}
              y={94 + slice.dy}
              textAnchor="middle"
              fontSize="84"
              fontFamily="'Pacifico', cursive"
              fontWeight="400"
              letterSpacing="0.5"
              fill={slice.color}
              stroke={slice.color}
              strokeWidth="2.4"
              strokeLinejoin="round"
            >
              {text}
            </text>
          ))}
        </g>

        {/* Bright metallic highlight collar directly under the white pillow face */}
        <text
          x="172.35"
          y="94.45"
          textAnchor="middle"
          fontSize="84"
          fontFamily="'Pacifico', cursive"
          fontWeight="400"
          letterSpacing="0.5"
          fill="#FFFFFF"
          stroke={
            tone === 'red'
              ? '#FFE4E4'
              : tone === 'gold'
                ? '#FEF3C7'
                : '#DCFCE7'
          }
          strokeWidth="2.2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {text}
        </text>

        {/* Luminous inflated porcelain-white rounded script front face */}
        <text
          x="172"
          y="94"
          textAnchor="middle"
          fontSize="84"
          fontFamily="'Pacifico', cursive"
          fontWeight="400"
          letterSpacing="0.5"
          fill={`url(#${faceGradId})`}
          filter={`url(#${faceFilterId})`}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}
