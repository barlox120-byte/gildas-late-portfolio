import { useRef } from 'react';
import { ArrowRight, PenTool, Ruler } from 'lucide-react';
import { TOOL_GROUPS } from '../data/portfolioData';
import { useMotionReveal } from '../hooks/useMotionReveal';
import {
  CapCutIcon,
  ChatGptIcon,
  ClaudeIcon,
  ExcelIcon,
  FacebookAdsIcon,
  FacebookIcon,
  GoogleAiStudioIcon,
  LinkedInIcon,
  MetaIcon,
  NotionIcon,
  PowerPointIcon,
  WordIcon,
  getToolIcon,
} from './icons/BrandIcons';

interface CloudTile {
  name: string;
  node: React.ReactNode;
  bg: string;
  position: string;
  size: string;
  opacity: string;
  floatClass: string;
  delay: string;
}

// Left & right symmetrical clouds of authentic tool icons mirroring the Whop reference showcase
const LEFT_CLOUD: CloudTile[] = [
  {
    name: 'Facebook',
    node: <FacebookIcon className="h-full w-full" />,
    bg: '#1877F2',
    position: 'left-[2%] top-[12%]',
    size: 'h-12 w-12 xl:h-14 xl:w-14',
    opacity: 'opacity-100',
    floatClass: 'skills-float-a',
    delay: '0s',
  },
  {
    name: 'ChatGPT',
    node: <ChatGptIcon className="h-full w-full" />,
    bg: '#10A37F',
    position: 'left-[10%] top-[6%]',
    size: 'h-10 w-10 xl:h-11 xl:w-11',
    opacity: 'opacity-95',
    floatClass: 'skills-float-b',
    delay: '-1.2s',
  },
  {
    name: 'Notion',
    node: <NotionIcon className="h-[68%] w-[68%]" />,
    bg: '#FFFFFF',
    position: 'left-[13%] top-[33%]',
    size: 'h-14 w-14 xl:h-16 xl:w-16',
    opacity: 'opacity-100',
    floatClass: 'skills-float-a',
    delay: '-2.1s',
  },
  {
    name: 'Meta Business Suite',
    node: <MetaIcon className="h-[74%] w-[74%]" />,
    bg: '#FFFFFF',
    position: 'left-[3%] top-[44%]',
    size: 'h-11 w-11 xl:h-12 xl:w-12',
    opacity: 'opacity-90',
    floatClass: 'skills-float-b',
    delay: '-0.6s',
  },
  {
    name: 'Microsoft Word',
    node: <WordIcon className="h-[72%] w-[72%]" />,
    bg: '#FFFFFF',
    position: 'left-[19%] top-[18%]',
    size: 'h-8 w-8 xl:h-9 xl:w-9',
    opacity: 'opacity-65',
    floatClass: 'skills-float-b',
    delay: '-3s',
  },
  {
    name: 'Microsoft PowerPoint',
    node: <PowerPointIcon className="h-[74%] w-[74%]" />,
    bg: '#FFFFFF',
    position: 'left-[5%] bottom-[13%]',
    size: 'h-14 w-14 xl:h-[62px] xl:w-[62px]',
    opacity: 'opacity-100',
    floatClass: 'skills-float-a',
    delay: '-1.8s',
  },
  {
    name: 'CapCut',
    node: <CapCutIcon className="h-full w-full" />,
    bg: '#111111',
    position: 'left-[17%] bottom-[22%]',
    size: 'h-10 w-10 xl:h-11 xl:w-11',
    opacity: 'opacity-80',
    floatClass: 'skills-float-b',
    delay: '-2.6s',
  },
  {
    name: 'Google AI Studio',
    node: <GoogleAiStudioIcon className="h-[68%] w-[68%]" />,
    bg: '#FFFFFF',
    position: 'left-[22%] top-[52%]',
    size: 'h-8 w-8 xl:h-9 xl:w-9',
    opacity: 'opacity-50',
    floatClass: 'skills-float-a',
    delay: '-0.9s',
  },
];

