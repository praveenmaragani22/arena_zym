import { ArrowUpRight, MapPin } from 'lucide-react';

/**
 * Architectural neighborhood map card for KPHB Phase 3, Kukatpally, Hyderabad.
 */
export function VisitMapCard({ address, directionsUrl }) {
  return (
    <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-[#C8A96A]/25 bg-[#081026] p-6 sm:p-8">
      {/* Subtle architectural grid & KPHB street lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 420"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="kphbGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C8A96A" strokeWidth="0.4" opacity="0.22" />
          </pattern>
        </defs>
        <rect width="520" height="420" fill="url(#kphbGrid)" />
        {/* Main NH65 / KPHB Metro Corridor */}
        <path d="M-20 75 Q240 95 540 60" fill="none" stroke="#C8A96A" strokeWidth="2.5" opacity="0.45" />
        {/* Rao's ENT Hospital Road */}
        <path d="M265 72 L265 390" fill="none" stroke="#FAF7F2" strokeWidth="3" opacity="0.35" />
        {/* Temple Bus Stop Cross Street */}
        <path d="M60 225 L470 225" fill="none" stroke="#FAF7F2" strokeWidth="2" opacity="0.28" />
        {/* KPHB Phase 3 Inner Block Loops */}
        <rect x="95" y="135" width="145" height="72" rx="6" fill="none" stroke="#C8A96A" strokeWidth="0.8" opacity="0.25" />
        <rect x="290" y="135" width="145" height="72" rx="6" fill="none" stroke="#C8A96A" strokeWidth="0.8" opacity="0.25" />
        <rect x="95" y="245" width="145" height="90" rx="6" fill="none" stroke="#C8A96A" strokeWidth="0.8" opacity="0.25" />
        <rect x="290" y="245" width="145" height="90" rx="6" fill="none" stroke="#C8A96A" strokeWidth="0.8" opacity="0.25" />

        {/* Subtle road labels */}
        <text x="112" y="64" fill="#C8A96A" fontSize="10" letterSpacing="2" opacity="0.7">
          KPHB METRO CORRIDOR
        </text>
        <text x="276" y="124" fill="#FAF7F2" fontSize="9.5" letterSpacing="1.6" opacity="0.55">
          RAO&apos;S ENT HOSPITAL RD
        </text>
        <text x="104" y="216" fill="#FAF7F2" fontSize="9.5" letterSpacing="1.6" opacity="0.55">
          TEMPLE BUS STOP
        </text>
      </svg>

      {/* Top Landmark Row */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#FAF7F2]/10 pb-4">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">
          KPHB Phase 3 · Kukatpally
        </span>
        <span className="text-xs text-[#FAF7F2]/70">Ground Floor Access</span>
      </div>

      {/* Center Location Pin */}
      <div className="relative z-10 my-10 flex flex-col items-center text-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#C8A96A]/50 bg-[#0B1530]/90 shadow-lg">
          <div className="absolute inset-1.5 rounded-full border border-[#C8A96A]/30" />
          <MapPin className="h-6 w-6 text-[#C8A96A]" />
        </div>
        <p className="mt-4 font-serif text-2xl font-medium tracking-wide text-[#FAF7F2]">
          Batula Mansion Building
        </p>
        <p className="mt-1 max-w-xs text-sm leading-relaxed text-[#FAF7F2]/75">
          Opp. Rao&apos;s ENT Hospital Road, near Temple Bus Stop
        </p>
      </div>

      {/* Bottom Action Footer */}
      <div className="relative z-10 flex flex-col gap-4 border-t border-[#FAF7F2]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#FAF7F2]/70 max-w-xs">
          {address}
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#C8A96A] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C8A96A] transition-colors duration-200 hover:bg-[#C8A96A] hover:text-[#0B1530] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
        >
          <span>Open in Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
