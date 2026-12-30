import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { PROFILE, SERVICES, type ContactService } from '../data/portfolioData';
import { buildWhatsAppUrl } from '../utils/portfolio';
import {
  formatSlideCounter,
  getRelativeOffset,
  wrapIndex,
} from '../utils/carouselMath';
import { useMotionReveal } from '../hooks/useMotionReveal';

interface ServicesSectionProps {
  onSelectService: (service: ContactService) => void;
}

const SLIDE_DURATION_MS = 4000;
const SWIPE_THRESHOLD_PX = 48;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const total = SERVICES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleSeed, setCycleSeed] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerStartXRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isRevealed = useMotionReveal(sectionRef, {
    threshold: 0.14,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const goToIndex = useCallback(
    (index: number) => {
      setActiveIndex(wrapIndex(index, total));
      setCycleSeed((prev) => prev + 1);
    },
    [total]
  );

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev - 1, total));
    setCycleSeed((prev) => prev + 1);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev + 1, total));
    setCycleSeed((prev) => prev + 1);
  }, [total]);

  const effectivelyPaused = userPaused || prefersReducedMotion;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) {
      return;
    }
    const deltaX = event.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) {
      return;
    }
    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const activeService = SERVICES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-roledescription="carousel"
      aria-label="Mes services en Social Media Management"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#111613]/[0.08] bg-[#F8FAF9] pt-28 pb-20 text-[#111613] lg:pt-32 lg:pb-24"
    >
      {/* Multi-layered atmospheric light emerald mesh aura matching the Hero palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {SERVICES.map((service, index) => (
          <div
            key={service.id}
            className="services-stage-aura services-ambient-drift absolute -inset-[10%]"
            style={{
              backgroundImage: service.auraStyle,
              opacity: index === activeIndex ? 1 : 0,
            }}
          />
        ))}
        {/* Top and bottom light vignette blending seamlessly into adjacent sections */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #F8FAF9 0%, rgba(248,250,249,0.28) 18%, rgba(248,250,249,0.08) 52%, rgba(248,250,249,0.28) 84%, #F8FAF9 100%)',
          }}
        />
      </div>

      {/* Centered Editorial Header */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-10">
        <p
          data-revealed={isRevealed}
          className="motion-row-reveal text-sm font-semibold text-[#008A33]"
          style={{ '--reveal-delay': '40ms' } as React.CSSProperties}
        >
          Services
        </p>
        <h2
          data-revealed={isRevealed}
          className="motion-title-reveal font-display mt-3 text-3xl font-bold tracking-tight text-[#111613] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.08]"
          style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
        >
          Pensés pour vos résultats.
        </h2>
        <p
          data-revealed={isRevealed}
          className="motion-row-reveal font-serif-editorial mx-auto mt-4 max-w-lg text-lg italic text-[#4F5D54] sm:text-xl"
          style={{ '--reveal-delay': '210ms' } as React.CSSProperties}
        >
          Pas du contenu. Pas des posts. Des résultats.
        </p>

        {/* Active Service Title positioned directly beneath the editorial tagline */}
        <div
          aria-live="polite"
          aria-atomic="true"
          data-revealed={isRevealed}
          className="motion-row-reveal mx-auto mt-6 flex min-h-[3.5rem] max-w-2xl flex-col items-center justify-center sm:min-h-[3.75rem]"
          style={{ '--reveal-delay': '260ms' } as React.CSSProperties}
        >
          <div
            key={activeService.id}
            className="service-title-swap flex flex-col items-center gap-1"
          >
            <span
              className="font-display text-xs font-semibold tracking-[0.18em] tabular-nums text-[#008A33]"
            >
              {activeService.index}
            </span>
            <h3
              data-testid="active-service-title"
              className="font-display text-xl font-bold tracking-tight text-[#111613] sm:text-2xl lg:text-[1.7rem]"
            >
              {activeService.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="mt-2.5 h-px w-12 rounded-full bg-[#008A33]/60"
          />
        </div>
      </div>

      {/* Desktop Morphing Split-Panel Stage (lg+) */}
      <div
        role="region"
        tabIndex={0}
        aria-label="Carrousel des services"
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartXRef.current = null;
        }}
        className="relative z-10 mt-7 hidden outline-none focus-visible:ring-2 focus-visible:ring-[#008A33]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8FAF9] lg:block"
        style={
          {
            '--card-w': 'min(780px, 56vw)',
            '--peek-scale': '0.74',
          } as React.CSSProperties
        }
      >
        <div className="relative h-[440px] w-full overflow-hidden xl:h-[456px]">
          {SERVICES.map((service, index) => {
            const offset = getRelativeOffset(index, activeIndex, total);
            const isActive = offset === 0;
            const isRightPeek = offset === 1;
            const isLeftPeek = offset === -1;

            let transformValue =
              'translate3d(0px, -50%, 0) scale(0.66)';
            let clipPathValue = 'inset(0% 0% 0% 52% round 26px)';
            let opacityValue = 0;
            let zIndexValue = 1;
            let filterValue = 'brightness(0.95)';

            if (isActive) {
              transformValue = 'translate3d(0px, -50%, 0) scale(1)';
              clipPathValue = 'inset(0% 0% 0% 0% round 26px)';
              opacityValue = 1;
              zIndexValue = 30;
              filterValue = 'brightness(1) drop-shadow(0 28px 54px rgba(10, 18, 13, 0.14))';
            } else if (isRightPeek) {
              transformValue =
                'translate3d(calc(var(--card-w) * 0.5 + 30px - var(--card-w) * 0.02 * var(--peek-scale)), -50%, 0) scale(var(--peek-scale))';
              clipPathValue = 'inset(0% 0% 0% 52% round 26px)';
              opacityValue = 0.86;
              zIndexValue = 20;
              filterValue = 'brightness(0.96) drop-shadow(0 18px 34px rgba(10, 18, 13, 0.1))';
            } else if (isLeftPeek) {
              transformValue =
                'translate3d(calc(var(--card-w) * -0.5 - 30px - var(--card-w) * 0.5 * var(--peek-scale)), -50%, 0) scale(var(--peek-scale))';
              clipPathValue = 'inset(0% 0% 0% 52% round 26px)';
              opacityValue = 0.86;
              zIndexValue = 20;
              filterValue = 'brightness(0.96) drop-shadow(0 18px 34px rgba(10, 18, 13, 0.1))';
            } else if (offset > 1) {
              transformValue =
                'translate3d(calc(var(--card-w) * 0.82), -50%, 0) scale(0.64)';
              opacityValue = 0;
              zIndexValue = 2;
            }

            return (
              <article
                key={service.id}
                data-testid={`service-slide-${service.id}`}
                data-active={isActive}
                aria-hidden={!isActive && !isLeftPeek && !isRightPeek}
                className={`service-card-shell absolute left-1/2 top-1/2 flex h-[418px] overflow-hidden rounded-[26px] border bg-white xl:h-[434px] ${
                  isActive ? 'border-[#008A33]/30' : 'border-[#111613]/[0.1]'
                }`}
                style={{
                  width: 'var(--card-w)',
                  marginLeft: 'calc(var(--card-w) * -0.5)',
                  transform: transformValue,
                  clipPath: clipPathValue,
                  opacity: opacityValue,
                  zIndex: zIndexValue,
                  filter: filterValue,
                  transitionProperty: 'transform, opacity, filter, clip-path, border-color',
                }}
              >
                {/* Left White Content Panel */}
                <div
                  aria-hidden={!isActive}
                  className="relative flex w-[52%] flex-col justify-between bg-white p-7 xl:p-8"
                >
                  <div>
                    <h4
                      data-active={isActive}
                      className="service-text-line font-display text-[1.78rem] font-bold leading-[1.08] tracking-tight text-[#111613] xl:text-[2rem]"
                      style={{ '--stagger': '140ms' } as React.CSSProperties}
                    >
                      {service.headlineMetric}
                    </h4>

                    <p
                      data-active={isActive}
                      className="service-text-line mt-4 text-[0.92rem] leading-[1.6] text-[#4F5D54]"
                      style={{ '--stagger': '230ms' } as React.CSSProperties}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div>
                    <div
                      data-active={isActive}
                      className="service-text-line flex flex-wrap items-center gap-x-1.5 gap-y-1 border-t border-[#111613]/[0.09] pt-3.5 text-[0.76rem] font-medium text-[#1C241F]"
                      style={{ '--stagger': '290ms' } as React.CSSProperties}
                    >
                      {service.outcomes.map((outcome, oIndex) => (
                        <span
                          key={outcome}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <span>{outcome}</span>
                          {oIndex < service.outcomes.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-[#008A33]"
                            >
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div
                      data-active={isActive}
                      className="service-text-line mt-4 flex flex-nowrap items-center gap-3.5"
                      style={{ '--stagger': '340ms' } as React.CSSProperties}
                    >
                      <a
                        href={buildWhatsAppUrl(
                          PROFILE.phone,
                          service.whatsappPreset
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#008A33] px-4 py-2.5 text-[0.84rem] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(0,138,51,0.45)] transition-colors duration-200 hover:bg-[#00732A]"
                      >
                        {service.ctaLabel}
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() =>
                          onSelectService(service.shortLabel as ContactService)
                        }
                        className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center whitespace-nowrap text-[0.82rem] font-medium text-[#4F5D54] underline decoration-[#111613]/25 underline-offset-4 transition-colors duration-200 hover:text-[#008A33] hover:decoration-[#008A33]"
                      >
                        Formulaire
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Edge-to-Edge Editorial Photo Panel */}
                <div className="relative h-full w-[48%] overflow-hidden bg-[#0E1812]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="service-photo-media h-full w-full select-none object-cover"
                    style={{
                      objectPosition: service.imagePosition,
                      transform: isActive
                        ? 'scale(1)'
                        : 'scale(1.07)',
                    }}
                  />
                  {/* Subtle glass rim and click target when peeking left or right */}
                  {(isLeftPeek || isRightPeek) && (
                    <button
                      type="button"
                      onClick={() => goToIndex(index)}
                      aria-label={`Afficher le service ${service.index} : ${service.shortLabel}`}
                      className="absolute inset-0 z-10 cursor-pointer rounded-[26px] bg-white/15 ring-1 ring-inset ring-[#111613]/15 transition-colors duration-300 hover:bg-white/0 hover:ring-[#008A33]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#008A33]"
                    />
                  )}
                </div>
              </article>
            );
          })}

          {/* Gentle outer light edge feather letting peeking cards blend cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-[#F8FAF9]/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-[#F8FAF9]/85 to-transparent"
          />

          {/* Outer Prev / Next Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Service précédent"
            className="absolute left-5 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#111613]/15 bg-white/92 text-[#111613] shadow-[0_10px_28px_-10px_rgba(10,18,13,0.18)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#008A33] hover:bg-[#E9F7EF] hover:text-[#008A33] xl:left-7"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Service suivant"
            className="absolute right-5 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#111613]/15 bg-white/92 text-[#111613] shadow-[0_10px_28px_-10px_rgba(10,18,13,0.18)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#008A33] hover:bg-[#E9F7EF] hover:text-[#008A33] xl:right-7"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Interactive Carousel (< lg) */}
      <div
        role="region"
        aria-label="Carrousel mobile des services"
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartXRef.current = null;
        }}
        className="relative z-10 mx-auto mt-6 max-w-xl px-6 lg:hidden"
      >
        <article
          key={activeService.id}
          className="overflow-hidden rounded-[22px] border border-[#008A33]/25 bg-white shadow-[0_24px_60px_-20px_rgba(10,18,13,0.16)]"
        >
          <div className="relative aspect-square w-full overflow-hidden bg-[#0E1812]">
            <img
              src={activeService.image}
              alt={activeService.imageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="p-6 sm:p-7">
            <h4 className="font-display text-2xl font-bold leading-tight tracking-tight text-[#111613]">
              {activeService.headlineMetric}
            </h4>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[#4F5D54]">
              {activeService.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#111613]/[0.09] pt-4 text-xs font-medium text-[#1C241F]">
              {activeService.outcomes.map((outcome, oIndex) => (
                <span key={outcome} className="inline-flex items-center gap-2">
                  <span>{outcome}</span>
                  {oIndex < activeService.outcomes.length - 1 && (
                    <span aria-hidden="true" className="text-[#008A33]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  PROFILE.phone,
                  activeService.whatsappPreset
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#008A33] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(0,138,51,0.45)] transition-colors duration-200 hover:bg-[#00732A]"
              >
                {activeService.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() =>
                  onSelectService(activeService.shortLabel as ContactService)
                }
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium text-[#4F5D54] underline decoration-[#111613]/25 underline-offset-4 transition-colors duration-200 hover:text-[#008A33] hover:decoration-[#008A33]"
              >
                Via le formulaire
              </button>
            </div>
          </div>
        </article>

        {/* Mobile Prev/Next buttons */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Service précédent"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#111613]/15 bg-white text-[#111613] shadow-sm transition-colors hover:border-[#008A33] hover:bg-[#E9F7EF] hover:text-[#008A33]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Service suivant"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#111613]/15 bg-white text-[#111613] shadow-sm transition-colors hover:border-[#008A33] hover:bg-[#E9F7EF] hover:text-[#008A33]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Centered Segmented Progress Bar + Counter (Inspired by Reference Video) */}
      <div className="relative z-20 mx-auto mt-9 flex max-w-xl flex-col items-center gap-4 px-6">
        <div
          role="tablist"
          aria-label="Choisir un service"
          className="flex w-full max-w-[340px] items-center gap-2.5"
        >
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            const isPast = index < activeIndex;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Service ${service.index} : ${service.shortLabel}`}
                onClick={() => goToIndex(index)}
                className="group relative flex h-6 flex-1 cursor-pointer items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008A33]"
              >
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-[#111613]/15 transition-colors group-hover:bg-[#111613]/25">
                  {isActive ? (
                    <span
                      key={`${service.id}-${activeIndex}-${cycleSeed}`}
                      data-paused={effectivelyPaused}
                      onAnimationEnd={() => {
                        if (!effectivelyPaused) {
                          goNext();
                        }
                      }}
                      className="service-progress-fill block h-full w-full bg-[#008A33]"
                      style={
                        {
                          '--slide-duration': `${SLIDE_DURATION_MS}ms`,
                        } as React.CSSProperties
                      }
                    />
                  ) : (
                    <span
                      className={`block h-full w-full transition-colors ${
                        isPast ? 'bg-[#008A33]/60' : 'bg-transparent'
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-[#4F5D54]">
          <span
            data-testid="services-counter"
            className="font-display font-semibold tabular-nums tracking-wide text-[#111613]"
          >
            {formatSlideCounter(activeIndex, total)}
          </span>
          <span aria-hidden="true" className="text-[#111613]/25">
            ·
          </span>
          <span>{activeService.shortLabel}</span>
          {!prefersReducedMotion && (
            <>
              <span aria-hidden="true" className="text-[#111613]/25">
                ·
              </span>
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                aria-label={
                  userPaused
                    ? 'Reprendre le défilement automatique'
                    : 'Mettre en pause le défilement automatique'
                }
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#111613]/15 bg-white text-[#4F5D54] transition-colors hover:border-[#008A33] hover:bg-[#E9F7EF] hover:text-[#008A33]"
              >
                {userPaused ? (
                  <Play className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
