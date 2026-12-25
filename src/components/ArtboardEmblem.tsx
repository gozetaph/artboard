import {
  BADGE_RADIUS,
  BLUEPRINT_GUIDES,
  LOGO_CENTER,
  LOGO_VIEWBOX,
  MONOGRAM_B_CENTERLINE,
  MONOGRAM_B_OUTLINE,
  RING_RADIUS,
  RING_STROKE_WIDTH,
} from '../assets/artboardLogo';

interface ArtboardEmblemProps {
  /** Compact static mode for navbar lockup vs full layered mode for splash animation. */
  variant?: 'splash' | 'compact';
  className?: string;
}

/**
 * Exact vector reconstruction of the @artboard_store emblem, structured with clipped
 * centerline laser strokes and blueprint construction guides for GSAP animation.
 */
export function ArtboardEmblem({
  variant = 'splash',
  className = '',
}: ArtboardEmblemProps) {
  if (variant === 'compact') {
    return (
      <svg
        className={className}
        viewBox={LOGO_VIEWBOX}
        fill="none"
        aria-label="Artboard Store emblem"
      >
        <circle cx={LOGO_CENTER} cy={LOGO_CENTER} r={BADGE_RADIUS} fill="#000000" />
        <circle
          cx={LOGO_CENTER}
          cy={LOGO_CENTER}
          r={RING_RADIUS}
          stroke="#FFFFFF"
          strokeWidth={RING_STROKE_WIDTH}
        />
        <g fill="#FFFFFF" fillRule="evenodd">
          <path d={MONOGRAM_B_OUTLINE} />
          <path
            d={MONOGRAM_B_OUTLINE}
            transform={`rotate(180 ${LOGO_CENTER} ${LOGO_CENTER})`}
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className={`emblem-svg ${className}`}
      viewBox={LOGO_VIEWBOX}
      fill="none"
      role="img"
      aria-label="Artboard Store animated logo"
    >
      <defs>
        <clipPath id="clip-monogram-b" clipPathUnits="userSpaceOnUse">
          <path d={MONOGRAM_B_OUTLINE} clipRule="evenodd" />
        </clipPath>
        <clipPath id="clip-monogram-a" clipPathUnits="userSpaceOnUse">
          <path
            d={MONOGRAM_B_OUTLINE}
            clipRule="evenodd"
            transform={`rotate(180 ${LOGO_CENTER} ${LOGO_CENTER})`}
          />
        </clipPath>
        <radialGradient id="emblem-core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#e11d2a" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <filter id="emblem-soft-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Center energy bloom during laser stroke drafting */}
      <circle
        className="splash-core-glow"
        cx={LOGO_CENTER}
        cy={LOGO_CENTER}
        r="210"
        fill="url(#emblem-core-glow)"
      />

      {/* Matte black medallion disc */}
      <circle
        className="splash-badge-disc"
        cx={LOGO_CENTER}
        cy={LOGO_CENTER}
        r={BADGE_RADIUS}
        fill="#000000"
      />

      {/* Expanding shockwave pulse when concentric ring closes */}
      <circle
        className="splash-shockwave"
        cx={LOGO_CENTER}
        cy={LOGO_CENTER}
        r={RING_RADIUS}
        stroke="#FFFFFF"
        strokeWidth="3"
      />

      {/* Precision blueprint construction guides (visible briefly before solid fill) */}
      <g className="splash-guides" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2">
        <circle
          cx={BLUEPRINT_GUIDES.bowlLeftCx}
          cy={BLUEPRINT_GUIDES.bowlCy}
          r={BLUEPRINT_GUIDES.bowlOuterRadius}
          strokeDasharray="4 6"
        />
        <circle
          cx={BLUEPRINT_GUIDES.bowlRightCx}
          cy={BLUEPRINT_GUIDES.bowlCy}
          r={BLUEPRINT_GUIDES.bowlOuterRadius}
          strokeDasharray="4 6"
        />
        <circle
          cx={LOGO_CENTER}
          cy={LOGO_CENTER}
          r={RING_RADIUS}
          stroke="rgba(225,29,42,0.36)"
          strokeDasharray="3 8"
        />
        <line
          x1={BLUEPRINT_GUIDES.stemAxisB.x1}
          y1={BLUEPRINT_GUIDES.stemAxisB.y1}
          x2={BLUEPRINT_GUIDES.stemAxisB.x2}
          y2={BLUEPRINT_GUIDES.stemAxisB.y2}
          strokeDasharray="4 5"
        />
        <line
          x1={BLUEPRINT_GUIDES.stemAxisA.x1}
          y1={BLUEPRINT_GUIDES.stemAxisA.y1}
          x2={BLUEPRINT_GUIDES.stemAxisA.x2}
          y2={BLUEPRINT_GUIDES.stemAxisA.y2}
          strokeDasharray="4 5"
        />
        <line x1="256" y1="138" x2="256" y2="164" />
        <line x1="256" y1="348" x2="256" y2="374" />
        <line x1="138" y1="256" x2="164" y2="256" />
        <line x1="348" y1="256" x2="374" y2="256" />
      </g>

      {/* Crimson chase glint along outer ring */}
      <circle
        className="splash-ring-crimson"
        cx={LOGO_CENTER}
        cy={LOGO_CENTER}
        r={RING_RADIUS}
        stroke="#E11D2A"
        strokeWidth={RING_STROKE_WIDTH}
        strokeLinecap="round"
        transform={`rotate(-90 ${LOGO_CENTER} ${LOGO_CENTER})`}
        filter="url(#emblem-soft-glow)"
      />

      {/* Crisp white concentric ring */}
      <circle
        className="splash-ring-white"
        cx={LOGO_CENTER}
        cy={LOGO_CENTER}
        r={RING_RADIUS}
        stroke="#FFFFFF"
        strokeWidth={RING_STROKE_WIDTH}
        strokeLinecap="butt"
        transform={`rotate(-90 ${LOGO_CENTER} ${LOGO_CENTER})`}
      />

      {/* Dual clipped centerline laser strokes for exact-silhouette stroke-draw animation */}
      <g clipPath="url(#clip-monogram-b)">
        <path
          className="splash-stroke-b"
          d={MONOGRAM_B_CENTERLINE}
          stroke="#FFFFFF"
          strokeWidth="26"
          strokeLinecap="round"
        />
      </g>
      <g clipPath="url(#clip-monogram-a)">
        <path
          className="splash-stroke-a"
          d={MONOGRAM_B_CENTERLINE}
          stroke="#FFFFFF"
          strokeWidth="26"
          strokeLinecap="round"
          transform={`rotate(180 ${LOGO_CENTER} ${LOGO_CENTER})`}
        />
      </g>

      {/* Crisp filled "ab" monogram that locks in seamlessly after stroke draw */}
      <g className="splash-monogram-solid" fill="#FFFFFF" fillRule="evenodd">
        <path d={MONOGRAM_B_OUTLINE} />
        <path
          d={MONOGRAM_B_OUTLINE}
          transform={`rotate(180 ${LOGO_CENTER} ${LOGO_CENTER})`}
        />
      </g>
    </svg>
  );
}
