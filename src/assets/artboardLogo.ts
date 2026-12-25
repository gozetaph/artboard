/**
 * Verified geometric constants and parametric SVG path builders traced from @artboard_store.
 * Coordinate space for emblem badge: 512 x 512 centered at (256, 256).
 */
export const LOGO_VIEWBOX = '0 0 512 512';
export const LOGO_CENTER = 256;
export const BADGE_RADIUS = 256;
export const RING_RADIUS = 227.75;
export const RING_STROKE_WIDTH = 14.32;

export const LOGO_HALF_SEP = 47.84;
export const LOGO_BOWL_RADIUS = 58.36;
export const LOGO_STROKE_WIDTH = 17.46;
export const LOGO_STEM_ANGLE_DEG = 39.737;
export const LOGO_STEM_OFFSET = 21.46;
export const LOGO_STEM_EXT = 3.69;

/** Target regular geometric typography metrics for "artboard". */
export const TEXT_BOWL_RADIUS = 34.0;
export const TEXT_STROKE_WIDTH = 10.2;

/** Exact vector outline of the right-hand "b" half (compound outer + inner counter). */
export const MONOGRAM_B_OUTLINE =
  'M 213.00 193.95 L 235.71 193.95 L 257.64 220.34 A 58.36 58.36 0 1 1 312.55 313.71 Z ' +
  'M 269.21 234.25 A 40.89 40.89 0 1 1 318.90 294.02 Z';

/** Centerline stroke path of the "b" half, clipped to MONOGRAM_B_OUTLINE for laser-draw animation. */
export const MONOGRAM_B_CENTERLINE =
  'M 221.03 189.95 L 315.94 304.13 A 49.63 49.63 0 1 0 258.73 235.30';

/** Blueprint guide circles & axis matching the exact construction of the "ab" mark. */
export const BLUEPRINT_GUIDES = {
  bowlLeftCx: LOGO_CENTER - LOGO_HALF_SEP,
  bowlRightCx: LOGO_CENTER + LOGO_HALF_SEP,
  bowlCy: LOGO_CENTER,
  bowlMidRadius: 49.63,
  bowlOuterRadius: LOGO_BOWL_RADIUS,
  stemAxisA: { x1: 309, y1: 344, x2: 204, y2: 217 },
  stemAxisB: { x1: 203, y1: 168, x2: 308, y2: 295 },
} as const;

export interface HalfGlyphParams {
  radius: number;
  stroke: number;
  thetaDeg: number;
  dCenter: number;
  stemExt: number;
  mirrorX?: boolean;
}

/**
 * Generates an exact compound path (outer silhouette + inner counter) for one half of the
 * "ab" emblem centered at local (0, 0). Supports arbitrary stem extension (rubber-band mode)
 * and continuous geometric morphing from tilted logo mark (theta ~ 39.7deg) to upright text (theta = 0).
 */
export function buildHalfGlyphPath({
  radius,
  stroke,
  thetaDeg,
  dCenter,
  stemExt,
  mirrorX = false,
}: HalfGlyphParams): string {
  const rIn = radius - stroke;
  const th = (thetaDeg * Math.PI) / 180;
  const ux = Math.sin(th);
  const uy = Math.cos(th);
  const nx = Math.cos(th);
  const ny = -Math.sin(th);
  const hw = stroke / 2;

  // Keep stem inner edge strictly inside rIn so the inner SVG arc never collapses to zero.
  const dClamped = Math.min(dCenter, radius - hw - 0.15);
  const px = -dClamped * nx;
  const py = -dClamped * ny;

  const lineCircle = (ox: number, oy: number, r: number): [[number, number], [number, number]] => {
    const b = 2 * (ox * ux + oy * uy);
    const c = ox * ox + oy * oy - r * r;
    const disc = Math.max(1e-4, b * b - 4 * c);
    const s = Math.sqrt(disc);
    const t1 = (-b - s) / 2;
    const t2 = (-b + s) / 2;
    return [
      [ox + t1 * ux, oy + t1 * uy],
      [ox + t2 * ux, oy + t2 * uy],
    ];
  };

  const prx = px + hw * nx;
  const pry = py + hw * ny;
  const plx = px - hw * nx;
  const ply = py - hw * ny;

  const yTop = -radius - stemExt;
  const tlx = plx + ((yTop - ply) / uy) * ux;
  const trx = prx + ((yTop - pry) / uy) * ux;

  const [brTop] = lineCircle(prx, pry, radius);
  const [, blBot] = lineCircle(plx, ply, radius);
  const [inTop, inBot] = lineCircle(prx, pry, rIn);

  const sx = mirrorX ? -1 : 1;
  const sweep = mirrorX ? 0 : 1;

  return (
    `M ${(sx * tlx).toFixed(2)} ${yTop.toFixed(2)} ` +
    `L ${(sx * trx).toFixed(2)} ${yTop.toFixed(2)} ` +
    `L ${(sx * brTop[0]).toFixed(2)} ${brTop[1].toFixed(2)} ` +
    `A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 1 ${sweep} ${(sx * blBot[0]).toFixed(2)} ${blBot[1].toFixed(2)} Z ` +
    `M ${(sx * inTop[0]).toFixed(2)} ${inTop[1].toFixed(2)} ` +
    `A ${rIn.toFixed(2)} ${rIn.toFixed(2)} 0 1 ${sweep} ${(sx * inBot[0]).toFixed(2)} ${inBot[1].toFixed(2)} Z`
  );
}

