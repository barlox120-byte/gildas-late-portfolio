import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolio';
import { useMotionReveal } from '../hooks/useMotionReveal';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

const HEADLINE_WORDS = ['Des', 'projets', 'qui', 'marquent', 'les', 'esprits.'];

// Offsets stack cards tightly near center before fanning out into a wide arc on reveal + scroll
const FAN_CONFIG = [
  {
    stackedX: 165,
    fanRotate: -9,
    fanY: 22,
    fanX: 22,
    depth: 1.35,
    z: 10,
  },
  {
    stackedX: 55,
    fanRotate: -3,
    fanY: 4,
    fanX: 8,
    depth: 0.9,
    z: 20,
  },
  {
    stackedX: -55,
    fanRotate: 3,
    fanY: 4,
    fanX: -8,
    depth: 0.9,
    z: 30,
  },
  {
    stackedX: -165,
    fanRotate: 9,
    fanY: 22,
    fanX: -22,
    depth: 1.35,
    z: 15,
  },
];

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Toutes');
  const [hoveredFanIndex, setHoveredFanIndex] = useState<number | null>(null);
  const [scrollSpread, setScrollSpread] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const headerRef = useRef<HTMLDivElement | null>(null);
  const deckWrapperRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const filterKeyRef = useRef(0);

  const headerRevealed = useMotionReveal(headerRef, { threshold: 0.18 });
  const deckRevealed = useMotionReveal(deckWrapperRef, { threshold: 0.12 });
  const gridRevealed = useMotionReveal(gridRef, { threshold: 0.06 });

  const visibleProjects = filterProjects(PROJECTS, activeCategory);
  const spotlightProject =
    hoveredFanIndex !== null ? PROJECTS[hoveredFanIndex] : null;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) {
        setScrollSpread(0.65);
        setPointerOffset({ x: 0, y: 0 });
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll-linked progressive fan bloom inspired by the reference video (00:00-00:02 & 00:13-00:16)
  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId: number | null = null;
    const updateScrollSpread = () => {
      rafId = null;
      const node = deckWrapperRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when deck enters bottom, reaches 1 smoothly as deck travels through middle of viewport
      const raw = (vh * 0.92 - rect.top) / (vh * 0.65);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollSpread(clamped);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollSpread);
      }
    };

    updateScrollSpread();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const handleDeckPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setPointerOffset({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handleCategoryChange = (category: ProjectCategory) => {
    if (category === activeCategory) return;
    filterKeyRef.current += 1;
    setActiveCategory(category);
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-x-clip border-t border-[#111613]/[0.08] bg-white py-24 text-[#111613] lg:py-32"
    >
      {/* Subtle luminous emerald wash echoing the site hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            'radial-gradient(56% 62% at 50% 18%, rgba(46, 204, 112, 0.12) 0%, rgba(210, 246, 226, 0.22) 45%, rgba(255, 255, 255, 0) 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Band 1: Centered Word-by-Word Kinetic Headline (video 00:00-00:02) */}
        <div ref={headerRef} className="mx-auto max-w-3xl text-center">
          <p
            data-revealed={headerRevealed}
            className="motion-row-reveal text-sm font-semibold text-[#008A33]"
            style={{ '--reveal-delay': '40ms' } as React.CSSProperties}
          >
            Réalisations
          </p>

          <h2
            aria-label="Des projets qui marquent les esprits."
            className="font-display mt-3 flex flex-wrap justify-center gap-x-[0.26em] gap-y-1 text-4xl font-bold leading-[1.06] tracking-tight text-[#111613] sm:text-5xl lg:text-[3.55rem]"
          >
            {HEADLINE_WORDS.map((word, index) => (
              <span
                key={word}
                data-revealed={headerRevealed}
                className="project-word-reveal inline-block"
                style={
                  {
                    '--word-delay': `${90 + index * 75}ms`,
                  } as React.CSSProperties
                }
              >
                {word}
              </span>
            ))}
          </h2>

          <p
            data-revealed={headerRevealed}
            className="motion-row-reveal mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#4F5D54] sm:text-lg"
            style={{ '--reveal-delay': '460ms' } as React.CSSProperties}
          >
            Des stratégies concrètes et mesurables en Community Management et
            communication institutionnelle. Cliquez sur un projet pour ouvrir
            l’étude de cas complète.
          </p>
        </div>

        {/* Interactive Scroll-Driven Fanned Card Deck (desktop & tablet) */}
        <div
          ref={deckWrapperRef}
          className="mt-14 hidden sm:block"
          onPointerMove={handleDeckPointerMove}
          onPointerLeave={() => {
            setHoveredFanIndex(null);
            setPointerOffset({ x: 0, y: 0 });
          }}
        >
          <div className="relative mx-auto flex h-[280px] max-w-5xl items-center justify-center lg:h-[318px]">
            {PROJECTS.map((project, index) => {
              const fan = FAN_CONFIG[index % FAN_CONFIG.length];
              const isHovered = hoveredFanIndex === index;

              // Blend stacked->fanned reveal with live scroll progress (extra spread as user scrolls down)
              const openT = deckRevealed
                ? Math.max(0.72, Math.min(1, 0.72 + scrollSpread * 0.28))
                : 0;
              const extraScrollSpread = prefersReducedMotion
                ? 0
                : (scrollSpread - 0.35) * (index - 1.5) * 18;

              let tx =
                lerp(fan.stackedX, fan.fanX, openT) +
                extraScrollSpread +
                pointerOffset.x * 8 * fan.depth;
              let ty =
                lerp(28, fan.fanY, openT) + pointerOffset.y * 6 * fan.depth;
              let rotate = lerp(
                0,
                fan.fanRotate + (prefersReducedMotion ? 0 : (scrollSpread - 0.35) * (index - 1.5) * 1.4),
                openT
              );
              let scale = deckRevealed ? lerp(0.84, 1, openT) : 0.82;

              if (hoveredFanIndex !== null) {
                if (isHovered) {
                  ty = -26;
                  rotate = 0;
                  scale = 1.09;
                } else {
                  tx += index < hoveredFanIndex ? -34 : 34;
                  scale = 0.94;
                }
              }

              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHoveredFanIndex(index)}
                  onFocus={() => setHoveredFanIndex(index)}
                  onBlur={() => setHoveredFanIndex(null)}
                  onClick={() => onOpenProject(project)}
                  aria-label={`Ouvrir l’étude de cas ${project.title}`}
                  data-revealed={deckRevealed}
                  className="project-fan-card group relative flex h-[214px] w-[196px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[26px] border-2 border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008A33] focus-visible:ring-offset-4 lg:h-[246px] lg:w-[224px]"
                  style={
                    {
                      backgroundColor: project.logoSurface,
                      zIndex: isHovered ? 40 : fan.z,
                      opacity: deckRevealed ? 1 : 0,
                      transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                      boxShadow: isHovered
                        ? '0 36px 68px -20px rgba(10, 18, 13, 0.30)'
                        : '0 22px 42px -20px rgba(10, 18, 13, 0.22)',
                      '--fan-delay': `${index * 65}ms`,
                    } as React.CSSProperties
                  }
                >
                  <img
                    src={project.logo}
                    alt={project.logoAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`h-full w-full select-none transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                      project.logoFit === 'cover'
                        ? 'object-cover object-center'
                        : 'object-contain'
                    } ${project.logoPadding ?? 'p-3'}`}
                  />
                  {/* Glossy directional sheen sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="project-fan-sheen pointer-events-none absolute inset-0"
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset transition-colors duration-200 ${
                      isHovered ? 'ring-[#008A33]/75' : 'ring-[#111613]/10'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Quiet live caption for the fanned card deck */}
          <div className="mt-3 flex min-h-[2rem] items-center justify-center text-center">
            {spotlightProject ? (
              <p
                key={spotlightProject.id}
                className="project-caption-swap flex flex-wrap items-center justify-center gap-x-2.5 text-sm font-medium text-[#111613]"
              >
                <span className="font-display font-bold">
                  {spotlightProject.title}
                </span>
                <span aria-hidden="true" className="text-[#111613]/25">
                  ·
                </span>
                <span className="font-semibold tabular-nums text-[#008A33]">
                  {spotlightProject.highlightMetric}
                </span>
                <span className="text-[#4F5D54]">
                  {spotlightProject.highlightContext}
                </span>
              </p>
            ) : (
              <p className="text-sm text-[#6B766F]">
                Survolez une carte pour découvrir le résultat clé, cliquez pour
                l’étude de cas.
              </p>
            )}
          </div>
        </div>

        {/* Mobile Staggered 2x2 Quick Deck */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:hidden">
          {PROJECTS.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project)}
              aria-label={`Ouvrir l’étude de cas ${project.title}`}
              data-revealed={headerRevealed}
              style={{ '--card-delay': `${180 + index * 85}ms` } as React.CSSProperties}
              className="project-bento-reveal relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-[20px] border border-[#111613]/10 shadow-sm active:scale-[0.97]"
            >
              <div
                className="flex h-full w-full items-center justify-center"
                style={{ backgroundColor: project.logoSurface }}
              >
                <img
                  src={project.logo}
                  alt={project.logoAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full ${
                    project.logoFit === 'cover'
                      ? 'object-cover object-center'
                      : 'object-contain'
                  } ${project.logoPadding ?? 'p-3'}`}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Clean Action & Interactive Filter Bar with Animated Hairlines */}
        <div className="relative mt-10 flex flex-col items-center justify-between gap-5 py-5 md:flex-row">
          <span
            aria-hidden="true"
            data-revealed={headerRevealed}
            style={{ '--reveal-delay': '260ms' } as React.CSSProperties}
            className="motion-rule-draw absolute inset-x-0 top-0 h-px origin-left bg-[#111613]/[0.09]"
          />
          <span
            aria-hidden="true"
            data-revealed={headerRevealed}
            style={{ '--reveal-delay': '380ms' } as React.CSSProperties}
            className="motion-rule-draw absolute inset-x-0 bottom-0 h-px origin-right bg-[#111613]/[0.09]"
          />

          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#4F5D54] md:justify-start">
            <span className="font-display font-semibold tabular-nums text-[#111613]">
              0{visibleProjects.length}
            </span>
            <span>
              {visibleProjects.length > 1
                ? 'études de cas affichées'
                : 'étude de cas affichée'}
            </span>
          </div>

          <div
            role="group"
            aria-label="Filtrer les réalisations par catégorie"
            className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#111613]/[0.08] bg-[#F4F7F5] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#111613] text-white shadow-sm'
                      : 'text-[#4F5D54] hover:text-[#111613]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Band 2: Scroll-Revealed Asymmetric Editorial Bento Grid (video 00:24-00:30) */}
        <div
          ref={gridRef}
          data-testid="projects-grid"
          className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-7"
        >
          {visibleProjects.map((project, index) => {
            const isLeadCard = activeCategory === 'Toutes' && index === 0;
            const isWideClosing = activeCategory === 'Toutes' && index === 3;
            const isFilteredSwap = filterKeyRef.current > 0;

            return (
              <article
                key={`${project.id}-${activeCategory}`}
                data-testid={`project-card-${project.id}`}
                data-revealed={gridRevealed}
                style={
                  {
                    '--card-delay': `${index * 105}ms`,
                  } as React.CSSProperties
                }
                className={`group flex flex-col overflow-hidden rounded-[24px] border border-[#111613]/[0.08] bg-[#F8FAF9] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#008A33]/35 hover:shadow-[0_28px_58px_-22px_rgba(10,18,13,0.16)] ${
                  isFilteredSwap ? 'project-filter-enter' : 'project-bento-reveal'
                } ${
                  isLeadCard || isWideClosing
                    ? 'md:col-span-2 md:grid md:grid-cols-12 md:items-stretch'
                    : ''
                }`}
              >
                {/* Media Stage */}
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  aria-label={`Explorer ${project.title}`}
                  className={`relative flex cursor-pointer items-center justify-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#008A33] ${
                    isLeadCard
                      ? 'h-64 sm:h-72 md:col-span-5 md:h-full md:min-h-[360px]'
                      : isWideClosing
                        ? 'h-64 sm:h-72 md:col-span-5 md:order-2 md:h-full md:min-h-[340px]'
                        : 'h-60 sm:h-64'
                  }`}
                  style={{ backgroundColor: project.logoSurface }}
                >
                  <img
                    src={project.logo}
                    alt={project.logoAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] ${
                      project.logoFit === 'cover'
                        ? 'object-cover object-center'
                        : 'object-contain'
                    } ${project.logoPadding ?? 'p-6'}`}
                  />
                  {project.logoSurface === '#FFFFFF' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#111613]/[0.07]"
                    />
                  )}
                </button>

                {/* Editorial Content Stage */}
                <div
                  className={`flex flex-1 flex-col justify-between p-7 sm:p-8 lg:p-9 ${
                    isLeadCard
                      ? 'md:col-span-7'
                      : isWideClosing
                        ? 'md:col-span-7 md:order-1'
                        : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5A665F]">
                      <span className="font-semibold text-[#008A33]">
                        {project.category}
                      </span>
                      <span aria-hidden="true" className="text-[#111613]/25">
                        ·
                      </span>
                      <span>{project.role}</span>
                      <span aria-hidden="true" className="text-[#111613]/25">
                        ·
                      </span>
                      <span className="tabular-nums">{project.period}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#111613] sm:text-[1.75rem]">
                        {project.title}
                      </h3>
                      <div className="flex shrink-0 items-baseline gap-2">
                        <span className="font-display text-2xl font-bold tabular-nums text-[#008A33] sm:text-[1.85rem]">
                          {project.highlightMetric}
                        </span>
                        <span className="text-xs font-medium text-[#5A665F]">
                          {project.highlightContext}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-[0.95rem] leading-relaxed text-[#4F5D54]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-[#1C241F]">
                      {project.results.map((result) => (
                        <li key={result} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#008A33]"
                            aria-hidden="true"
                          />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111613]/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      aria-label={`Voir l'étude de cas de ${project.title}`}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#111613] px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#008A33] active:scale-[0.97]"
                    >
                      Voir l’étude de cas
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="flex items-center gap-5 text-sm">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center whitespace-nowrap font-medium text-[#4F5D54] underline decoration-[#111613]/25 underline-offset-4 transition-colors duration-200 hover:text-[#008A33] hover:decoration-[#008A33]"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
