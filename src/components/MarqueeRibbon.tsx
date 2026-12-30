import { MARQUEE_ITEMS } from '../data/portfolioData';

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative z-20 -mt-1 bg-[#F8FAF9]"
    >
      {/* Subtle emerald light band refracting behind the frosted 3D glass */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-full -translate-y-1/2 opacity-80"
        style={{
          background:
            'radial-gradient(40% 180% at 22% 50%, rgba(46,204,112,0.28) 0%, transparent 70%), radial-gradient(45% 180% at 78% 50%, rgba(0,138,51,0.20) 0%, transparent 72%)',
        }}
      />

      {/* Sculptural 3D Transparent Frosted Glass Ribbon */}
      <div
        className="relative overflow-hidden border-y border-white/80 py-4 backdrop-blur-2xl backdrop-saturate-150 sm:py-5"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.24) 48%, rgba(235,248,240,0.42) 100%)',
          boxShadow:
            '0 20px 44px -18px rgba(10, 32, 18, 0.16), 0 4px 12px -4px rgba(0, 138, 51, 0.10), inset 0 2px 1px rgba(255, 255, 255, 0.96), inset 0 -2px 8px rgba(0, 138, 51, 0.10), inset 0 -1px 0 rgba(17, 22, 19, 0.10)',
        }}
      >
        {/* Top specular glass glint */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[46%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.06) 100%)',
          }}
        />

        {/* Diagonal crystal light refraction sheen */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(112deg, rgba(255,255,255,0.55) 0%, transparent 24%, transparent 56%, rgba(255,255,255,0.42) 64%, rgba(46,204,112,0.14) 72%, transparent 82%)',
          }}
        />

        {/* Scrolling marquee masked gently at both edges */}
        <div
          className="relative"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        >
          <div className="marquee-track flex items-center gap-8 text-sm font-semibold tracking-wide text-[#132018] sm:text-[0.92rem]">
            {repeated.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-8 whitespace-nowrap"
              >
                <span className="drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-gradient-to-br from-[#3AE080] to-[#008A33] shadow-[0_0_12px_rgba(46,204,112,0.75),inset_0_1px_1px_rgba(255,255,255,0.85)]"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
