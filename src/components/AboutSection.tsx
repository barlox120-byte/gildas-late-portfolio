import { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useMotionReveal } from '../hooks/useMotionReveal';

const REASSURANCE_POINTS = [
  {
    title: '« Je manque de temps pour mes réseaux »',
    detail:
      'Je prends en charge la stratégie, la rédaction et l’animation sur Facebook & LinkedIn.',
  },
  {
    title: '« Je publie, mais sans vrais résultats »',
    detail:
      'Chaque contenu suit une ligne claire orientée visibilité, crédibilité et conversion.',
  },
  {
    title: '« Je veux un partenaire proche et fiable »',
    detail:
      'Basé à Parakou, j’interviens partout au Bénin et en Afrique francophone avec un suivi constant.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isRevealed = useMotionReveal(sectionRef, { threshold: 0.12 });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#111613]/[0.08] bg-[#F8FAF9] py-20 text-[#111613] lg:py-28"
    >
      {/* Subtle ambient emerald depth wash for light canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#008A33]/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: High-contrast Stacked Heading, Bio, Emerald Check List & Glowing Pill CTA */}
          <div
            data-revealed={isRevealed}
            className="motion-row-reveal lg:col-span-6"
          >
            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#111613] sm:text-5xl lg:text-[3.35rem]">
              Moi, c’est
              <br />
              {PROFILE.shortName}.
            </h2>

            <p className="font-display mt-3 text-xl font-bold leading-[1.22] tracking-tight text-[#6C7770] sm:text-2xl lg:text-[1.68rem]">
              Et la visibilité digitale, c’est mon métier depuis 2022.
            </p>

            <p className="mt-7 max-w-xl text-[0.98rem] leading-[1.7] text-[#4F5D54] sm:text-[1.02rem]">
              Entré dans le digital en 2022, j’accompagne les marques,
              dirigeants et organisations — dont{' '}
              <strong className="font-semibold text-[#111613]">
                Destiny Academia
              </strong>
              ,{' '}
              <strong className="font-semibold text-[#111613]">
                Renaissance Entrepreneuriale
              </strong>
              ,{' '}
              <strong className="font-semibold text-[#111613]">
                SIAM AWALE
              </strong>{' '}
              et{' '}
              <strong className="font-semibold text-[#111613]">
                AJAH Entreprise
              </strong>{' '}
              — à structurer leur présence et rendre leur niveau visible, en
              ligne comme sur le terrain.
            </p>

            {/* 3 Reassurance Points with Emerald Check Circles */}
            <ul className="mt-8 space-y-5">
              {REASSURANCE_POINTS.map((point) => (
                <li key={point.title} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2ECC70] to-[#008A33] text-white shadow-[0_6px_14px_-4px_rgba(0,138,51,0.45)]"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="font-display text-[0.96rem] font-bold text-[#111613]">
                      {point.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#4F5D54]">
                      {point.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Glowing Emerald Pill CTA matching light theme */}
            <div className="mt-10">
              <a
                href="#contact"
                className="group relative inline-flex min-h-[52px] items-center gap-3 whitespace-nowrap rounded-full border border-[#008A33]/30 bg-gradient-to-r from-[#008A33] via-[#0E9C43] to-[#00732A] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,138,51,0.52)] ring-2 ring-[#2ECC70]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-10px_rgba(0,138,51,0.64)]"
              >
                <span>Parler de mon projet</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Monochrome Portrait with Offset Layered Back Frame */}
          <div
            data-revealed={isRevealed}
            className="motion-row-reveal lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[490px] lg:ml-auto lg:mr-0">
              {/* Offset subtle light rounded border frame peeking out behind the portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 bottom-3 top-8 right-6 rounded-[28px] border border-[#111613]/10 bg-[#EAF0EC]/80 sm:-left-6 sm:bottom-5 sm:top-10 sm:right-8"
              />

              {/* Main Portrait Container */}
              <div className="group relative aspect-[4/4.65] w-full overflow-hidden rounded-[28px] border border-[#111613]/10 bg-white shadow-[0_30px_70px_-24px_rgba(10,18,13,0.22)]">
                <img
                  src={PROFILE.portraitCostume}
                  alt="Gildas LATE souriant en costume, portrait professionnel"
                  width={800}
                  height={1200}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.06] object-cover object-[50%_12%] grayscale contrast-[1.06] transition-all duration-700 group-hover:scale-[1.09] group-hover:grayscale-[30%]"
                />
                {/* Soft subtle vignette anchoring portrait cleanly */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111613]/25 via-transparent to-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