const RIGHT_CLOUD: CloudTile[] = [
  {
    name: 'LinkedIn',
    node: <LinkedInIcon className="h-full w-full" />,
    bg: '#0A66C2',
    position: 'right-[2.5%] top-[28%]',
    size: 'h-14 w-14 xl:h-16 xl:w-16',
    opacity: 'opacity-100',
    floatClass: 'skills-float-b',
    delay: '-0.8s',
  },
  {
    name: 'Claude AI',
    node: <ClaudeIcon className="h-[68%] w-[68%]" />,
    bg: '#FFF7F4',
    position: 'right-[12%] top-[8%]',
    size: 'h-12 w-12 xl:h-13 xl:w-13',
    opacity: 'opacity-95',
    floatClass: 'skills-float-a',
    delay: '-1.7s',
  },
  {
    name: 'Microsoft Excel',
    node: <ExcelIcon className="h-[74%] w-[74%]" />,
    bg: '#FFFFFF',
    position: 'right-[11%] bottom-[13%]',
    size: 'h-14 w-14 xl:h-[62px] xl:w-[62px]',
    opacity: 'opacity-100',
    floatClass: 'skills-float-a',
    delay: '-2.4s',
  },
  {
    name: 'Facebook Ads',
    node: <FacebookAdsIcon className="h-full w-full" />,
    bg: '#0064E0',
    position: 'right-[16%] top-[34%]',
    size: 'h-11 w-11 xl:h-12 xl:w-12',
    opacity: 'opacity-90',
    floatClass: 'skills-float-b',
    delay: '-0.4s',
  },
  {
    name: 'Google AI Studio',
    node: <GoogleAiStudioIcon className="h-[70%] w-[70%]" />,
    bg: '#FFFFFF',
    position: 'right-[4%] top-[6%]',
    size: 'h-10 w-10 xl:h-11 xl:w-11',
    opacity: 'opacity-85',
    floatClass: 'skills-float-a',
    delay: '-2.9s',
  },
  {
    name: 'ChatGPT',
    node: <ChatGptIcon className="h-full w-full" />,
    bg: '#10A37F',
    position: 'right-[3%] bottom-[15%]',
    size: 'h-11 w-11 xl:h-12 xl:w-12',
    opacity: 'opacity-95',
    floatClass: 'skills-float-b',
    delay: '-1.4s',
  },
  {
    name: 'Notion',
    node: <NotionIcon className="h-[68%] w-[68%]" />,
    bg: '#FFFFFF',
    position: 'right-[21%] bottom-[26%]',
    size: 'h-9 w-9',
    opacity: 'opacity-65',
    floatClass: 'skills-float-a',
    delay: '-3.2s',
  },
  {
    name: 'Meta Business Suite',
    node: <MetaIcon className="h-[72%] w-[72%]" />,
    bg: '#FFFFFF',
    position: 'right-[22%] top-[20%]',
    size: 'h-8 w-8',
    opacity: 'opacity-50',
    floatClass: 'skills-float-b',
    delay: '-1.1s',
  },
];

