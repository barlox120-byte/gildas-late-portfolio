import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Quote,
  Star,
} from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/portfolioData';
import { useMotionReveal } from '../hooks/useMotionReveal';

interface CardTheme {
  surfaceStyle: string;
  monogram: string;
  monogramColor: string;
  logo?: string;
  logoAlt?: string;
  imageClassName?: string;
  subtitleShort: string;
}

const CARD_THEMES: Record<string, CardTheme> = {
  eliote: {
    surfaceStyle:
      'radial-gradient(85% 75% at 50% 25%, #232624 0%, #101211 70%, #090A0A 100%)',
    monogram: 'RE',
    monogramColor: 'rgba(255,255,255,0.16)',
    logo: '/assets/aistudio/image_bb74b4c4.webp',
    logoAlt: 'Portrait de Eliote SOUNLIN, Promoteur de Renaissance Entrepreneuriale',
    imageClassName: 'object-[50%_20%] scale-[1.08] origin-top',
    subtitleShort: 'Promoteur',
  },
  james: {
    surfaceStyle:
      'linear-gradient(155deg, #EEF3F0 0%, #DDE8E2 52%, #C9DDD2 100%)',
    monogram: 'AE',
    monogramColor: 'rgba(17,22,19,0.11)',
    subtitleShort: 'PDG · AJAH',
  },
  jubile: {
    surfaceStyle:
      'linear-gradient(145deg, #002EA6 0%, #0044E3 55%, #00227A 100%)',
    monogram: 'BR',
    monogramColor: 'rgba(255,255,255,0.14)',
    logo: '/assets/aistudio/image_7c6da5ca.webp',
    logoAlt: 'Portrait de Jubilé MEYEVI, Directeur Exécutif de BENIN ROOTS',
    imageClassName: 'object-[50%_18%]',
    subtitleShort: 'Directeur Exécutif',
  },
};

function CardVisualBackdrop({
  item,
  theme,
  compact = false,
}: {
  item: TestimonialItem;
  theme: CardTheme;
  compact?: boolean;
}) {
  return (
    <div
      style={{ background: theme.surfaceStyle }}
      className={`relative w-full overflow-hidden rounded-[28px] transition-all duration-500 ${
        compact ? 'h-[148px]' : 'aspect-[4/3.6]'
      }`}
    >
      {/* Subtle architectural grid sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            item.id === 'james'
              ? 'linear-gradient(rgba(17,22,19,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(17,22,19,0.05) 1px, transparent 1px)'
              : 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Authentic client portrait or clean editorial monogram */}
      {theme.logo ? (
        <img
          src={theme.logo}
          alt={theme.logoAlt ?? item.organization}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
            theme.imageClassName ?? 'object-center'
          } ${
            compact
              ? 'opacity-80'
              : 'group-hover:scale-[1.12]'
          }`}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col items-center justify-center transition-transform duration-700 ${
            compact ? '-translate-y-4 opacity-50' : 'group-hover:scale-105'
          }`}
        >
          <span
            style={{ color: theme.monogramColor }}
            className="font-display select-none text-[5.5rem] font-extrabold leading-none tracking-tighter sm:text-[6.5rem]"
          >
            {theme.monogram}
          </span>
          {!compact && (
            <span
              className={`mt-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                item.id === 'james' ? 'text-[#2D4738]/70' : 'text-white/75'
              }`}
            >
              {item.organization}
            </span>
          )}
        </div>
      )}

      {/* Subtle top scrim when active so header info reads cleanly */}
      {compact && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E1310]/70 via-[#0E1310]/45 to-[#0E1310]/75"
        />
      )}

      {/* Active peek header mirroring reference card top label */}
      {compact && (
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-5 pt-5">
          <div className="flex min-w-0 items-center gap-2 text-xs text-white/95">
            <span className="font-display truncate text-sm font-bold">
              {item.author.split(' ')[0]}{' '}
              {item.author.split(' ')[1]?.charAt(0)}.
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2ECC70]"
            />
            <span className="truncate text-white/80">
              {theme.subtitleShort}
            </span>
          </div>

          <span
            aria-label="Client vérifié"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#008A33] shadow-sm"
          >
            <BadgeCheck className="h-5 w-5" strokeWidth={2.2} />
          </span>
        </div>
      )}

      {/* Verified badge on inactive cards */}
      {!compact && (
        <span
          aria-label="Client vérifié"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#008A33] shadow-[0_8px_20px_-6px_rgba(10,18,13,0.28)]"
        >
          <BadgeCheck className="h-5 w-5" strokeWidth={2.2} />
        </span>
      )}
    </div>
  );
}

