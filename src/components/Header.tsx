import { BRAND_ASSETS } from '../config/passTemplate';

export function Header() {
  return (
    <header className="relative z-10 bg-[#180106]/92 text-white backdrop-blur-md">
      <div className="mx-auto w-full px-4 py-3 sm:px-7 sm:py-3.5 lg:px-10">
        {/* Three-zone header: CGC far top-left | YUVAAN dead-center | AIU far top-right */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
          {/* Far Top-Left: CGC University, Mohali */}
          <div className="flex shrink-0 items-center justify-start">
            <img
              src={BRAND_ASSETS.cgcLogo}
              alt="CGC University, Mohali"
              className="h-12 w-auto object-contain sm:h-[76px] md:h-[88px] lg:h-[96px]"
              style={{ mixBlendMode: 'lighten' }}
            />
          </div>

          {/* Center: YUVAAN 2026–27 Identity */}
          <div className="min-w-0 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="font-display text-base font-extrabold tracking-tight text-yuvaan-ivory sm:text-2xl lg:text-[28px]">
                YUVAAN 2026–27
              </span>
              <span className="hidden rounded-full bg-yuvaan-magenta/20 px-2.5 py-0.5 font-condensed text-[11px] font-semibold tracking-[0.09em] text-[#ff9cc9] ring-1 ring-yuvaan-magenta/45 uppercase sm:inline-block">
                UNIFEST
              </span>
            </div>
            <p className="mt-0.5 hidden font-sans text-xs font-normal text-[#dbb8c3] sm:block md:text-[13px]">
              AIU&apos;s 40th Inter-University North Zone Youth Festival
            </p>
            <p className="mt-0.5 hidden font-sans text-[11px] font-medium text-[#c9a3b0] md:block">
              Hosted by{' '}
              <span className="font-semibold text-yuvaan-gold">
                CGC University, Mohali
              </span>
            </p>
          </div>

          {/* Far Top-Right: Association of Indian Universities Seal */}
          <div className="flex shrink-0 items-center justify-end">
            <img
              src={BRAND_ASSETS.aiuLogo}
              alt="Association of Indian Universities"
              className="h-12 w-12 rounded-full object-contain sm:h-[76px] sm:w-[76px] md:h-[88px] md:w-[88px] lg:h-[94px] lg:w-[94px]"
              style={{ mixBlendMode: 'lighten' }}
            />
          </div>
        </div>

        {/* Compact mobile-only subtitle row so nothing clips or collides */}
        <p className="mt-2 text-center font-sans text-[11px] font-normal text-[#dbb8c3] sm:hidden">
          AIU&apos;s 40th Inter-University North Zone Youth Festival
        </p>
      </div>

      {/* Luminous magenta → orange → gold divider mirroring the reference streaks */}
      <div
        className="h-[2px] w-full"
        style={{
          background:
            'linear-gradient(90deg, rgba(160,19,62,0.4) 0%, #e02b8a 26%, #f48c25 56%, #f7a928 74%, rgba(72,0,92,0.5) 100%)',
        }}
        aria-hidden="true"
      />
    </header>
  );
}
