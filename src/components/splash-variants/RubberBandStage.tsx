import { type RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  buildHalfGlyphPath,
  LOGO_BOWL_RADIUS,
  LOGO_HALF_SEP,
  LOGO_STEM_ANGLE_DEG,
  LOGO_STEM_EXT,
  LOGO_STEM_OFFSET,
  LOGO_STROKE_WIDTH,
} from '../../assets/artboardLogo';

interface RubberBandStageProps {
  shellRef: RefObject<HTMLElement | null>;
  replayToken: number;
  skipSignal: number;
  prefersReducedMotion: boolean;
  onSettledChange: (settled: boolean) => void;
}

const WORD_CHARS = ['A', 'R', 'T', 'B', 'O', 'A', 'R', 'D'] as const;

/**
 * Saved Splash Variant ("Rubber-Band Morph"):
 * Preserved cleanly for later re-activation if desired.
 * 1. Large "ab" mark with diagonal stems extending to screen edges smoothly contracts inward.
 * 2. Lines snap flush with a subtle slight mechanical click (no circular rings).
 * 3. Stylized logo "a" and "b" expand onto the exact "ARTBOARD" letter positions.
 * 4. Stylized "a" and "b" smoothly blur-crossfade into the unified uppercase font.
 */
export function RubberBandStage({
  shellRef,
  replayToken,
  skipSignal,
  prefersReducedMotion,
  onSettledChange,
}: RubberBandStageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const wordCenterRef = useRef<HTMLDivElement>(null);
  const slotARef = useRef<HTMLSpanElement>(null);
  const slotBRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const [boxSize, setBoxSize] = useState({ w: 920, h: 360 });

  const initialPaths = useMemo(() => {
    const path = buildHalfGlyphPath({
      radius: LOGO_BOWL_RADIUS,
      stroke: LOGO_STROKE_WIDTH,
      thetaDeg: LOGO_STEM_ANGLE_DEG,
      dCenter: LOGO_STEM_OFFSET,
      stemExt: LOGO_STEM_EXT + 1400,
    });
    return { pathA: path, pathB: path };
  }, []);

  useLayoutEffect(() => {
    const el = wordCenterRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBoxSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const scope = shellRef.current ?? stageRef.current;
    if (!scope) return;
    const ctx = gsap.context(() => {
      gsap.set('.rb-char', { opacity: 0 });
      gsap.set('.rb-underline-sheen', { opacity: 0, scaleX: 0, transformOrigin: 'center' });
      gsap.set('.rb-tagline', { opacity: 0, y: 10 });
      gsap.set('.rb-tagline .tagline-rule', { scaleX: 0 });
      gsap.set('.settled-header', { y: -24, opacity: 0 });
      gsap.set('.preview-dock', { xPercent: -50, x: 0, y: 16, opacity: 0 });
    }, scope);
    return () => ctx.revert();
  }, [shellRef, replayToken]);

  useEffect(() => {
    const scope = shellRef.current ?? stageRef.current;
    const stage = stageRef.current;
    const wordCenter = wordCenterRef.current;
    const slotA = slotARef.current;
    const slotB = slotBRef.current;
    if (!scope || !stage || !wordCenter || !slotA || !slotB) return;

    let cancelled = false;
    let ctx: gsap.Context | null = null;

    const startAnimation = () => {
      if (cancelled) return;

      const stageRect = wordCenter.getBoundingClientRect();
      const rectA = slotA.getBoundingClientRect();
      const rectB = slotB.getBoundingClientRect();
      const centerX = stageRect.left + stageRect.width / 2;
      const centerY = stageRect.top + stageRect.height / 2;

      const targetAx = rectA.left + rectA.width / 2 - centerX;
      const targetBx = rectB.left + rectB.width / 2 - centerX;
      const targetY = rectA.top + rectA.height * 0.48 - centerY;

      const baseEmblemScale = Math.min(1.68, Math.max(0.95, stageRect.width / 500));
      const capHeight = rectA.height * 0.72;
      const targetHalfScale = capHeight / (2 * LOGO_BOWL_RADIUS);
      const maxReach = Math.max(window.innerWidth, window.innerHeight) * 1.15;

      ctx = gsap.context(() => {
        const emblemGroupEl = stage.querySelector<SVGGElement>('.rb-emblem-group');
        const groupAEl = stage.querySelector<SVGGElement>('.rb-logo-a-wrap');
        const groupBEl = stage.querySelector<SVGGElement>('.rb-logo-b-wrap');
        const pathAEl = stage.querySelector<SVGPathElement>('.rb-glyph-a');
        const pathBEl = stage.querySelector<SVGPathElement>('.rb-glyph-b');

        const state = {
          ext: maxReach / baseEmblemScale,
          emblemScale: baseEmblemScale,
          theta: LOGO_STEM_ANGLE_DEG,
          xA: -LOGO_HALF_SEP,
          xB: LOGO_HALF_SEP,
          yOffset: 0,
          halfScale: 1,
        };

        const renderFrame = () => {
          const d = buildHalfGlyphPath({
            radius: LOGO_BOWL_RADIUS,
            stroke: LOGO_STROKE_WIDTH,
            thetaDeg: state.theta,
            dCenter: LOGO_STEM_OFFSET,
            stemExt: LOGO_STEM_EXT + state.ext,
          });
          if (pathAEl) pathAEl.setAttribute('d', d);
          if (pathBEl) pathBEl.setAttribute('d', d);

          if (emblemGroupEl) {
            emblemGroupEl.setAttribute(
              'transform',
              `scale(${state.emblemScale.toFixed(4)})`,
            );
          }
          if (groupAEl) {
            groupAEl.setAttribute(
              'transform',
              `translate(${state.xA.toFixed(2)} ${state.yOffset.toFixed(2)}) scale(${state.halfScale.toFixed(4)}) rotate(180)`,
            );
          }
          if (groupBEl) {
            groupBEl.setAttribute(
              'transform',
              `translate(${state.xB.toFixed(2)} ${state.yOffset.toFixed(2)}) scale(${state.halfScale.toFixed(4)})`,
            );
          }
        };

        renderFrame();

        gsap.set([groupAEl, groupBEl], { opacity: 1, filter: 'blur(0px)' });
        gsap.set('.rb-bowl-glow', { opacity: 0, scale: 0.85, transformOrigin: 'center' });
        gsap.set('.rb-char', { opacity: 0, y: 0, scale: 1, filter: 'blur(0px)' });
        gsap.set('.rb-char--mid, .rb-char--tail', { y: 8, filter: 'blur(4px)' });
        gsap.set('.rb-char--morph-target', { scale: 1.06, filter: 'blur(7px)' });
        gsap.set('.rb-underline-sheen', { opacity: 0, scaleX: 0, transformOrigin: 'center' });
        gsap.set('.rb-tagline', { opacity: 0, y: 10 });
        gsap.set('.rb-tagline .tagline-rule', { scaleX: 0 });
        gsap.set('.settled-header', { y: -24, opacity: 0 });
        gsap.set('.preview-dock', { xPercent: -50, x: 0, y: 16, opacity: 0 });
        gsap.set('.artboard-corner', { opacity: 0, scale: 0.85 });

        const tl = gsap.timeline({
          onStart: () => onSettledChange(false),
          onComplete: () => onSettledChange(true),
        });

        tl.to(
          '.artboard-corner',
          { opacity: 1, scale: 1, duration: 0.45, stagger: 0.04, ease: 'power2.out' },
          0,
        )
          .to('.rb-bowl-glow', { opacity: 0.72, scale: 1, duration: 0.9 }, 0.15)
          .to(
            state,
            {
              ext: 0,
              duration: 1.35,
              ease: 'power2.inOut',
              onUpdate: renderFrame,
            },
            0.08,
          )
          .to(
            state,
            {
              emblemScale: baseEmblemScale * 0.945,
              duration: 0.085,
              ease: 'power2.in',
              onUpdate: renderFrame,
            },
            1.43,
          )
          .to(
            state,
            {
              emblemScale: baseEmblemScale * 1.018,
              duration: 0.1,
              ease: 'power2.out',
              onUpdate: renderFrame,
            },
            1.515,
          )
          .to(
            state,
            {
              emblemScale: baseEmblemScale,
              duration: 0.11,
              ease: 'power2.out',
              onUpdate: renderFrame,
            },
            1.615,
          )
          .to(
            '.rb-bowl-glow',
            { opacity: 1, scale: 1.08, duration: 0.12, ease: 'power2.out' },
            1.44,
          )
          .to(
            '.rb-bowl-glow',
            { opacity: 0.35, scale: 0.95, duration: 0.45, ease: 'power2.out' },
            1.58,
          )
          .to(
            state,
            {
              emblemScale: 1,
              xA: targetAx,
              xB: targetBx,
              yOffset: targetY,
              halfScale: targetHalfScale,
              duration: 0.68,
              ease: 'power3.inOut',
              onUpdate: renderFrame,
            },
            1.82,
          )
          .to(
            '.rb-char--mid, .rb-char--tail',
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.46,
              stagger: 0.045,
              ease: 'power3.out',
            },
            2.08,
          )
          .to(
            state,
            {
              theta: 10,
              halfScale: targetHalfScale * 0.92,
              duration: 0.45,
              ease: 'power2.inOut',
              onUpdate: renderFrame,
            },
            2.55,
          )
          .to(
            [groupAEl, groupBEl],
            {
              opacity: 0,
              filter: 'blur(7px)',
              duration: 0.46,
              ease: 'power2.inOut',
            },
            2.56,
          )
          .to(
            '.rb-char--morph-target',
            {
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
              duration: 0.5,
              ease: 'power2.out',
            },
            2.62,
          )
          .to(
            '.rb-underline-sheen',
            { opacity: 0.9, scaleX: 1, duration: 0.48, ease: 'power3.out' },
            2.88,
          )
          .to('.rb-tagline', { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 2.95)
          .to(
            '.rb-tagline .tagline-rule',
            { scaleX: 1, duration: 0.45, ease: 'power2.out' },
            2.99,
          )
          .to('.settled-header', { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' }, 3.05)
          .to('.preview-dock', { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, 3.12);

        timelineRef.current = tl;
        if (prefersReducedMotion && replayToken === 0) {
          tl.progress(1);
        }
      }, scope);
    };

    const ready = document.fonts?.ready ?? Promise.resolve();
    void ready.then(startAnimation);

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [shellRef, replayToken, prefersReducedMotion, onSettledChange]);

  useEffect(() => {
    if (skipSignal > 0 && timelineRef.current) {
      timelineRef.current.progress(1);
      onSettledChange(true);
    }
  }, [skipSignal, onSettledChange]);

  return (
    <section
      ref={stageRef}
      className="lockup-stage lockup-stage--rubberband"
      aria-label="Artboard Rubber-Band Morph Splash"
    >
      <div ref={wordCenterRef} className="rb-stage-center">
        <div className="rb-bowl-glow" aria-hidden="true" />
        <h1 className="rb-word-row" aria-label="ARTBOARD">
          {WORD_CHARS.map((ch, idx) => {
            const isLogoA = idx === 0;
            const isLogoB = idx === 3;
            const isMorphTarget = isLogoA || isLogoB;
            const roleClass = isMorphTarget
              ? 'rb-char--morph-target'
              : idx < 3
                ? 'rb-char--mid'
                : 'rb-char--tail';
            return (
              <span
                key={`${ch}-${idx}`}
                ref={isLogoA ? slotARef : isLogoB ? slotBRef : undefined}
                className={`rb-char ${roleClass}`}
              >
                {ch}
              </span>
            );
          })}
        </h1>

        <svg
          className="rb-svg-overlay"
          viewBox={`${-boxSize.w / 2} ${-boxSize.h / 2} ${boxSize.w} ${boxSize.h}`}
          fill="none"
          aria-hidden="true"
        >
          <g className="rb-emblem-group" fill="#FFFFFF" fillRule="evenodd">
            <g className="rb-logo-a-wrap" transform={`translate(${-LOGO_HALF_SEP} 0) rotate(180)`}>
              <path className="rb-glyph-a" d={initialPaths.pathA} />
            </g>
            <g className="rb-logo-b-wrap" transform={`translate(${LOGO_HALF_SEP} 0)`}>
              <path className="rb-glyph-b" d={initialPaths.pathB} />
            </g>
          </g>
        </svg>

        <div className="rb-underline-sheen" aria-hidden="true" />
      </div>

      <div className="tagline-row rb-tagline" dir="rtl">
        <span className="tagline-rule tagline-rule--right" aria-hidden="true" />
        <p className="tagline-text">حيث تلتقي الجودة بالتفاصيل</p>
        <span className="tagline-rule tagline-rule--left" aria-hidden="true" />
      </div>
    </section>
  );
}
