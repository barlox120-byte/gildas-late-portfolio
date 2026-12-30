import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useMotionReveal } from '../hooks/useMotionReveal';
import { formatAnimatedStat, parseStatValue } from '../utils/motionStats';
import {
  BeforePhoneScreen,
  CommunityPhoneScreen,
  ResultsPhoneScreen,
  StrategyPhoneScreen,
} from './transformation/PhoneScreens';
import { ExtrudedText3D } from './transformation/ExtrudedText3D';
import {
  ShowcaseCard3D,
  type ShowcaseVariant,
} from './transformation/ShowcaseCard3D';

interface TransformationStat {
  value: string;
  label: string;
}

interface TransformationRow {
  id: string;
  index: string;
  eyebrow: string;
  tone: 'avant' | 'apres' | 'community';
  headlineLead: string;
  headlineAccent?: string;
  body: string;
  stats: TransformationStat[];
  pillars: string;
  mediaSide: 'right' | 'left';
  restRotateY: number;
  restRotateX: number;
  variant: ShowcaseVariant;
}

const ROWS: TransformationRow[] = [
  {
    id: 'avant',
    index: '01',
    eyebrow: 'Avant · Sans stratégie structurée',
    tone: 'avant',
    headlineLead: 'Une présence floue,',
    headlineAccent: 'et peu suivie.',
    body: 'Sans ligne éditoriale claire, vos publications se perdent dans le fil d’actualité et vos efforts peinent à transformer les vues en vrais clients.',
    stats: [
      { value: '48', label: 'Abonnés moyens' },
      { value: '12', label: 'Vues par post' },
      { value: '0', label: 'Demande qualifiée' },
    ],
    pillars: 'Sujets improvisés · Rythme irrégulier · Aucun suivi chiffré',
    mediaSide: 'right',
    restRotateY: -15,
    restRotateX: 5,
    variant: 'muted',
  },
  {
    id: 'apres',
    index: '02',
    eyebrow: 'Après · Avec Gildas LATE',
    tone: 'apres',
    headlineLead: 'Une marque visible,',
    headlineAccent: 'crédible et suivie.',
    body: 'Chaque contenu suit un cap lisible, une identité reconnaissable et des résultats mesurables — abonnés qualifiés, vues organiques et inscriptions concrètes.',
    stats: [
      { value: '1 800+', label: 'Abonnés acquis' },
      { value: '600K+', label: 'Vues cumulées' },
      { value: '+700', label: 'Inscriptions' },
    ],
    pillars: 'Stratégie claire · Exécution régulière · Preuve chiffrée',
    mediaSide: 'left',
    restRotateY: 15,
    restRotateX: 5,
    variant: 'active',
  },
  {
    id: 'communaute',
    index: '03',
    eyebrow: 'Communauté · Zéro friction',
    tone: 'community',
    headlineLead: 'Une audience engagée,',
    headlineAccent: 'qui convertit.',
    body: 'Au-delà des chiffres, je crée un lien durable avec vos abonnés : réponses rapides, formats fédérateurs et animation humaine qui transforment l’attention en confiance.',
    stats: [
      { value: '1 800+', label: 'Abonnés actifs' },
      { value: 'Sold out', label: 'Événement clé' },
    ],
    pillars: 'Réponses rapides · Fidélisation · Opportunités concrètes',
    mediaSide: 'right',
    restRotateY: -14,
    restRotateX: 5,
    variant: 'community',
  },
];

function renderScreen(id: string, isRevealed: boolean) {
  if (id === 'avant') return <BeforePhoneScreen isRevealed={isRevealed} />;
  if (id === 'apres') return <ResultsPhoneScreen isRevealed={isRevealed} />;
  if (id === 'communaute') return <CommunityPhoneScreen isRevealed={isRevealed} />;
  return <StrategyPhoneScreen />;
}