function FloatingTile({ tile }: { tile: CloudTile }) {
  return (
    <div
      title={tile.name}
      style={{
        backgroundColor: tile.bg,
        animationDelay: tile.delay,
      }}
      className={`${tile.position} ${tile.size} ${tile.opacity} ${tile.floatClass} absolute flex items-center justify-center overflow-hidden rounded-[22%] border border-[#111613]/[0.07] shadow-[0_14px_30px_-14px_rgba(10,18,13,0.22)] transition-transform duration-300 hover:z-20 hover:scale-110`}
    >
      {tile.node}
    </div>
  );
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isRevealed = useMotionReveal(sectionRef, { threshold: 0.12 });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#111613]/[0.08] bg-[#F8FAF9] py-20 text-[#111613] lg:py-28"
    >
      {/* Full-width Floating Icon Ecosystem directly on the site canvas */}
      <div
        data-revealed={isRevealed}
        className="motion-row-reveal relative w-full py-6 sm:py-10 lg:min-h-[340px] lg:py-14"
      >
        {/* Subtle full-bleed diagonal sheen bands blending directly into #F8FAF9 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, transparent 22%, rgba(226,244,233,0.65) 26%, rgba(226,244,233,0.65) 31%, transparent 35%), linear-gradient(125deg, transparent 58%, rgba(226,244,233,0.48) 62%, rgba(226,244,233,0.48) 65%, transparent 69%)',
          }}
        />

        {/* Balanced full-width frame for floating icon clouds */}
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-10">
          {/* Floating Left Icon Cloud (desktop & large tablet) */}
          <div
            aria-hidden="true"
            className="pointer-events-auto absolute inset-y-0 left-0 hidden w-[36%] lg:block"
          >
            {LEFT_CLOUD.map((tile) => (
              <FloatingTile key={`left-${tile.name}-${tile.position}`} tile={tile} />
            ))}
          </div>

          {/* Floating Right Icon Cloud (desktop & large tablet) */}
          <div
            aria-hidden="true"
            className="pointer-events-auto absolute inset-y-0 right-0 hidden w-[36%] lg:block"
          >
            {RIGHT_CLOUD.map((tile) => (
              <FloatingTile key={`right-${tile.name}-${tile.position}`} tile={tile} />
            ))}
          </div>

          {/* Soft radial wash matching #F8FAF9 keeping center headline crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[56%] -translate-x-1/2 lg:block"
            style={{
              background:
                'radial-gradient(50% 60% at 50% 50%, rgba(248,250,249,0.96) 0%, rgba(248,250,249,0.82) 60%, rgba(248,250,249,0) 100%)',
            }}
          />

          {/* Center Emblem Trio + Copy + CTA */}
          <div className="relative z-10 mx-auto flex max-w-md flex-col items-center py-6 text-center lg:py-10">
            {/* Emblem Trio mirroring Pencil + App Blueprint + Ruler */}
            <div className="relative flex items-center justify-center">
              <span
                aria-hidden="true"
                className="relative z-10 -mr-3 flex h-12 w-12 -rotate-12 items-center justify-center rounded-2xl border border-[#111613]/10 bg-gradient-to-br from-[#2ECC70] to-[#008A33] text-white shadow-[0_14px_26px_-10px_rgba(0,138,51,0.5)] sm:h-14 sm:w-14"
              >
                <PenTool className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
              </span>

              <span
                aria-hidden="true"
                className="relative z-20 flex h-16 w-16 items-center justify-center rounded-[20px] border-2 border-[#F8FAF9] bg-gradient-to-br from-[#00A840] to-[#006F29] font-display text-2xl font-bold tracking-tight text-white shadow-[0_20px_38px_-10px_rgba(0,111,41,0.55)] sm:h-[72px] sm:w-[72px]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(135deg, #00A840 0%, #006F29 100%)',
                  backgroundSize: '12px 12px, 12px 12px, 100% 100%',
                }}
              >
                GL
              </span>

              <span
                aria-hidden="true"
                className="relative z-10 -ml-3 flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl border border-[#111613]/10 bg-white text-[#008A33] shadow-[0_14px_26px_-10px_rgba(10,18,13,0.18)] sm:h-14 sm:w-14"
              >
                <Ruler className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.9} />
              </span>
            </div>

            <h2 className="font-display mt-6 text-2xl font-bold tracking-tight text-[#111613] sm:text-3xl lg:text-[2.1rem]">
              Maîtrise & outils du quotidien
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#4F5D54] sm:text-[0.98rem]">
              Un écosystème complet pour piloter, créer et mesurer votre
              présence digitale.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#008A33] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(0,138,51,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00732A]"
            >
              Lancer une collaboration
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {/* Compact Icon Strip for Mobile / Tablet (< lg) */}
            <div
              aria-hidden="true"
              className="mt-8 flex flex-wrap items-center justify-center gap-2.5 lg:hidden"
            >
              {TOOL_GROUPS.flatMap((group) => group.items).map((toolName) => {
                const meta = getToolIcon(toolName);
                return (
                  <span
                    key={toolName}
                    title={toolName}
                    style={{ backgroundColor: meta.tileBg }}
                    className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#111613]/[0.08] shadow-sm"
                  >
                    {meta.icon}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
