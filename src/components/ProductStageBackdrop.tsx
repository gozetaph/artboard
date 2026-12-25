import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Multi-depth parallax backdrop modeled directly after @artboard_store's last 5 Instagram
 * posts (`Sony Pulse 3D`, `Akko TAC75`, `Artboard Pouch`, `Momentum 4`, `Kinera Idun Golden`):
 * matte black monochrome studio grain + volumetric mist, subtle topographic contour lines,
 * and sculpted 3D sinuous matte-charcoal wave dunes catching silver & crimson edge highlights.
 *
 * Drives 60fps desktop pointer parallax and mobile phone-tilt gyroscope parallax.
 */
export function ProductStageBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tiltEnabled, setTiltEnabled] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mistEl = el.querySelector<HTMLElement>('.backdrop-layer--mist');
    const topoEl = el.querySelector<HTMLElement>('.backdrop-layer--topo');
    const midEl = el.querySelector<HTMLElement>('.backdrop-layer--mid');
    const crimsonEl = el.querySelector<HTMLElement>('.backdrop-layer--crimson');
    const frontEl = el.querySelector<HTMLElement>('.backdrop-layer--front');
    if (!mistEl || !topoEl || !midEl || !crimsonEl || !frontEl) return;

    const moveMistX = gsap.quickTo(mistEl, 'x', { duration: 0.95, ease: 'power3.out' });
    const moveMistY = gsap.quickTo(mistEl, 'y', { duration: 0.95, ease: 'power3.out' });
    const moveTopoX = gsap.quickTo(topoEl, 'x', { duration: 0.85, ease: 'power3.out' });
    const moveTopoY = gsap.quickTo(topoEl, 'y', { duration: 0.85, ease: 'power3.out' });
    const moveMidX = gsap.quickTo(midEl, 'x', { duration: 0.72, ease: 'power3.out' });
    const moveMidY = gsap.quickTo(midEl, 'y', { duration: 0.72, ease: 'power3.out' });
    const moveCrimsonX = gsap.quickTo(crimsonEl, 'x', { duration: 0.62, ease: 'power3.out' });
    const moveCrimsonY = gsap.quickTo(crimsonEl, 'y', { duration: 0.62, ease: 'power3.out' });
    const moveFrontX = gsap.quickTo(frontEl, 'x', { duration: 0.52, ease: 'power3.out' });
    const moveFrontY = gsap.quickTo(frontEl, 'y', { duration: 0.52, ease: 'power3.out' });

    const applyParallax = (nx: number, ny: number) => {
      moveMistX(-nx * 16);
      moveMistY(-ny * 12);
      moveTopoX(-nx * 24);
      moveTopoY(-ny * 18);
      moveMidX(-nx * 36);
      moveMidY(-ny * 26);
      moveCrimsonX(-nx * 46);
      moveCrimsonY(-ny * 32);
      moveFrontX(-nx * 60);
      moveFrontY(-ny * 42);
    };

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      applyParallax(nx, ny);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let baseBeta: number | null = null;
    let baseGamma: number | null = null;
    let tiltBound = false;

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      if (baseBeta === null) baseBeta = event.beta;
      if (baseGamma === null) baseGamma = event.gamma;

      const nx = Math.max(-35, Math.min(35, event.gamma - baseGamma)) / 35;
      const ny = Math.max(-35, Math.min(35, event.beta - baseBeta)) / 35;
      applyParallax(nx, ny);
    };

    const bindTilt = () => {
      if (tiltBound) return;
      tiltBound = true;
      window.addEventListener('deviceorientation', onOrientation, { passive: true });
      setTiltEnabled(true);
    };

    type DeviceOrientationWithPerm = typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    const DevOrient = window.DeviceOrientationEvent as DeviceOrientationWithPerm | undefined;

    let unlockTiltOnTouch: (() => void) | null = null;

    if (DevOrient) {
      if (typeof DevOrient.requestPermission === 'function') {
        // Request gyroscope silently on first mobile touch gesture rather than showing a button
        unlockTiltOnTouch = () => {
          DevOrient.requestPermission?.()
            .then((res) => {
              if (res === 'granted') bindTilt();
            })
            .catch(() => {
              // Permission dismissed or unavailable
            });
        };
        window.addEventListener('touchstart', unlockTiltOnTouch, { passive: true, once: true });
      } else {
        bindTilt();
      }
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (unlockTiltOnTouch) {
        window.removeEventListener('touchstart', unlockTiltOnTouch);
      }
      if (tiltBound) {
        window.removeEventListener('deviceorientation', onOrientation);
      }
      gsap.killTweensOf([mistEl, topoEl, midEl, crimsonEl, frontEl]);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="stage-backdrop"
      data-tilt-active={tiltEnabled ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* Layer 1: Monochrome textured matte obsidian & smoky studio fog (from IG posts 1-5) */}
      <div className="backdrop-layer backdrop-layer--mist">
        <img src="/artboard-ig-mist.jpg" alt="" className="backdrop-mist-img" />
        <div className="studio-mist studio-mist--center" />
        <div className="studio-mist studio-mist--left" />
        <div className="studio-mist studio-mist--right" />
      </div>

      {/* Layer 2: Subtle matte-charcoal topographic elevation contours (from pouch IG post) */}
      <div className="backdrop-layer backdrop-layer--topo">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1.15">
            <path d="M 320 -40 C 370 110, 490 145, 560 270 C 620 375, 520 510, 620 640 C 710 755, 860 790, 940 940" />
            <path d="M 375 -40 C 425 98, 535 135, 598 252 C 655 360, 565 495, 660 618 C 745 730, 885 765, 965 940" />
            <path d="M 435 -40 C 482 88, 582 128, 638 238 C 690 342, 610 478, 700 598 C 780 705, 912 742, 995 940" />
            <path d="M 105 560 C 215 510, 290 545, 360 610 C 445 688, 415 795, 495 930" />
            <path d="M 135 615 C 232 572, 298 602, 355 660 C 422 728, 398 815, 465 930" />
            <path d="M 960 -35 C 915 95, 965 180, 1055 235 C 1150 292, 1185 375, 1130 490 C 1075 605, 1140 710, 1280 770" />
          </g>
        </svg>
      </div>

      {/* Layer 3: Sculpted 3D sinuous charcoal dune layers with directional bevel shadows */}
      <div className="backdrop-layer backdrop-layer--mid">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <filter id="dune-shadow-lg" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="14" dy="16" stdDeviation="22" floodColor="#000000" floodOpacity="0.92" />
            </filter>
            <linearGradient id="dune-grad-a" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#101216" />
              <stop offset="72%" stopColor="#181b21" />
              <stop offset="100%" stopColor="#232730" />
            </linearGradient>
            <linearGradient id="dune-grad-b" x1="1" y1="1" x2="0" y2="0.3">
              <stop offset="0%" stopColor="#0d0f13" />
              <stop offset="75%" stopColor="#16191f" />
              <stop offset="100%" stopColor="#21252e" />
            </linearGradient>
            <linearGradient id="rim-light-tl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
              <stop offset="60%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
            </linearGradient>
          </defs>

          {/* Left undulating stacked waves matching Sony Pulse 3D & Momentum 4 IG posts */}
          <path
            d="M -120 -100 L 430 -100 C 380 45, 290 120, 340 245 C 392 375, 240 430, 295 570 C 342 690, 215 785, 265 980 L -120 980 Z"
            fill="url(#dune-grad-a)"
            stroke="url(#rim-light-tl)"
            strokeWidth="1.4"
            filter="url(#dune-shadow-lg)"
          />
          <path
            d="M -120 -100 L 315 -100 C 265 30, 195 110, 242 230 C 290 352, 145 418, 200 555 C 245 670, 130 780, 175 980 L -120 980 Z"
            fill="#121419"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.25"
            filter="url(#dune-shadow-lg)"
          />

          {/* Bottom-right & right asymmetric organic stacked terraces matching Kinera & Akko posts */}
          <path
            d="M 1560 -100 L 1560 980 L 940 980 C 1020 835, 1140 785, 1180 650 C 1222 508, 1340 445, 1305 295 C 1272 155, 1365 65, 1435 -100 Z"
            fill="url(#dune-grad-b)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.35"
            filter="url(#dune-shadow-lg)"
          />
          <path
            d="M 1560 980 L 1085 980 C 1155 860, 1255 815, 1288 688 C 1322 558, 1425 495, 1395 360 C 1368 238, 1450 140, 1560 35 Z"
            fill="#111318"
            stroke="rgba(255,255,255,0.24)"
            strokeWidth="1.25"
            filter="url(#dune-shadow-lg)"
          />
        </svg>
      </div>

      {/* Layer 4: Thin crimson + bright silver ridge accent glints (Akko TAC75 & Pulse 3D style) */}
      <div className="backdrop-layer backdrop-layer--crimson">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <filter id="crimson-ridge-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#dc2626" floodOpacity="0.6" />
            </filter>
          </defs>
          <path
            d="M 422 -80 C 372 60, 286 130, 336 250 C 385 370, 244 432, 294 568"
            stroke="#dc2626"
            strokeOpacity="0.62"
            strokeWidth="1.5"
            filter="url(#crimson-ridge-glow)"
          />
          <path
            d="M 1085 960 C 1155 848, 1255 805, 1290 676 C 1325 548, 1418 492, 1398 358"
            stroke="#dc2626"
            strokeOpacity="0.58"
            strokeWidth="1.5"
            filter="url(#crimson-ridge-glow)"
          />
          <path
            d="M 1070 -40 C 1155 52, 1240 95, 1338 142 C 1410 176, 1465 210, 1525 255"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.15"
          />
        </svg>
      </div>

      {/* Layer 5: Foreground closest obsidian stepped lip */}
      <div className="backdrop-layer backdrop-layer--front">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <path
            d="M -100 -100 L 210 -100 C 165 25, 108 98, 148 210 C 188 320, 72 390, 118 525 C 155 632, 65 765, 92 980 L -100 980 Z"
            fill="#090a0d"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.2"
          />
          <path
            d="M 1540 980 L 1225 980 C 1278 885, 1358 840, 1385 735 C 1410 638, 1480 578, 1462 455 L 1540 375 Z"
            fill="#08090c"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="grain-overlay" />
    </div>
  );
}