/**
 * Computes interpolated SVG paths and x-positions for the "a" and "b" glyphs across:
 * - ext: diagonal stem rubber-band extension (0 at rest, ~1500 when pulled to screen edges)
 * - expand: 0 (centered emblem) -> 1 (positioned into "artboard" slots 0 and 3)
 * - morph: 0 (tilted logo forms) -> 1 (upright regular geometric typography)
 */
export function computeLogoMorphState(ext: number, expand: number, morph: number) {
  const radius = LOGO_BOWL_RADIUS + (TEXT_BOWL_RADIUS - LOGO_BOWL_RADIUS) * expand;
  const stroke = LOGO_STROKE_WIDTH + (TEXT_STROKE_WIDTH - LOGO_STROKE_WIDTH) * expand;
  const rMid = radius - stroke / 2;
  const scaleRatio = radius / LOGO_BOWL_RADIUS;

  const theta = LOGO_STEM_ANGLE_DEG * (1 - morph);
  const dStart = LOGO_STEM_OFFSET * scaleRatio;
  const dCenter = dStart + (rMid - 0.15 - dStart) * morph;

  const baseExt = LOGO_STEM_EXT * scaleRatio;
  const stemExtA = baseExt * (1 - morph) + ext;
  const stemExtB = baseExt + (0.82 * radius - baseExt) * morph + ext;

  const xA = -LOGO_HALF_SEP + (-226 + LOGO_HALF_SEP) * expand;
  const xB = LOGO_HALF_SEP + (-63 - LOGO_HALF_SEP) * expand;

  const pathA = buildHalfGlyphPath({
    radius,
    stroke,
    thetaDeg: theta,
    dCenter,
    stemExt: stemExtA,
  });

  const pathB = buildHalfGlyphPath({
    radius,
    stroke,
    thetaDeg: theta,
    dCenter,
    stemExt: stemExtB,
  });

  return { xA, xB, pathA, pathB };
}

/**
 * Static regular geometric SVG paths for the supporting letters "r", "t", "o", "a", "r", "d"
 * centered around (0, 0) to match TEXT_BOWL_RADIUS = 34 and TEXT_STROKE_WIDTH = 10.2.
 */
export function getSupportingLetterPaths() {
  const r = TEXT_BOWL_RADIUS;
  const sw = TEXT_STROKE_WIDTH;
  const rIn = r - sw;
  const rMid = r - sw / 2;

  const buildR = (xr: number) => {
    const xl = xr - 18;
    const ra = 26;
    const raIn = ra - sw;
    const cxA = xl + ra;
    const cyA = -r + ra;
    const ang = (-58 * Math.PI) / 180;
    const ox = cxA + ra * Math.cos(ang);
    const oy = cyA + ra * Math.sin(ang);
    const ix = cxA + raIn * Math.cos(ang);
    const iy = cyA + raIn * Math.sin(ang);
    return (
      `M ${xl.toFixed(2)} ${(-r).toFixed(2)} h ${sw.toFixed(2)} v ${(2 * r).toFixed(2)} h ${(-sw).toFixed(2)} Z ` +
      `M ${xl.toFixed(2)} ${cyA.toFixed(2)} ` +
      `A ${ra} ${ra} 0 0 1 ${ox.toFixed(2)} ${oy.toFixed(2)} ` +
      `L ${ix.toFixed(2)} ${iy.toFixed(2)} ` +
      `A ${raIn.toFixed(2)} ${raIn.toFixed(2)} 0 0 0 ${(xl + sw).toFixed(2)} ${cyA.toFixed(2)} Z`
    );
  };

  const buildT = (xt: number) => {
    const stemX = xt - sw / 2;
    const stemTop = -r - 20;
    const stemH = 2 * r + 20;
    const barW = 28;
    const barH = sw * 0.95;
    return (
      `M ${stemX.toFixed(2)} ${stemTop.toFixed(2)} h ${sw.toFixed(2)} v ${stemH.toFixed(2)} h ${(-sw).toFixed(2)} Z ` +
      `M ${(xt - barW / 2).toFixed(2)} ${(-r).toFixed(2)} h ${barW} v ${barH.toFixed(2)} h ${-barW} Z`
    );
  };

  const oPath =
    `M ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0 Z ` +
    `M ${-rIn} 0 A ${rIn} ${rIn} 0 1 0 ${rIn} 0 A ${rIn} ${rIn} 0 1 0 ${-rIn} 0 Z`;

  const aRegular = buildHalfGlyphPath({
    radius: r,
    stroke: sw,
    thetaDeg: 0,
    dCenter: rMid - 0.15,
    stemExt: 0,
  });

  const dRegular = buildHalfGlyphPath({
    radius: r,
    stroke: sw,
    thetaDeg: 0,
    dCenter: rMid - 0.15,
    stemExt: 0.82 * r,
    mirrorX: true,
  });

  return {
    r1: buildR(-166),
    t: buildT(-119),
    o: { d: oPath, x: 15 },
    a2: { d: aRegular, x: 93 },
    r2: buildR(154),
    d: { d: dRegular, x: 219 },
  };
}
