import React, { useEffect, useRef, useState } from 'react';
import { Info, Minus, Plus } from 'lucide-react';

interface ResourceSliderCardProps {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  info: string;
  icon: React.ReactNode;
  valueLabel: string;
  labels: [string, string, string];
  percentage: number;
  min: number;
  max: number;
  valueNow: number;
  onDecrement: () => void;
  onIncrement: () => void;
  onPercentChange: (pct: number) => void;
}

function getTrackPercent(track: HTMLDivElement | null, clientX: number): number | null {
  if (!track) return null;
  const rect = track.getBoundingClientRect();
  if (rect.width <= 0) return null;
  return Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
}

export const ResourceSliderCard: React.FC<ResourceSliderCardProps> = ({
  id,
  title,
  subtitle,
  accentColor,
  accentBg,
  accentBorder,
  info,
  icon,
  valueLabel,
  labels,
  percentage,
  min,
  max,
  valueNow,
  onDecrement,
  onIncrement,
  onPercentChange,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    if (!dragging) return;

    const handleMove = (clientX: number) => {
      const pct = getTrackPercent(trackRef.current, clientX);
      if (pct !== null) onPercentChange(pct);
    };
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX);
    };
    const onEnd = () => setDragging(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [dragging, onPercentChange]);

  const handleTrackPointerDown = (clientX: number) => {
    const pct = getTrackPercent(trackRef.current, clientX);
    if (pct === null) return;
    onPercentChange(pct);
    setDragging(true);
  };

  return (
    <div id={`section-${id}`} className="mb-6 last:mb-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
          >
            {icon}
          </div>
          <div>
            <div className="relative flex items-center gap-1.5 font-display text-[16px] font-extrabold text-white sm:text-[18px]">
              <span>{title}</span>
              <button
                type="button"
                onClick={() => setShowInfo((prev) => !prev)}
                onMouseEnter={() => setShowInfo(true)}
                onMouseLeave={() => setShowInfo(false)}
                aria-label={`Informação sobre ${title}: ${info}`}
                className="inline-flex h-4 w-4 cursor-help items-center justify-center rounded-full text-[#B5FF7B]/85 transition-colors hover:text-[#B5FF7B]"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {showInfo && (
                <div
                  role="tooltip"
                  className="absolute top-full left-0 z-30 mt-2 w-64 rounded-xl border border-white/15 bg-[#0A1128] px-3.5 py-2.5 text-[14px] font-normal leading-relaxed text-slate-200 shadow-xl"
                >
                  {info}
                </div>
              )}
            </div>
            <div className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#62748E]">
              {subtitle}
            </div>
          </div>
        </div>

        <div
          className="font-display text-[16px] font-extrabold tabular-nums sm:text-[18px]"
          style={{ color: accentColor }}
        >
          {valueLabel}
        </div>
      </div>

      <div className="pt-2">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onDecrement}
            aria-label={`Diminuir ${title}`}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#121D42] text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex-1 px-1.5 pt-[11px]">
            <div
              ref={trackRef}
              role="slider"
              tabIndex={0}
              aria-label={title}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={valueNow}
              onMouseDown={(e) => {
                e.preventDefault();
                handleTrackPointerDown(e.clientX);
              }}
              onTouchStart={(e) => {
                if (e.touches[0]) handleTrackPointerDown(e.touches[0].clientX);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  onIncrement();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  onDecrement();
                }
              }}
              className="relative h-2.5 cursor-pointer select-none rounded-full bg-[#121D42] touch-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF7B]"
            >
              <div
                className="absolute top-0 left-0 h-full rounded-full transition-[width] duration-75"
                style={{ width: `${percentage}%`, background: accentColor }}
              />
              <div
                className="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_8px_rgba(181,255,123,0.45)]"
                style={{ left: `${percentage}%`, background: accentColor }}
              />
            </div>

            <div className="mt-2 flex justify-between text-[14px] font-semibold text-[#62748E]">
              <span>{labels[0]}</span>
              <span>{labels[1]}</span>
              <span>{labels[2]}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onIncrement}
            aria-label={`Aumentar ${title}`}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#121D42] text-white transition-colors hover:border-[#B5FF7B] hover:text-[#B5FF7B] active:scale-[0.96]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
