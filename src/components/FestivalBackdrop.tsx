/**
 * Ambient YUVAAN 2026–27 cultural backdrop.
 * Renders subtle, eye-soothing line-art icons representing Youth Festival
 * categories (Dance, Acting/Theatre, Mimicry/Mic, Music/Dhol, Literary/Book &
 * Quill, Fine Arts/Palette & Mandala) alongside sweeping wine/magenta light arcs.
 * Strictly decorative (pointer-events-none) and never affects the pass export.
 */
const AMBIENT_MOTES: Array<{
  left: string;
  top: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
}> = [
  { left: '8%', top: '76%', size: 3, color: '#f7a928', duration: '9s', delay: '0s' },
  { left: '15%', top: '34%', size: 4, color: '#ff6ba8', duration: '11s', delay: '2.2s' },
  { left: '24%', top: '88%', size: 2.5, color: '#f48c25', duration: '8.5s', delay: '1.1s' },
  { left: '34%', top: '26%', size: 3, color: '#ff8bc0', duration: '12s', delay: '4s' },
  { left: '46%', top: '92%', size: 3.5, color: '#f7a928', duration: '10.5s', delay: '3.1s' },
  { left: '58%', top: '22%', size: 2.5, color: '#ff6b81', duration: '10s', delay: '0.7s' },
  { left: '68%', top: '84%', size: 4, color: '#f48c25', duration: '11.5s', delay: '5.2s' },
  { left: '78%', top: '32%', size: 3, color: '#ff7db8', duration: '9.5s', delay: '2.8s' },
  { left: '86%', top: '74%', size: 3, color: '#ffd075', duration: '12.5s', delay: '1.8s' },
  { left: '93%', top: '42%', size: 4, color: '#ff5c99', duration: '10.2s', delay: '4.6s' },
  { left: '11%', top: '58%', size: 2.5, color: '#ffd075', duration: '13s', delay: '6s' },
  { left: '89%', top: '18%', size: 3, color: '#f7a928', duration: '9.8s', delay: '3.5s' },
  { left: '41%', top: '15%', size: 2.5, color: '#ff8ab8', duration: '11.2s', delay: '1.4s' },
  { left: '74%', top: '60%', size: 2.5, color: '#f48c25', duration: '10.8s', delay: '2.5s' },
];

