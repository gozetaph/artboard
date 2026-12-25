import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FastForward } from 'lucide-react';
import { ArtboardEmblem } from './ArtboardEmblem';

interface IntroSealOverlayProps {
  visible: boolean;
  onFinish: () => void;
}

/**
 * Active Classic Seal splash overlay on storefront entry.
 * Plays the dual-stroke "ab" emblem draw, outer white ring lock with crimson glint,
 * framed ARTBOARD STORE lockup, and parts smoothly to reveal the storefront.
 */
export function IntroSealOverlay({ visible, onFinish }: IntroSealOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!visible) return;
    const root = overlayRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onFinish();
      return;
    }

    const ctx = gsap.context(() => {
      const strokeA = root.querySelector<SVGPathElement>('.splash-stroke-a');
      const strokeB = root.querySelector<SVGPathElement>('.splash-stroke-b');
      const ringWhite = root.querySelector<SVGCircleElement>('.splash-ring-white');
      const ringCrimson = root.querySelector<SVGCircleElement>('.splash-ring-crimson');
      const frameRect = root.querySelector<SVGRectElement>('.wordmark-frame-rect');

      const prepare = (el: SVGGeometryElement | null) => {
        if (!el) return 0;
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        return len;
      };

      prepare(strokeA);
      prepare(strokeB);
      const ringLen = prepare(ringWhite);
      prepare(frameRect);

      if (ringCrimson && ringLen > 0) {
        const arc = ringLen * 0.22;
        gsap.set(ringCrimson, {
          strokeDasharray: `${arc} ${ringLen}`,
          strokeDashoffset: arc,
          opacity: 0,
        });
      }

      gsap.set(root, { opacity: 1, yPercent: 0 });
      gsap.set('.splash-core-glow', { opacity: 0, scale: 0.65, transformOrigin: 'center' });
      gsap.set('.splash-badge-disc', { opacity: 0, scale: 0.9, transformOrigin: 'center' });
      gsap.set('.splash-shockwave', { opacity: 0, scale: 0.98, transformOrigin: 'center' });
      gsap.set('.splash-guides', { opacity: 0, scale: 0.92, transformOrigin: 'center' });
      gsap.set('.splash-monogram-solid', { opacity: 0 });
      gsap.set('.splash-sweep-beam', { opacity: 0, scaleX: 0, transformOrigin: 'center' });
      gsap.set('.emblem-stage', { y: 34, scale: 1.1 });
      gsap.set('.wordmark-title', { opacity: 0, y: 12, letterSpacing: '0.20em' });
      gsap.set('.tagline-rule', { scaleX: 0 });
      gsap.set('.tagline-text', { opacity: 0, y: 8 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: onFinish,
      });

      tl.to('.splash-sweep-beam', { opacity: 0.85, scaleX: 1, duration: 0.4, ease: 'power2.inOut' }, 0.02)
        .to('.splash-sweep-beam', { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.38)
        .to('.splash-guides', { opacity: 1, scale: 1, duration: 0.42, ease: 'power2.out' }, 0.1)
        .to('.splash-core-glow', { opacity: 1, scale: 1.05, duration: 0.6 }, 0.16)
        .to([strokeA, strokeB], { strokeDashoffset: 0, duration: 0.82, ease: 'power2.inOut' }, 0.24)
        .to('.splash-monogram-solid', { opacity: 1, duration: 0.14 }, 0.98)
        .to('.splash-guides', { opacity: 0, scale: 1.04, duration: 0.32, ease: 'power2.in' }, 0.96)
        .to('.splash-badge-disc', { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, 0.76)
        .to(ringWhite, { strokeDashoffset: 0, duration: 0.68, ease: 'power3.inOut' }, 0.82)
        .to(ringCrimson, { opacity: 0.95, duration: 0.12 }, 0.82)
        .to(ringCrimson, { strokeDashoffset: -ringLen, duration: 0.68, ease: 'power3.inOut' }, 0.82)
        .to(ringCrimson, { opacity: 0, duration: 0.18 }, 1.38)
        .to('.splash-shockwave', { opacity: 0.45, scale: 1, duration: 0.08 }, 1.44)
        .to('.splash-shockwave', { opacity: 0, scale: 1.32, duration: 0.48, ease: 'power2.out' }, 1.5)
        .to('.emblem-stage', { y: 0, scale: 1, duration: 0.58 }, 1.46)
        .to(frameRect, { strokeDashoffset: 0, duration: 0.54, ease: 'power2.inOut' }, 1.56)
        .to('.wordmark-title', { opacity: 1, y: 0, letterSpacing: '0.08em', duration: 0.48 }, 1.66)
        .to('.tagline-rule', { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 1.88)
        .to('.tagline-text', { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }, 1.94)
        .to(root, { opacity: 0, duration: 0.52, ease: 'power2.inOut' }, 2.38);

      tl.timeScale(0.72);
      tlRef.current = tl;
    }, overlayRef);

    return () => ctx.revert();
  }, [visible, onFinish]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="intro-seal-overlay"
      role="dialog"
      aria-label="Artboard Store Welcome Splash"
    >
      <div className="splash-sweep-beam" aria-hidden="true" />
      <button
        type="button"
        className="skip-pill skip-pill--floating"
        onClick={() => {
          tlRef.current?.kill();
          onFinish();
        }}
      >
        <FastForward size={14} />
        <span>Skip</span>
      </button>

      <div className="lockup-stage">
        <div className="emblem-stage">
          <ArtboardEmblem variant="splash" />
        </div>

        <div className="wordmark-box">
          <svg
            className="wordmark-frame-svg"
            viewBox="0 0 420 76"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <rect
              className="wordmark-frame-rect"
              x="1.5"
              y="1.5"
              width="417"
              height="73"
              rx="4"
              vectorEffect="non-scaling-stroke"
              stroke="rgba(255, 255, 255, 0.85)"
              strokeWidth="1.75"
            />
          </svg>
          <span className="wordmark-title">ARTBOARD STORE</span>
        </div>

        <div className="tagline-row" dir="rtl">
          <span className="tagline-rule tagline-rule--right" aria-hidden="true" />
          <p className="tagline-text">حيث تلتقي الجودة بالتفاصيل</p>
          <span className="tagline-rule tagline-rule--left" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
