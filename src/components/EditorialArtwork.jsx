import { useState } from 'react';

/**
 * Renders an editorial <img> when a valid image URL/path is provided in the top-level
 * constants, with automatic fallback to refined architectural plates so no broken
 * image frame ever appears.
 */
export function EditorialImage({
  src,
  alt,
  variant = 'hero',
  label = '',
  sublabel = '',
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  grayscaleHover = false,
}) {
  const [hasError, setHasError] = useState(false);
  const showPhoto = Boolean(src && src.trim() !== '' && !hasError);

  if (showPhoto) {
    return (
      <div className={`relative overflow-hidden bg-[#EDE5D7] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            grayscaleHover
              ? 'grayscale group-hover:grayscale-0 group-hover:scale-105'
              : 'group-hover:scale-105'
          } ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-[#EDE5D7] ${className}`}
    >
      <div
        className={`h-full w-full transition-all duration-700 ease-out ${
          grayscaleHover
            ? 'grayscale contrast-95 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03]'
            : 'group-hover:scale-[1.03]'
        }`}
      >
        <ArchitecturalPlate variant={variant} label={label} sublabel={sublabel} />
      </div>
    </div>
  );
}

function ArchitecturalPlate({ variant, label, sublabel }) {
  if (variant === 'coach') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#F4EEE3] via-[#ECE3D3] to-[#E1D4BE] p-6 text-center">
        {/* Subtle studio light halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-8 bottom-6 rounded-t-[999px] rounded-b-xl border border-[#C8A96A]/45 bg-gradient-to-b from-[#FAF7F2]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-11 top-11 bottom-9 rounded-t-[999px] rounded-b-lg border border-[#0B1530]/8"
        />

        <span className="relative z-10 mt-6 text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E6F36]">
          Arena Faculty
        </span>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#C8A96A]/60 bg-[#FAF7F2]/85 shadow-sm transition-colors duration-500 group-hover:border-[#0B1530]/35 group-hover:bg-[#0B1530]">
            <span className="font-serif text-3xl font-medium tracking-[0.12em] text-[#0B1530] transition-colors duration-500 group-hover:text-[#C8A96A]">
              {label || 'AF'}
            </span>
          </div>
          <div className="mt-5 h-[1px] w-10 bg-[#C8A96A]" />
          {sublabel && (
            <p className="mt-3 max-w-[160px] text-[11px] uppercase tracking-[0.18em] text-[#0B1530]/65">
              {sublabel}
            </p>
          )}
        </div>

        <span className="relative z-10 mb-2 text-[10px] tracking-[0.16em] text-[#0B1530]/45 uppercase">
          KPHB Phase 3
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4EDE1] to-[#E5D8C2] p-8">
      <div className="flex h-full w-full flex-col items-center justify-center rounded-t-[999px] rounded-b-xl border border-[#C8A96A]/45 bg-[#FAF7F2]/60 p-6 text-center">
        <span className="font-serif text-3xl font-medium tracking-[0.12em] text-[#0B1530]/75">
          ARENA
        </span>
        <span className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#8E6F36]">
          {label || 'KPHB Studio'}
        </span>
      </div>
    </div>
  );
}