export function FestivalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Drifting Ambient Stage Spotlight Auras */}
      <div
        className="animate-aura-one absolute -left-[12%] -top-[16%] h-[58vmax] w-[58vmax] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(190, 24, 92, 0.36) 0%, rgba(120, 12, 58, 0.16) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-aura-two absolute -bottom-[20%] -right-[10%] h-[56vmax] w-[56vmax] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(224, 92, 24, 0.24) 0%, rgba(138, 22, 68, 0.18) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-aura-one absolute right-[12%] -top-[18%] h-[42vmax] w-[42vmax] rounded-full blur-[85px]"
        style={{
          animationDelay: '6s',
          background:
            'radial-gradient(circle, rgba(122, 16, 138, 0.28) 0%, rgba(72, 0, 92, 0.12) 50%, transparent 72%)',
        }}
      />

      {/* Sweeping Luminous Stage-Light Arcs (echoing the festival reference artwork) */}
      <svg
        className="animate-streak-pulse absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="yv-magenta-arc" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a0133e" stopOpacity="0" />
            <stop offset="32%" stopColor="#d82b88" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#f26cb2" stopOpacity="0.9" />
            <stop offset="78%" stopColor="#9b24a8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#48005c" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="yv-amber-arc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f48c25" stopOpacity="0" />
            <stop offset="40%" stopColor="#f48c25" stopOpacity="0.5" />
            <stop offset="68%" stopColor="#e84070" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#640233" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="yv-ribbon-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#640233" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#48005c" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1d0208" stopOpacity="0" />
          </linearGradient>

          <filter id="yv-soft-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft translucent stage ribbon sweep across top-left / top-center */}
        <path
          d="M -120 260 C 180 210, 390 120, 620 -60 L 760 -60 C 510 175, 250 295, -120 355 Z"
          fill="url(#yv-ribbon-fill)"
          opacity="0.7"
        />

        {/* Glowing magenta curve sweeping top-left -> top-center */}
        <path
          d="M -80 340 C 210 265, 450 155, 675 -30"
          stroke="url(#yv-magenta-arc)"
          strokeWidth="2.4"
          filter="url(#yv-soft-glow)"
          opacity="0.58"
        />

        {/* Subtle warm diagonal flare sweeping lower-left -> mid-right */}
        <path
          d="M -40 820 C 360 720, 860 560, 1520 220"
          stroke="url(#yv-amber-arc)"
          strokeWidth="1.6"
          filter="url(#yv-soft-glow)"
          opacity="0.34"
        />

        {/* Glowing magenta curve sweeping bottom-right */}
        <path
          d="M 880 960 C 1100 845, 1290 715, 1510 510"
          stroke="url(#yv-magenta-arc)"
          strokeWidth="2.6"
          filter="url(#yv-soft-glow)"
          opacity="0.52"
        />

        {/* Soft secondary violet-plum edge wave */}
        <path
          d="M 1020 -40 C 1180 120, 1340 210, 1520 260"
          stroke="url(#yv-magenta-arc)"
          strokeWidth="1.8"
          opacity="0.38"
        />
      </svg>

      {/* Mandala / Rangoli Geometric Accent — Top Left (Slow Rotate) */}
      <svg
        className="animate-spin-slow absolute -left-24 top-12 h-72 w-72 text-[#d96024] opacity-[0.15] sm:h-80 sm:w-80"
        viewBox="0 0 240 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="120" cy="120" r="108" strokeDasharray="6 6" />
        <circle cx="120" cy="120" r="92" />
        <circle cx="120" cy="120" r="70" />
        <circle cx="120" cy="120" r="46" strokeDasharray="4 4" />
        <circle cx="120" cy="120" r="22" />
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 22.5} 120 120)`}>
            <path d="M120 28 L128 48 L112 48 Z" fill="currentColor" fillOpacity="0.28" />
            <circle cx="120" cy="60" r="3.5" fill="currentColor" />
            <path d="M120 74 Q129 90 120 100 Q111 90 120 74 Z" />
          </g>
        ))}
      </svg>

      {/* Mandala / Rangoli Geometric Accent — Bottom Right (Slow Reverse Rotate) */}
      <svg
        className="animate-spin-slow-reverse absolute -bottom-24 -right-20 h-80 w-80 text-[#df6c2a] opacity-[0.15] sm:h-96 sm:w-96"
        viewBox="0 0 240 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="120" cy="120" r="108" strokeDasharray="5 7" />
        <circle cx="120" cy="120" r="90" />
        <circle cx="120" cy="120" r="66" />
        <circle cx="120" cy="120" r="40" />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 30} 120 120)`}>
            <path d="M120 30 L132 52 L108 52 Z" fill="currentColor" fillOpacity="0.26" />
            <circle cx="120" cy="76" r="4" fill="currentColor" fillOpacity="0.6" />
          </g>
        ))}
      </svg>

      {/* 1. ACTING & THEATRE — Comedy / Tragedy Masks (Top Right) */}
      <svg
        className="animate-float-slow absolute right-[3%] top-[14%] h-24 w-24 rotate-[10deg] text-[#e8793e] opacity-[0.22] sm:h-28 sm:w-28 lg:h-32 lg:w-32"
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Happy Mask */}
        <path
          d="M18 28 C18 22 30 18 44 18 C58 18 68 22 68 28 L66 56 C65 73 54 84 42 84 C30 84 20 73 19 56 Z"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path d="M31 44 Q35 39 39 44" />
        <path d="M48 44 Q52 39 56 44" />
        <path d="M32 60 Q43 72 55 60" />
        {/* Dramatic / Tragedy Mask */}
        <path
          d="M55 40 C55 34 67 30 80 30 C94 30 104 34 104 40 L102 68 C101 85 90 96 78 96 C66 96 56 85 55 68 Z"
          fill="#2d0410"
          fillOpacity="0.72"
        />
        <path d="M55 40 C55 34 67 30 80 30 C94 30 104 34 104 40 L102 68 C101 85 90 96 78 96 C66 96 56 85 55 68 Z" fill="currentColor" fillOpacity="0.14" />
        <path d="M68 56 Q72 60 76 56" />
        <path d="M84 56 Q88 60 92 56" />
        <path d="M69 77 Q80 67 91 77" />
      </svg>

      {/* 2. DANCE — Expressive Folk / Youth Dancer Silhouette (Bottom Left) */}
      <svg
        className="animate-float-reverse absolute bottom-[9%] left-[1.5%] hidden h-32 w-32 -rotate-[6deg] text-[#e56e32] opacity-[0.22] md:block lg:h-40 lg:w-40"
        viewBox="0 0 140 140"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="72" cy="24" r="9" fill="currentColor" fillOpacity="0.3" />
        {/* Raised dynamic arms */}
        <path d="M72 34 C54 40 38 30 28 16" />
        <path d="M72 34 C90 42 108 38 118 20" />
        {/* Torso & flaring folk skirt */}
        <path
          d="M66 36 L78 36 L82 62 L106 108 Q72 118 38 108 L62 62 Z"
          fill="currentColor"
          fillOpacity="0.18"
        />
        {/* Skirt movement arcs */}
        <path d="M56 82 Q72 90 88 82" strokeWidth="1.8" opacity="0.7" />
        <path d="M47 98 Q72 107 97 98" strokeWidth="1.8" opacity="0.7" />
        {/* Dancing feet */}
        <path d="M62 112 L52 128" />
        <path d="M84 112 L94 126" />
        {/* Subtle motion swooshes */}
        <path d="M22 44 Q14 58 24 72" strokeWidth="1.8" opacity="0.55" />
        <path d="M118 46 Q128 62 116 78" strokeWidth="1.8" opacity="0.55" />
      </svg>

      {/* 3. MUSIC / DHOL — Traditional Punjabi Dhol Drum (Bottom Right-Center edge) */}
      <svg
        className="animate-float-slow absolute bottom-[4%] right-[2.5%] hidden h-28 w-32 rotate-[8deg] text-[#e07136] opacity-[0.22] md:block lg:h-32 lg:w-36"
        viewBox="0 0 140 110"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="34" cy="58" rx="14" ry="30" fill="currentColor" fillOpacity="0.15" />
        <ellipse cx="106" cy="58" rx="14" ry="30" fill="currentColor" fillOpacity="0.15" />
        <path d="M34 28 C58 20 82 20 106 28" />
        <path d="M34 88 C58 96 82 96 106 88" />
        {/* Traditional rope zig-zag lacing */}
        <path d="M44 26 L56 89 L68 23 L82 91 L95 27" strokeWidth="2.2" />
        <path d="M44 88 L56 25 L68 91 L82 23 L95 87" strokeWidth="1.8" opacity="0.65" />
        {/* Drumsticks */}
        <path d="M52 16 L88 4" strokeWidth="2.4" />
        <circle cx="90" cy="4" r="3" fill="currentColor" />
      </svg>

      {/* 4. MIMICRY & VOCALS — Retro Stage Microphone (Left Mid-Upper Margin) */}
      <svg
        className="animate-float-reverse absolute left-[2.2%] top-[38%] hidden h-24 w-24 -rotate-[12deg] text-[#ec5ba2] opacity-[0.2] lg:block"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="36"
          y="16"
          width="28"
          height="42"
          rx="14"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path d="M37 28 H63" strokeWidth="1.8" />
        <path d="M36 37 H64" strokeWidth="1.8" />
        <path d="M37 46 H63" strokeWidth="1.8" />
        <path d="M26 44 C26 60 36 70 50 70 C64 70 74 60 74 44" />
        <path d="M50 70 V86" />
        <path d="M36 86 H64" />
        {/* Sound wave arcs */}
        <path d="M18 30 Q12 40 18 50" strokeWidth="1.8" opacity="0.7" />
        <path d="M82 30 Q88 40 82 50" strokeWidth="1.8" opacity="0.7" />
      </svg>

      {/* 5. LITERARY — Open Book & Feather Quill (Right Mid Margin) */}
      <svg
        className="animate-float-slow absolute right-[1.8%] top-[47%] hidden h-24 w-24 rotate-[6deg] text-[#f09b42] opacity-[0.2] lg:block"
        viewBox="0 0 110 110"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Open book pages */}
        <path
          d="M16 48 Q35 42 54 50 V86 Q35 78 16 84 Z"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="M92 48 Q73 42 54 50 V86 Q73 78 92 84 Z"
          fill="currentColor"
          fillOpacity="0.14"
        />
        {/* Lines of poetry/text */}
        <path d="M25 60 Q36 57 46 61" strokeWidth="1.6" opacity="0.7" />
        <path d="M25 69 Q36 66 46 70" strokeWidth="1.6" opacity="0.7" />
        <path d="M62 61 Q72 57 83 60" strokeWidth="1.6" opacity="0.7" />
        <path d="M62 70 Q72 66 83 69" strokeWidth="1.6" opacity="0.7" />
        {/* Feather Quill rising cleanly */}
        <path d="M66 56 L88 18" strokeWidth="2.4" />
        <path
          d="M72 44 C70 28 84 16 96 14 C94 28 84 39 72 44 Z"
          fill="currentColor"
          fillOpacity="0.22"
        />
      </svg>

      {/* 6. FINE ARTS — Artist Paint Palette & Brush (Top Right-Center Pocket) */}
      <svg
        className="animate-float-reverse absolute right-[13%] top-[13%] hidden h-16 w-16 -rotate-[12deg] text-[#f08b36] opacity-[0.22] lg:block xl:h-20 xl:w-20"
        viewBox="0 0 110 110"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M55 18 C28 18 14 36 14 57 C14 78 30 92 50 92 C60 92 64 86 62 78 C60 72 64 66 72 66 H80 C90 66 96 58 96 48 C96 30 78 18 55 18 Z"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <circle cx="36" cy="44" r="5" fill="currentColor" fillOpacity="0.55" />
        <circle cx="54" cy="34" r="5" fill="#ec5ba2" fillOpacity="0.55" />
        <circle cx="74" cy="40" r="5" fill="#f7a928" fillOpacity="0.6" />
        <circle cx="34" cy="64" r="5" fill="currentColor" fillOpacity="0.4" />
        <circle cx="76" cy="76" r="4" />
        {/* Brush resting across palette */}
        <path d="M58 84 L92 16" strokeWidth="2.6" />
        <path d="M90 14 L98 8 L95 19 Z" fill="currentColor" fillOpacity="0.6" />
      </svg>

      {/* 7. Subtle Floating Musical Notes (Accent balance) */}
      <svg
        className="animate-float-slow absolute left-[18%] top-[11%] hidden h-10 w-10 rotate-[8deg] text-[#ec5ba2] opacity-[0.22] xl:block"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 34 V12 L38 8 V30" />
        <circle cx="13" cy="35" r="5" fill="currentColor" fillOpacity="0.35" />
        <circle cx="33" cy="31" r="5" fill="currentColor" fillOpacity="0.35" />
      </svg>

      <svg
        className="animate-float-reverse absolute bottom-[14%] left-[44%] hidden h-9 w-9 -rotate-[12deg] text-[#f48c25] opacity-[0.18] xl:block"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M24 36 V10 L36 16" />
        <circle cx="18" cy="36" r="5.5" fill="currentColor" fillOpacity="0.3" />
      </svg>

      {/* Soft Floating Stage-Light Dust Motes */}
      {AMBIENT_MOTES.map((mote, i) => (
        <span
          key={i}
          className="animate-mote absolute rounded-full"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            backgroundColor: mote.color,
            boxShadow: `0 0 ${mote.size * 3.5}px ${mote.color}`,
            animationDuration: mote.duration,
            animationDelay: mote.delay,
          }}
        />
      ))}

      {/* Ultra-subtle velvet grain texture to eliminate dark gradient banding */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.03]" aria-hidden="true">
        <filter id="yv-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#yv-grain)" />
      </svg>
    </div>
  );
}
