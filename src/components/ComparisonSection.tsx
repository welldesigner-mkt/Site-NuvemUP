import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, Check, X } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { COMPARISON_ROWS, clampSliderPercentage } from '../data/nuvemupContent';
import { ParallaxReveal } from './ParallaxReveal';

export const ComparisonSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [sliderPos, setSliderPos] = useState<number>(() => (shouldReduceMotion ? 50 : 5));
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const hasInteractedRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const animateTo = useCallback(
    (from: number, to: number) => {
      if (shouldReduceMotion) {
        setSliderPos(to);
        return;
      }
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
      const duration = 750;
      const startTime = performance.now();
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutCubic(progress);
        const current = from + (to - from) * eased;
        setSliderPos(Math.round(current));
        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(tick);
        } else {
          animFrameRef.current = null;
        }
      };

      animFrameRef.current = requestAnimationFrame(tick);
    },
    [shouldReduceMotion]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (shouldReduceMotion) {
      const frame = requestAnimationFrame(() => setSliderPos(50));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (hasInteractedRef.current) return;
          if (entry.isIntersecting) {
            animateTo(5, 50);
          } else {
            const rect = el.getBoundingClientRect();
            if (rect.top >= 0) {
              setSliderPos(5);
            }
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [animateTo, shouldReduceMotion]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(clampSliderPercentage(pct));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    hasInteractedRef.current = true;
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      hasInteractedRef.current = true;
      setSliderPos((prev) => clampSliderPercentage(prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      hasInteractedRef.current = true;
      setSliderPos((prev) => clampSliderPercentage(prev + 5));
    }
  };

  return (
    <section className="overflow-x-clip bg-[#070A16] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <ParallaxReveal direction="up">
          <h2 className="text-center font-display text-[32px] leading-[1.15] tracking-[-0.02em] sm:text-[44px] lg:text-[52px] text-balance">
            <span className="block font-light text-white">Como o NuvemUP</span>
            <span className="block font-bold text-[#B5FF7B]">resolve na prática?</span>
          </h2>
        </ParallaxReveal>

        {/* Interactive Before / After Comparison Track (page#12: scale 0.5->1 + easeOutCubic auto-sweep) */}
        <ParallaxReveal direction="scale" scaleFrom={0.75}>
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            role="slider"
            tabIndex={0}
            aria-label="Comparador interativo: problemas tradicionais vs solução NuvemUP"
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={sliderPos}
            className="relative mx-auto mt-14 max-w-[920px] cursor-ew-resize select-none py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B] rounded-2xl"
          >
            {/* BEFORE Layer (left of divider) */}
            <div
              className="space-y-7"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={`before-${row.id}`}
                  className={`flex ${
                    row.align === 'left'
                      ? 'justify-start pl-2 sm:pl-14'
                      : 'justify-end pr-2 sm:pr-14'
                  }`}
                >
                  <div className="flex w-full max-w-[390px] items-center gap-3.5 rounded-xl border border-white/10 bg-[#151822] px-5 py-4 shadow-md">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#232734] text-slate-300">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-400/70">
                        <X className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                    </span>
                    <span className="text-[14px] font-medium text-slate-200">{row.beforeText}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* AFTER Layer (right of divider, overlaid seamlessly) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-6 space-y-7"
              style={{
                clipPath: `inset(0 0 0 ${sliderPos}%)`,
              }}
            >
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={`after-${row.id}`}
                  className={`flex ${
                    row.align === 'left'
                      ? 'justify-start pl-2 sm:pl-14'
                      : 'justify-end pr-2 sm:pr-14'
                  }`}
                >
                  <div className="flex w-full max-w-[410px] items-center gap-3.5 rounded-xl bg-gradient-to-r from-[#A3F754] via-[#59E0A8] to-[#3A63FF] px-5 py-4 shadow-[0_8px_24px_rgba(58,99,255,0.22)]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/20 text-white">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/80">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                    </span>
                    <span className="text-[14px] font-semibold text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
                      {row.afterText}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Glowing Vertical Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 flex flex-col items-center"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="h-full w-[3px] rounded-full bg-gradient-to-b from-[#00E5FF] to-[#76FF03] shadow-[0_0_18px_rgba(0,229,255,0.8)]" />
              <div className="absolute top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#070A16] shadow-[0_2px_20px_rgba(0,229,255,0.5)]">
                <ArrowLeftRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </div>
            </div>
          </div>
        </ParallaxReveal>
      </div>
    </section>
  );
};
