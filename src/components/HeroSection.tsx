import type { CSSProperties } from 'react';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SpiderButton from './originkit/ui/spider-button';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white text-[#121814]"
    >
      {/* Atmospheric luminous emerald backdrop inspired by judechrist.vercel.app */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 58% at 50% 44%, rgba(46, 204, 112, 0.72) 0%, rgba(74, 222, 138, 0.42) 38%, rgba(210, 246, 226, 0.48) 68%, rgba(255, 255, 255, 1) 100%), radial-gradient(45% 42% at 15% 52%, rgba(24, 165, 88, 0.55) 0%, rgba(255, 255, 255, 0) 72%), radial-gradient(48% 45% at 88% 48%, rgba(34, 197, 108, 0.52) 0%, rgba(255, 255, 255, 0) 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent"
      />

      {/* Floating glossy 3D accents aligned with Gildas LATE's services */}
      <img
        src="/src/assets/images/hero-megaphone-3d.webp"
        alt=""
        aria-hidden="true"
        width={418}
        height={420}
        decoding="async"
        className="hero-float-slow pointer-events-none absolute -left-5 top-[36%] z-10 w-[76px] select-none drop-shadow-[0_18px_28px_rgba(12,24,18,0.18)] sm:-left-4 sm:top-[35%] sm:w-[138px] lg:-left-2 lg:top-[31%] lg:w-[188px] xl:left-[2%] xl:w-[202px]"
        style={{ '--float-rot': '-6deg' } as CSSProperties}
      />
      <img
        src="/src/assets/images/hero-analytics-3d.webp"
        alt=""
        aria-hidden="true"
        width={320}
        height={336}
        decoding="async"
        className="hero-float-alt pointer-events-none absolute -right-1 top-[44%] z-10 w-[62px] select-none drop-shadow-[0_16px_26px_rgba(12,48,28,0.2)] sm:right-[4%] sm:top-[38%] sm:w-[104px] lg:right-[6%] lg:top-[40%] lg:w-[136px] xl:right-[8%] xl:w-[148px]"
        style={{ '--float-rot': '4deg' } as CSSProperties}
      />
      <img
        src="/src/assets/images/hero-pen-3d.webp"
        alt=""
        aria-hidden="true"
        width={217}
        height={220}
        loading="lazy"
        decoding="async"
        className="hero-float-slow pointer-events-none absolute right-[8%] top-[13%] z-10 hidden w-[64px] select-none drop-shadow-[0_14px_22px_rgba(12,24,18,0.2)] sm:block md:right-[14%] md:top-[14%] md:w-[78px] lg:right-[19%] lg:top-[13%] lg:w-[92px] xl:right-[22%]"
        style={{ '--float-rot': '-4deg' } as CSSProperties}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-32 sm:px-8 sm:pt-36 lg:pt-[122px]">

        {/* Two-tier editorial title cleanly legible above the cutout portrait */}
        <div className="pointer-events-none relative z-0 select-none text-center">
          <h1 className="leading-[0.96] tracking-[-0.03em] text-[#111613]">
            <span className="font-display block text-[clamp(2rem,4.3vw,3.65rem)] font-medium">
              Salut, je suis Gildas
            </span>
            <span className="font-serif-editorial mt-1 inline-flex items-center justify-center gap-x-2.5 text-[clamp(2.85rem,7.4vw,6rem)] font-normal italic leading-[0.88] tracking-[-0.02em] text-[#111613] sm:gap-x-4 lg:gap-x-6">
              <span>Social</span>
              <img
                src="/src/assets/images/hero-chain-3d.webp"
                alt=""
                aria-hidden="true"
                width={260}
                height={76}
                decoding="async"
                className="inline-block w-[46px] shrink-0 translate-y-[0.04em] object-contain drop-shadow-[0_6px_14px_rgba(120,86,10,0.22)] sm:w-[74px] lg:w-[108px]"
              />
              <span>Media</span>
            </span>
          </h1>
        </div>

        {/* 3-column overlapping centerpiece */}
        <div className="relative z-10 -mt-5 grid grid-cols-1 items-end gap-2 sm:-mt-8 lg:-mt-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
          {/* Desktop Left Column */}
          <div className="hidden self-stretch pb-14 pt-20 lg:flex lg:flex-col lg:justify-end lg:gap-4">
            <p className="max-w-[290px] text-[15px] font-medium leading-relaxed text-[#0C1410]">
              Je rends les marques et entreprises visibles… puis inoubliables,
              en ligne comme sur le terrain.
            </p>

            <div className="flex items-center gap-3.5">
              <div className="flex shrink-0 items-center -space-x-2.5">
                <img
                  src={PROFILE.portraitCostume}
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full border-2 border-white object-cover object-top shadow-sm"
                />
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#18A558] text-xs font-bold text-white shadow-sm"
                >
                  D
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#111613] text-xs font-bold text-white shadow-sm"
                >
                  R
                </span>
              </div>
              <p className="max-w-[210px] text-[12.5px] leading-snug text-[#1F2923]">
                Déjà choisi par{' '}
                <strong className="font-semibold text-[#111613]">
                  +20 clients
                </strong>{' '}
                et{' '}
                <strong className="font-semibold text-[#111613]">
                  +15 marques
                </strong>{' '}
                au Bénin.
              </p>
            </div>
          </div>

          {/* Center Cutout Portrait */}
          <div className="pointer-events-none relative z-20 mx-auto flex w-[min(315px,86vw)] select-none items-end justify-center sm:w-[375px] lg:w-[415px] xl:w-[430px]">
            <img
              src={PROFILE.portraitCutout}
              alt="Portrait de Gildas LATE, Social Media Manager, en chemise blanche et cravate, les bras croisés"
              width={719}
              height={1080}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="block h-auto w-full object-contain object-bottom drop-shadow-[0_14px_26px_rgba(12,24,18,0.09)]"
              style={{
                maskImage:
                  'linear-gradient(to bottom, black 74%, transparent 99%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 74%, transparent 99%)',
              }}
            />
          </div>

          {/* Desktop Right Column */}
          <div className="hidden self-stretch pb-14 pt-20 lg:flex lg:flex-col lg:items-end lg:justify-end lg:gap-4">
            <SpiderButton
              label="→  Me contacter sur WhatsApp"
              size={52}
              background="transparent"
              suitColor="#008A33"
              webColor="#FFFFFF"
              textColor="#FFFFFF"
              cursor="native"
              cobwebs
              strands={7}
              reach={125}
              font={{
                fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: '-0.01em',
                lineHeight: 1,
              }}
              advanced={{
                sense: 210,
                release: 175,
                cobwebSize: 20,
                shadow: 24,
                shine: '#E8FFF0',
              }}
              style={{
                minWidth: 0,
                minHeight: 0,
                width: 'auto',
                height: 'auto',
                padding: '32px 36px',
                margin: '-32px -36px',
                overflow: 'visible',
              }}
              onClick={() => {
                const link = document.createElement('a');
                link.href = PROFILE.whatsappUrl;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.click();
              }}
            />

            <a
              href="#about"
              className="relative z-30 inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap pr-2 text-sm font-medium text-[#1C241F] transition-colors hover:text-[#116C3A]"
            >
              En savoir plus
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Copy & CTAs */}
          <div className="flex flex-col items-center gap-5 pb-8 text-center lg:hidden">
            <p className="max-w-md text-sm font-medium leading-relaxed text-[#1C241F] sm:text-base">
              {PROFILE.heroTagline} {PROFILE.heroLead}
            </p>

            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <SpiderButton
                label="→  Me contacter sur WhatsApp"
                size={48}
                background="transparent"
                suitColor="#111613"
                webColor="#F4FFF8"
                textColor="#FFFFFF"
                cursor="native"
                cobwebs
                strands={6}
                reach={105}
                font={{
                  fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
                  fontSize: 13.5,
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  lineHeight: 1,
                }}
                advanced={{
                  sense: 165,
                  release: 135,
                  cobwebSize: 18,
                  shadow: 20,
                  shine: '#D8FFE7',
                }}
                style={{
                  minWidth: 0,
                  minHeight: 0,
                  width: 'auto',
                  height: 'auto',
                  padding: '20px 24px',
                  margin: '-20px -24px',
                  overflow: 'visible',
                }}
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = PROFILE.whatsappUrl;
                  link.target = '_blank';
                  link.rel = 'noopener noreferrer';
                  link.click();
                }}
              />

              <a
                href="#about"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#1C241F] hover:text-[#116C3A]"
              >
                En savoir plus
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
