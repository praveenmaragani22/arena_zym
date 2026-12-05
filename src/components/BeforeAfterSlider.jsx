import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { EditorialImage } from './EditorialArtwork.jsx';

/**
 * Interactive drag-to-compare Before / After slider for Member Journeys.
 * Supports pointer drag, touch swipe, and keyboard arrow adjustments.
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = 'Day 01',
  afterLabel = 'Current',
  beforeStats,
  afterStats,
  objectPosition = '50% 18%',
}) {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(92, Math.max(8, rawPercent));
    setPosition(clamped);
  }, []);

  useEffect(() => {
    if (!isDragging) return undefined;

    const handlePointerMove = (e) => {
      updateFromClientX(e.clientX);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, updateFromClientX]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(8, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(92, prev + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Drag to compare before and after transformation"
      aria-valuemin={8}
      aria-valuemax={92}
      aria-valuenow={Math.round(position)}
      onKeyDown={handleKeyDown}
      onPointerDown={(e) => {
        setIsDragging(true);
        updateFromClientX(e.clientX);
      }}
      className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-xl border border-[#0B1530]/12 bg-[#EDE6DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
      style={{ touchAction: 'pan-y' }}
    >
      {/* After Layer (Base Full Width) */}
      <div className="absolute inset-0">
        <EditorialImage
          src={afterSrc}
          alt={afterAlt}
          variant="after"
          objectPosition={objectPosition}
          className="h-full w-full"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1530]/80 via-[#0B1530]/35 to-transparent" />
        <div className="pointer-events-none absolute bottom-3.5 right-4 text-right text-[#FAF7F2]">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C8A96A]">
            {afterLabel}
          </p>
          {afterStats && (
            <p className="mt-0.5 font-serif text-lg font-medium leading-none tabular-nums">
              {afterStats}
            </p>
          )}
        </div>
      </div>

      {/* Before Layer (Clipped by position%) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <EditorialImage
          src={beforeSrc}
          alt={beforeAlt}
          variant="before"
          objectPosition={objectPosition}
          imgClassName="saturate-[0.78] contrast-[0.96]"
          className="h-full w-full"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1530]/80 via-[#0B1530]/35 to-transparent" />
        <div className="pointer-events-none absolute bottom-3.5 left-4 text-left text-[#FAF7F2]">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D6BC]">
            {beforeLabel}
          </p>
          {beforeStats && (
            <p className="mt-0.5 font-serif text-lg font-medium leading-none tabular-nums">
              {beforeStats}
            </p>
          )}
        </div>
      </div>

      {/* Vertical Divider & Brushed Champagne Gold Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-[1.5px] bg-[#FAF7F2]/95 shadow-[0_0_12px_rgba(11,21,48,0.35)]"
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8A96A] bg-[#FAF7F2]/95 text-[#0B1530] shadow-lg backdrop-blur-sm transition-transform duration-150 ${
            isDragging ? 'scale-110' : 'scale-100'
          }`}
        >
          <ChevronsLeftRight className="h-4 w-4 text-[#0B1530]" />
        </div>
      </div>
    </div>
  );
}