function FloatingReviewCard({ item }: { item: TestimonialItem }) {
  return (
    <figure
      key={item.id}
      className="testimonial-card-pop relative z-20 -mt-14 mx-1 rounded-[28px] border border-white/[0.08] bg-[#141715] p-7 text-[#F4F5F3] shadow-[0_34px_70px_-22px_rgba(10,18,13,0.48)] sm:p-8 lg:-mx-2"
    >
      {/* 5-star review row */}
      <div
        className="flex items-center gap-1"
        aria-label="Note 5 sur 5"
      >
        {Array.from({ length: 5 }).map((_, starIndex) => (
          <Star
            key={starIndex}
            className="h-4 w-4 fill-[#F4A93B] text-[#F4A93B]"
            aria-hidden="true"
          />
        ))}
      </div>

      <blockquote className="mt-5 text-[0.95rem] leading-[1.68] text-[#EEF1EE] sm:text-[1rem]">
        “{item.quote}”
      </blockquote>

      <figcaption className="mt-7 pt-1">
        <p className="font-display text-base font-bold text-white">
          {item.author}
        </p>
        <p className="mt-0.5 text-sm text-[#A5AEA8]">
          {item.role} ·{' '}
          <span className="font-medium text-[#2ECC70]">
            {item.organization}
          </span>
        </p>
      </figcaption>
    </figure>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isRevealed = useMotionReveal(sectionRef, { threshold: 0.12 });
  // Start with the center testimonial active so the tilted floating quote sits between the two clean cards
  const [activeIndex, setActiveIndex] = useState(1);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeItem = TESTIMONIALS[activeIndex];
  const activeTheme = CARD_THEMES[activeItem.id] ?? CARD_THEMES.james;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#111613]/[0.08] bg-[#F8FAF9] py-20 text-[#111613] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Row: Bold Headline with inline emerald badge + Circular Nav Arrows */}
        <div
          data-revealed={isRevealed}
          className="motion-row-reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#111613] sm:text-4xl lg:text-[2.85rem]">
              Des retours clients{' '}
              <span
                aria-hidden="true"
                className="mx-1 inline-flex h-9 w-9 -rotate-6 items-center justify-center rounded-xl bg-gradient-to-br from-[#2ECC70] to-[#008A33] align-middle text-white shadow-[0_12px_24px_-8px_rgba(0,138,51,0.5)] sm:h-11 sm:w-11 sm:rounded-2xl"
              >
                <Quote className="h-4 w-4 fill-current sm:h-5 sm:w-5" />
              </span>
              <br className="hidden sm:inline" /> qui parlent d’eux-mêmes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4F5D54] sm:text-[1rem]">
              Des dirigeants, promoteurs et partenaires accompagnés sur le
              terrain et en ligne.
            </p>
          </div>

          {/* Circular Arrow Controls */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Témoignage précédent"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#111613]/15 bg-white text-[#4F5D54] transition-all duration-200 hover:border-[#111613] hover:text-[#111613]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Témoignage suivant"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#111613] bg-white text-[#111613] transition-all duration-200 hover:bg-[#008A33] hover:border-[#008A33] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Column Interactive Showcase */}
        <div
          data-revealed={isRevealed}
          className="motion-row-reveal mt-12 hidden items-start gap-7 lg:grid lg:grid-cols-3 lg:mt-14"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            const theme = CARD_THEMES[item.id] ?? CARD_THEMES.james;

            if (isActive) {
              return (
                <div key={item.id} className="relative pt-1 pb-6">
                  <CardVisualBackdrop item={item} theme={theme} compact />
                  <FloatingReviewCard item={item} />
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex w-full cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008A33] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8FAF9] rounded-[28px]"
              >
                <CardVisualBackdrop item={item} theme={theme} />

                <div className="mt-5 px-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A665F]">
                    <span className="truncate font-medium">{item.role}</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2ECC70]"
                    />
                    <span className="font-semibold text-[#008A33]">
                      Client vérifié
                    </span>
                  </div>

                  <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#111613] transition-colors group-hover:text-[#008A33]">
                    {item.author}
                  </h3>

                  <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-[#4F5D54]">
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <Building2
                        className="h-3.5 w-3.5 shrink-0 text-[#008A33]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.organization}</span>
                    </span>
                    <span className="shrink-0 font-semibold text-[#111613] opacity-70 transition-opacity group-hover:opacity-100">
                      Lire l’avis →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Single Featured View (< lg) */}
        <div className="mt-10 lg:hidden">
          <div className="mx-auto max-w-md pb-4">
            <CardVisualBackdrop item={activeItem} theme={activeTheme} compact />
            <FloatingReviewCard item={activeItem} />
          </div>

          <div
            className="mt-6 flex items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Choisir un témoignage client"
          >
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Témoignage de ${item.author}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'w-8 bg-[#008A33]'
                      : 'w-2.5 bg-[#111613]/20 hover:bg-[#111613]/35'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