function AnimatedStatValue({
  value,
  isRevealed,
  delayMs = 0,
}: {
  value: string;
  isRevealed: boolean;
  delayMs?: number;
}) {
  const parsed = useMemo(() => parseStatValue(value), [value]);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isRevealed || !parsed.isNumeric || parsed.target === 0) {
      setDisplay(value);
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    let timerId = 0;
    const duration = 1150;

    setDisplay(formatAnimatedStat(parsed, 0));

    timerId = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setDisplay(formatAnimatedStat(parsed, progress));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isRevealed, parsed, value, delayMs]);

  return <>{display}</>;
}

function TransformationArticle({ row }: { row: TransformationRow }) {
  const articleRef = useRef<HTMLElement>(null);
  const isRevealed = useMotionReveal(articleRef, {
    threshold: 0.1,
    rootMargin: '0px 0px -6% 0px',
  });

  const isMediaLeft = row.mediaSide === 'left';
  const isAvant = row.tone === 'avant';

  return (
    <article
      ref={articleRef}
      data-revealed={isRevealed}
      className="group relative grid items-end gap-8 pt-14 lg:grid-cols-12 lg:gap-14 lg:pt-20"
    >
      {/* Editorial Copy Column */}
      <div
        className={`flex flex-col justify-center pb-3 sm:pb-5 lg:col-span-6 lg:pb-14 ${
          isMediaLeft ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
        }`}
      >
        {/* Numbered editorial eyebrow with expanding dash */}
        <div
          data-revealed={isRevealed}
          style={{ '--reveal-delay': '40ms' } as CSSProperties}
          className="motion-row-reveal flex items-center gap-3"
        >
          <span
            className={`font-display text-lg font-bold tabular-nums leading-none tracking-tight transition-colors duration-300 sm:text-xl ${
              isAvant
                ? 'text-[#8C958F] group-hover:text-[#5C665F]'
                : 'text-[#008A33]'
            }`}
          >
            {row.index}
          </span>
          <span
            aria-hidden="true"
            data-revealed={isRevealed}
            style={{ '--reveal-delay': '140ms' } as CSSProperties}
            className="motion-rule-draw h-px w-7 origin-left bg-[#111613]/20 transition-all duration-500 group-hover:w-10 group-hover:bg-[#008A33]/60"
          />
          <span
            className={`text-xs font-semibold tracking-wide ${
              isAvant ? 'text-[#6A756E]' : 'text-[#008A33]'
            }`}
          >
            {row.eyebrow}
          </span>
        </div>

        {/* High-contrast editorial headline with blur-to-sharp weighted settle */}
        <h3
          data-revealed={isRevealed}
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          className={`motion-title-reveal font-display mt-4 text-[1.9rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[2.3rem] lg:text-[2.65rem] ${
            isAvant ? 'text-[#313A34]' : 'text-[#111613]'
          }`}
        >
          {row.headlineLead}{' '}
          {row.headlineAccent && (
            <span
              className={`font-serif-editorial font-normal italic ${
                isAvant ? 'text-[#737E77]' : 'text-[#008A33]'
              }`}
            >
              {row.headlineAccent}
            </span>
          )}
        </h3>

        <p
          data-revealed={isRevealed}
          style={{ '--reveal-delay': '230ms' } as CSSProperties}
          className="motion-row-reveal mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[#4E5A52] sm:text-base"
        >
          {row.body}
        </p>

        {/* Crisp typographic key metrics strip with animated hairline & count-up */}
        <div className="relative mt-7 pt-6">
          <div
            aria-hidden="true"
            data-revealed={isRevealed}
            style={{ '--reveal-delay': '300ms' } as CSSProperties}
            className={`motion-rule-draw absolute inset-x-0 top-0 h-px bg-[#111613]/[0.1] ${
              isMediaLeft ? 'origin-right' : 'origin-left'
            }`}
          />
          <div
            className={`grid gap-5 ${
              row.stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:max-w-sm'
            }`}
          >
            {row.stats.map((stat, idx) => (
              <div
                key={stat.label}
                data-revealed={isRevealed}
                style={{ '--reveal-delay': `${350 + idx * 75}ms` } as CSSProperties}
                className="motion-row-reveal"
              >
                <p
                  className={`font-display text-2xl font-bold tabular-nums leading-none tracking-[-0.03em] sm:text-[1.75rem] ${
                    isAvant ? 'text-[#69746D]' : 'text-[#111613]'
                  }`}
                >
                  <AnimatedStatValue
                    value={stat.value}
                    isRevealed={isRevealed}
                    delayMs={380 + idx * 90}
                  />
                </p>
                <p
                  className={`mt-1.5 text-xs leading-snug ${
                    isAvant ? 'text-[#7D8780]' : 'text-[#4F5D54]'
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet unboxed pillars line */}
        <p
          data-revealed={isRevealed}
          style={{ '--reveal-delay': '520ms' } as CSSProperties}
          className="motion-row-reveal mt-6 text-xs font-medium tracking-wide text-[#6A756E]"
        >
          {row.pillars}
        </p>
      </div>

      {/* Sculptural extruded 3D half-phone rising flush from the animated hairline */}
      <div
        className={`relative flex flex-col items-center lg:col-span-6 ${
          isMediaLeft ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <ExtrudedText3D
          text={
            row.id === 'avant'
              ? 'Avant'
              : row.id === 'apres'
                ? 'Après'
                : 'Impact'
          }
          tone={
            row.id === 'avant'
              ? 'red'
              : row.id === 'apres'
                ? 'green'
                : 'gold'
          }
          isRevealed={isRevealed}
          className={`relative z-20 ${
            row.id === 'avant'
              ? '-mb-7 sm:-mb-9 lg:-mb-11'
              : '-mb-2 sm:-mb-4 lg:-mb-5'
          }`}
        />
        <div className="w-full">
          <ShowcaseCard3D
            screen={renderScreen(row.id, isRevealed)}
            variant={row.variant}
            restRotateY={row.restRotateY}
            restRotateX={row.restRotateX}
            isRevealed={isRevealed}
          />
        </div>
      </div>

      {/* Alternating architectural bottom hairline that draws in smoothly */}
      <div
        aria-hidden="true"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '80ms' } as CSSProperties}
        className={`motion-rule-draw pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#111613]/[0.11] ${
          isMediaLeft ? 'origin-right' : 'origin-left'
        }`}
      />
    </article>
  );
}

export function TransformationSection() {
  return (
    <section
      id="constat"
      className="relative overflow-hidden bg-[#F8FAF9] py-20 text-[#111613] lg:py-28"
    >
      {/* Subtle architectural hairline grid fading cleanly to the canvas edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(17,22,19,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,22,19,0.045) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Restrained single directional emerald ambient wash echoing the Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(52% 38% at 18% 6%, rgba(46, 204, 112, 0.14) 0%, rgba(248, 250, 249, 0) 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Clean centered editorial header */}
        <div className="flex flex-col items-center border-b border-[#111613]/[0.1] pb-12 text-center lg:pb-16">
          <div className="flex flex-col items-center">
            <h2 className="font-display max-w-2xl text-3xl font-bold tracking-[-0.03em] text-[#111613] sm:text-4xl lg:text-[3.05rem] lg:leading-[1.05]">
              Votre présence digitale,{' '}
              <span className="font-serif-editorial font-normal italic text-[#008A33]">
                transformée.
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#46524A]">
              Trois axes concrets pour des résultats visibles.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-full bg-[#008A33] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,138,51,0.45)] transition-colors hover:bg-[#00732A]"
            >
              Booster ma visibilité
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap border-b border-[#111613]/25 pb-0.5 text-sm font-semibold text-[#1C2620] transition-colors hover:border-[#008A33] hover:text-[#008A33]"
            >
              Voir les services
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Modern editorial transformation rows resting directly on the canvas */}
        <div className="flex flex-col">
          {ROWS.map((row) => (
            <TransformationArticle key={row.id} row={row} />
          ))}
        </div>
      </div>
    </section>
  );
}
