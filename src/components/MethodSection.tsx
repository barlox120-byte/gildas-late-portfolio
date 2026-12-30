import { useRef } from 'react';
import {
  ArrowRight,
  Compass,
  Megaphone,
  MessageSquareText,
  TrendingUp,
} from 'lucide-react';
import { METHOD_STEPS, type MethodStep } from '../data/portfolioData';
import { useMotionReveal } from '../hooks/useMotionReveal';

const STEP_ICONS = [MessageSquareText, Compass, Megaphone, TrendingUp];

// Node Y coordinates inside the 1200x200 SVG wave viewBox (strictly horizontal tangents at every node)
const NODE_POSITIONS = [
  { xPct: '12.5%', yPx: 154, align: 'above' as const },
  { xPct: '37.5%', yPx: 46, align: 'below' as const },
  { xPct: '62.5%', yPx: 154, align: 'above' as const },
  { xPct: '87.5%', yPx: 46, align: 'below' as const },
];

const WAVE_PATH_D =
  'M 0,100 C 60,100 85,154 150,154 C 265,154 335,46 450,46 C 565,46 635,154 750,154 C 865,154 935,46 1050,46 C 1115,46 1140,100 1200,100';

function MethodStepCopy({
  step,
  index,
  revealed,
  delayMs,
}: {
  step: MethodStep;
  index: number;
  revealed: boolean;
  delayMs: number;
}) {
  const shortNum = String(index + 1);
  return (
    <div
      data-revealed={revealed}
      style={{ '--method-delay': `${delayMs}ms` } as React.CSSProperties}
      className="method-step-reveal relative px-3"
    >
      <div className="flex items-end justify-between gap-3">
        <span className="text-xs font-semibold text-[#008A33]">
          {step.duration}
        </span>
        <span
          aria-hidden="true"
          className="font-display select-none text-5xl font-bold leading-[0.8] tabular-nums tracking-tight text-[#008A33]/[0.16] xl:text-6xl"
        >
          {shortNum}
        </span>
      </div>

      <h3 className="font-display mt-2 text-lg font-bold leading-snug tracking-tight text-[#111613] xl:text-xl">
        {step.title}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-[#4F5D54]">
        {step.description}
      </p>
    </div>
  );
}

export function MethodSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isRevealed = useMotionReveal(sectionRef, { threshold: 0.14 });

  return (
    <section
      ref={sectionRef}
      id="method"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#111613]/[0.08] bg-[#F8FAF9] py-24 text-[#111613] lg:py-32"
    >
      {/* Subtle luminous emerald top glow matching the site light rhythm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            'radial-gradient(50% 60% at 50% 10%, rgba(46, 204, 112, 0.11) 0%, rgba(233, 247, 239, 0.35) 45%, rgba(248, 250, 249, 0) 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Editorial Header matching reference composition */}
        <div className="mx-auto max-w-2xl text-center">
          <p
            data-revealed={isRevealed}
            className="motion-row-reveal text-sm font-semibold text-[#008A33]"
            style={{ '--reveal-delay': '40ms' } as React.CSSProperties}
          >
            Méthodologie
          </p>

          <h2
            data-revealed={isRevealed}
            className="motion-title-reveal font-display mt-3 text-3xl font-bold leading-[1.08] tracking-tight text-[#111613] sm:text-4xl lg:text-[3.1rem]"
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
          >
            Notre méthode en 4 étapes simples
          </h2>

          <p
            data-revealed={isRevealed}
            className="motion-row-reveal mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#4F5D54] sm:text-lg"
            style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
          >
            Un cadre simple, transparent et orienté résultat — de la première
            prise de contact jusqu’au bilan de croissance.
          </p>

          <div
            data-revealed={isRevealed}
            className="motion-row-reveal mt-7 flex justify-center"
            style={{ '--reveal-delay': '270ms' } as React.CSSProperties}
          >
            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#008A33] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,138,51,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00732A]"
            >
              Démarrer un projet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Desktop Flowing Wave Timeline (lg+) */}
        <div className="mt-16 hidden lg:block">
          {/* Top row: Steps 01 & 03 aligned mathematically with 12.5% and 62.5% */}
          <div className="grid grid-cols-4 items-end gap-0 pb-3">
            <div>
              <MethodStepCopy
                step={METHOD_STEPS[0]}
                index={0}
                revealed={isRevealed}
                delayMs={260}
              />
            </div>
            <div aria-hidden="true" />
            <div>
              <MethodStepCopy
                step={METHOD_STEPS[2]}
                index={2}
                revealed={isRevealed}
                delayMs={620}
              />
            </div>
            <div aria-hidden="true" />
          </div>

          {/* Center SVG Wave with Floating Icon Tiles mathematically centered on crests & troughs */}
          <div className="relative h-[200px] w-full">
            <svg
              viewBox="0 0 1200 200"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="method-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#008A33" stopOpacity="0.35" />
                  <stop offset="12%" stopColor="#008A33" stopOpacity="1" />
                  <stop offset="50%" stopColor="#2ECC70" stopOpacity="1" />
                  <stop offset="88%" stopColor="#008A33" stopOpacity="1" />
                  <stop offset="100%" stopColor="#008A33" stopOpacity="0.35" />
                </linearGradient>
              </defs>
              {/* Subtle ambient emerald ribbon glow */}
              <path
                d={WAVE_PATH_D}
                pathLength={1000}
                stroke="#2ECC70"
                strokeOpacity="0.16"
                strokeWidth="14"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                data-revealed={isRevealed}
                className="method-wave-path"
              />
              {/* Crisp emerald main wave */}
              <path
                d={WAVE_PATH_D}
                pathLength={1000}
                stroke="url(#method-wave-grad)"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                data-revealed={isRevealed}
                className="method-wave-path"
              />
            </svg>

            {METHOD_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length];
              const node = NODE_POSITIONS[index];
              const topPct = node.align === 'above' ? '77%' : '23%';
              return (
                <div
                  key={step.number}
                  data-revealed={isRevealed}
                  title={`Étape ${step.number} : ${step.title}`}
                  style={
                    {
                      left: node.xPct,
                      top: topPct,
                      marginLeft: '-34px',
                      marginTop: '-34px',
                      '--node-delay': `${180 + index * 180}ms`,
                    } as React.CSSProperties
                  }
                  className="method-node-pop absolute z-10 flex h-[68px] w-[68px] items-center justify-center rounded-[20px] border border-[#008A33]/25 bg-gradient-to-b from-white to-[#F2FAF5] text-[#008A33] ring-[6px] ring-[#F8FAF9] shadow-[0_18px_36px_-12px_rgba(0,138,51,0.32),0_4px_12px_-2px_rgba(17,22,19,0.06)] hover:border-[#008A33]/55 hover:shadow-[0_22px_42px_-12px_rgba(0,138,51,0.42)]"
                >
                  <Icon className="h-[26px] w-[26px]" strokeWidth={1.85} aria-hidden="true" />
                </div>
              );
            })}
          </div>

          {/* Bottom row: Steps 02 & 04 aligned mathematically with 37.5% and 87.5% */}
          <div className="grid grid-cols-4 items-start gap-0 pt-3">
            <div aria-hidden="true" />
            <div>
              <MethodStepCopy
                step={METHOD_STEPS[1]}
                index={1}
                revealed={isRevealed}
                delayMs={440}
              />
            </div>
            <div aria-hidden="true" />
            <div>
              <MethodStepCopy
                step={METHOD_STEPS[3]}
                index={3}
                revealed={isRevealed}
                delayMs={800}
              />
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Vertical Connected Emerald Timeline (< lg) */}
        <ol className="relative mx-auto mt-14 max-w-xl space-y-10 lg:hidden">
          {/* Vertical connecting line */}
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-7 top-8 w-[2px] bg-gradient-to-b from-[#008A33]/20 via-[#008A33] to-[#008A33]/20"
          />

          {METHOD_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index % STEP_ICONS.length];
            return (
              <li
                key={step.number}
                data-revealed={isRevealed}
                style={
                  {
                    '--method-delay': `${150 + index * 120}ms`,
                  } as React.CSSProperties
                }
                className="method-step-reveal relative flex items-start gap-5"
              >
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#008A33]/18 bg-white text-[#008A33] shadow-[0_14px_30px_-12px_rgba(0,138,51,0.28)]">
                  <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                </span>

                <div className="flex-1 pt-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#008A33]">
                      {step.duration}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display select-none text-3xl font-bold leading-none tabular-nums text-[#008A33]/[0.18]"
                    >
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#111613]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4F5D54]">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
