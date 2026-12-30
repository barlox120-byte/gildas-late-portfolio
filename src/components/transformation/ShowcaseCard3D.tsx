import { type ReactNode, useEffect, useRef } from 'react';
import { computePointerTilt, computeScrollParallax } from '../../utils/motion3d';

export type ShowcaseVariant = 'muted' | 'active' | 'community';

interface ShowcaseCard3DProps {
  screen: ReactNode;
  variant?: ShowcaseVariant;
  /** Rest horizontal 3D angle (degrees) exposing the extruded titanium side rail */
  restRotateY?: number;
  /** Rest vertical 3D angle (degrees) for subtle top-down hardware depth */
  restRotateX?: number;
  /** Triggers the weighted hardware rise entrance & lightbox halo reveal */
  isRevealed?: boolean;
}

/** Stacked rounded depth slices simulate a seamless machined titanium edge */
const CHASSIS_SLICES_DARK = [
  { z: -2, bg: 'linear-gradient(135deg, #7C8580 0%, #3E4541 42%, #636C67 100%)' },
  { z: -4, bg: 'linear-gradient(135deg, #4F5753 0%, #242927 50%, #434B47 100%)' },
  { z: -6, bg: 'linear-gradient(135deg, #626B66 0%, #2D3330 50%, #4E5652 100%)' },
  { z: -8, bg: 'linear-gradient(135deg, #3D4440 0%, #1C201E 50%, #323935 100%)' },
  { z: -10, bg: 'linear-gradient(135deg, #515A55 0%, #232825 50%, #3E4642 100%)' },
  { z: -12, bg: 'linear-gradient(135deg, #323835 0%, #151917 50%, #282E2B 100%)' },
  { z: -14, bg: 'linear-gradient(135deg, #454D49 0%, #1E2220 50%, #343B38 100%)' },
  { z: -16, bg: 'linear-gradient(135deg, #2A302D 0%, #121514 55%, #202522 100%)' },
  { z: -18, bg: 'linear-gradient(135deg, #39403C 0%, #181C1A 55%, #2B312E 100%)' },
  { z: -20, bg: 'linear-gradient(135deg, #222724 0%, #0C0F0E 60%, #1A1E1C 100%)' },
  { z: -22, bg: 'linear-gradient(135deg, #181C1A 0%, #080A09 70%, #131715 100%)' },
] as const;

const CHASSIS_SLICES_MUTED = [
  { z: -2, bg: 'linear-gradient(135deg, #9EA4A0 0%, #606763 42%, #868D89 100%)' },
  { z: -4, bg: 'linear-gradient(135deg, #747B77 0%, #484E4B 50%, #676D6A 100%)' },
  { z: -6, bg: 'linear-gradient(135deg, #848A86 0%, #505653 50%, #717774 100%)' },
  { z: -8, bg: 'linear-gradient(135deg, #626864 0%, #3A403D 50%, #565C59 100%)' },
  { z: -10, bg: 'linear-gradient(135deg, #707773 0%, #424845 50%, #616764 100%)' },
  { z: -12, bg: 'linear-gradient(135deg, #545A56 0%, #313633 50%, #4A504D 100%)' },
  { z: -14, bg: 'linear-gradient(135deg, #616763 0%, #383D3A 50%, #535956 100%)' },
  { z: -16, bg: 'linear-gradient(135deg, #494E4B 0%, #2B302D 55%, #3F4441 100%)' },
  { z: -18, bg: 'linear-gradient(135deg, #545A56 0%, #313633 55%, #484E4B 100%)' },
  { z: -20, bg: 'linear-gradient(135deg, #3D423F 0%, #242826 60%, #343936 100%)' },
  { z: -22, bg: 'linear-gradient(135deg, #303432 0%, #1B1E1C 70%, #292D2B 100%)' },
] as const;

export function ShowcaseCard3D({
  screen,
  variant = 'active',
  restRotateY = -16,
  restRotateX = 5,
  isRevealed = true,
}: ShowcaseCard3DProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    targetRX: restRotateX,
    targetRY: restRotateY,
    currentRX: restRotateX,
    currentRY: restRotateY,
    targetGlareX: 30,
    targetGlareY: 22,
    currentGlareX: 30,
    currentGlareY: 22,
    targetGlareOpacity: 0,
    currentGlareOpacity: 0,
    scrollPhoneY: 0,
    scrollPhoneRX: 0,
    hovering: false,
    rafId: 0,
    reducedMotion: false,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    stateRef.current.reducedMotion = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      stateRef.current.reducedMotion = e.matches;
    };
    mq.addEventListener('change', onMqChange);

    const applyTransforms = () => {
      const s = stateRef.current;

      if (s.reducedMotion) {
        if (rigRef.current) {
          rigRef.current.style.transform = `rotateX(${restRotateX}deg) rotateY(${restRotateY}deg)`;
        }
        if (phoneRef.current) phoneRef.current.style.transform = 'translate3d(0,0,18px)';
        if (glareRef.current) glareRef.current.style.opacity = '0';
        return;
      }

      s.currentRX += (s.targetRX - s.currentRX) * 0.1;
      s.currentRY += (s.targetRY - s.currentRY) * 0.1;
      s.currentGlareX += (s.targetGlareX - s.currentGlareX) * 0.12;
      s.currentGlareY += (s.targetGlareY - s.currentGlareY) * 0.12;
      s.currentGlareOpacity += (s.targetGlareOpacity - s.currentGlareOpacity) * 0.1;

      if (rigRef.current) {
        rigRef.current.style.transform = `rotateX(${(s.currentRX + s.scrollPhoneRX * 0.34).toFixed(2)}deg) rotateY(${s.currentRY.toFixed(2)}deg)`;
      }
      if (phoneRef.current) {
        const hoverLift = s.hovering ? -6 : 0;
        phoneRef.current.style.transform = `translate3d(0, ${(s.scrollPhoneY * 0.34 + hoverLift).toFixed(2)}px, 18px)`;
      }
      if (glareRef.current) {
        glareRef.current.style.opacity = s.currentGlareOpacity.toFixed(3);
        glareRef.current.style.background = `radial-gradient(240px circle at ${s.currentGlareX.toFixed(1)}% ${s.currentGlareY.toFixed(1)}%, rgba(255,255,255,0.42) 0%, rgba(46,204,112,0.12) 38%, rgba(255,255,255,0) 72%)`;
      }

      const settled =
        Math.abs(s.targetRX - s.currentRX) < 0.03 &&
        Math.abs(s.targetRY - s.currentRY) < 0.03 &&
        Math.abs(s.targetGlareOpacity - s.currentGlareOpacity) < 0.01 &&
        !s.hovering;

      if (!settled) {
        s.rafId = window.requestAnimationFrame(applyTransforms);
      } else {
        s.rafId = 0;
      }
    };

    const scheduleFrame = () => {
      if (!stateRef.current.rafId) {
        stateRef.current.rafId = window.requestAnimationFrame(applyTransforms);
      }
    };

    const updateScroll = () => {
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const p = computeScrollParallax(rect.top, rect.height, window.innerHeight);
      stateRef.current.scrollPhoneY = p.phoneY;
      stateRef.current.scrollPhoneRX = p.phoneRotateX;
      scheduleFrame();
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    const el = outerRef.current;
    const onPointerMove = (e: PointerEvent) => {
      if (!el || stateRef.current.reducedMotion || e.pointerType === 'touch') return;
      const tilt = computePointerTilt(e.clientX, e.clientY, el.getBoundingClientRect(), 11);
      stateRef.current.hovering = true;
      stateRef.current.targetRX = restRotateX + tilt.rotateX * 0.72;
      stateRef.current.targetRY = restRotateY + tilt.rotateY;
      stateRef.current.targetGlareX = tilt.glareX;
      stateRef.current.targetGlareY = tilt.glareY;
      stateRef.current.targetGlareOpacity = 0.85;
      scheduleFrame();
    };

    const onPointerLeave = () => {
      stateRef.current.hovering = false;
      stateRef.current.targetRX = restRotateX;
      stateRef.current.targetRY = restRotateY;
      stateRef.current.targetGlareOpacity = 0;
      scheduleFrame();
    };

    el?.addEventListener('pointermove', onPointerMove);
    el?.addEventListener('pointerleave', onPointerLeave);

    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      el?.removeEventListener('pointermove', onPointerMove);
      el?.removeEventListener('pointerleave', onPointerLeave);
      if (stateRef.current.rafId) {
        window.cancelAnimationFrame(stateRef.current.rafId);
      }
    };
  }, [restRotateX, restRotateY]);

  const isMuted = variant === 'muted';
  const slices = isMuted ? CHASSIS_SLICES_MUTED : CHASSIS_SLICES_DARK;

  const haloGradient =
    variant === 'active'
      ? 'radial-gradient(50% 62% at 50% 65%, rgba(46, 204, 112, 0.28) 0%, rgba(0, 138, 51, 0.08) 46%, rgba(248, 250, 249, 0) 76%)'
      : variant === 'community'
        ? 'radial-gradient(48% 58% at 50% 66%, rgba(46, 204, 112, 0.2) 0%, rgba(0, 138, 51, 0.05) 48%, rgba(248, 250, 249, 0) 76%)'
        : 'radial-gradient(48% 56% at 50% 68%, rgba(17, 22, 19, 0.07) 0%, rgba(248, 250, 249, 0) 72%)';

  const rimGradient = isMuted
    ? 'linear-gradient(145deg, #B8BEB9 0%, #6A726D 26%, #3E4440 58%, #838B86 86%, #515854 100%)'
    : 'linear-gradient(145deg, #A2ACA6 0%, #3E4541 24%, #171B19 56%, #5D6661 86%, #282E2B 100%)';

  const sideBtnGradient = isMuted
    ? 'bg-gradient-to-b from-[#9EA4A0] via-[#515854] to-[#7C837F]'
    : 'bg-gradient-to-b from-[#7E8782] via-[#2C322F] to-[#57605B]';

  return (
    <div
      ref={outerRef}
      className="stage-3d relative h-[308px] w-full sm:h-[344px] lg:h-[372px]"
      style={{ clipPath: 'inset(-120px -120px 0px -120px)' }}
    >
      {/* Subtle studio lightbox halo behind the phone (strongest on Après, neutral on Avant) */}
      <div
        aria-hidden="true"
        data-revealed={isRevealed}
        className="motion-halo-reveal pointer-events-none absolute inset-x-0 -top-6 bottom-0"
        style={{ background: haloGradient }}
      />

      {/* Crisp floor contact shadow seated right on the row baseline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-10 bottom-0 h-11 rounded-full blur-lg transition-opacity duration-1000 sm:inset-x-16 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        } ${
          isMuted
            ? 'bg-[radial-gradient(ellipse_at_center,rgba(17,22,19,0.12)_0%,rgba(17,22,19,0)_74%)]'
            : 'bg-[radial-gradient(ellipse_at_center,rgba(6,32,16,0.2)_0%,rgba(6,32,16,0)_74%)]'
        }`}
      />

      {/* Extruded 3D half-phone emerging cleanly from the row baseline */}
      <div
        data-revealed={isRevealed}
        className="motion-phone-rise stage-3d pointer-events-none relative flex h-full w-full items-start justify-center px-3 pt-6 sm:px-5 sm:pt-8 lg:pt-9"
      >
        <div
          ref={rigRef}
          className="preserve-3d relative will-change-transform"
          style={{
            transform: `rotateX(${restRotateX}deg) rotateY(${restRotateY}deg)`,
          }}
        >
          <div
            ref={phoneRef}
            className="preserve-3d pointer-events-auto relative h-[516px] w-[266px] will-change-transform sm:h-[552px] sm:w-[290px] lg:h-[584px] lg:w-[308px]"
            style={{ transform: 'translate3d(0, 0, 18px)' }}
          >
            {/* Ambient cast shadow behind the tilted chassis */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-x-3 bottom-0 top-10 rounded-[52px] blur-xl ${
                isMuted ? 'bg-[#0C120E]/14' : 'bg-[#06120B]/22'
              }`}
              style={{ transform: 'translateZ(-46px)' }}
            />

            {/* Stacked extruded titanium frame slices creating true curved 3D thickness */}
            {slices.map((slice) => (
              <div
                key={slice.z}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[50px]"
                style={{
                  transform: `translateZ(${slice.z}px)`,
                  background: slice.bg,
                  boxShadow:
                    slice.z === -22
                      ? '0 24px 44px -14px rgba(6,16,10,0.36), inset 0 0 0 1px rgba(255,255,255,0.08)'
                      : undefined,
                }}
              />
            ))}

            {/* Machined left side buttons: Action + Volume Up + Volume Down */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -left-[3.5px] top-[86px] h-[22px] w-[4px] rounded-l-[3px] ${sideBtnGradient}`}
              style={{ transform: 'translateZ(-10px)' }}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -left-[3.5px] top-[124px] h-[42px] w-[4px] rounded-l-[3px] ${sideBtnGradient}`}
              style={{ transform: 'translateZ(-10px)' }}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -left-[3.5px] top-[176px] h-[42px] w-[4px] rounded-l-[3px] ${sideBtnGradient}`}
              style={{ transform: 'translateZ(-10px)' }}
            />

            {/* Machined right side button: Power / Side button */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-[3.5px] top-[138px] h-[58px] w-[4px] rounded-r-[3px] ${sideBtnGradient}`}
              style={{ transform: 'translateZ(-10px)' }}
            />

            {/* Chamfered outer titanium rim + deep matte black display bezel */}
            <div
              className="relative h-full w-full rounded-[50px] p-[2.5px]"
              style={{
                background: rimGradient,
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.58), inset 0 -1px 0 rgba(0,0,0,0.55), 0 20px 38px -16px rgba(5,16,10,0.42)',
              }}
            >
              {/* Antenna band micro-lines on top rim */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[76px] top-0 h-[3px] w-[6px] bg-white/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-[76px] top-0 h-[3px] w-[6px] bg-white/25"
              />

              {/* Matte obsidian glass bezel */}
              <div className="relative h-full w-full overflow-hidden rounded-[47.5px] border-[7px] border-[#0A0C0B] bg-[#0A0C0B] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]">
                {/* Active OLED display */}
                <div className="relative h-full w-full overflow-hidden rounded-[40px] bg-white">
                  {/* iOS Status Bar + Dynamic Island with realistic camera lens */}
                  <div className="relative z-10 flex items-center justify-between bg-white px-5 pt-3 pb-1.5 text-[10.5px] font-semibold text-[#111613]">
                    <span className="w-9 tabular-nums tracking-tight">9:41</span>

                    <div
                      aria-hidden="true"
                      className="flex h-[20px] w-[80px] items-center justify-end rounded-full bg-[#070808] px-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)]"
                    >
                      <span className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#131820] ring-1 ring-white/10">
                        <span
                          className={`h-1 w-1 rounded-full ${
                            isMuted ? 'bg-[#8A948E]/60' : 'bg-[#2ECC70]/75'
                          }`}
                        />
                      </span>
                    </div>

                    <div className="flex w-9 items-center justify-end gap-1" aria-hidden="true">
                      <span className="inline-flex items-end gap-[1.5px]">
                        <span className="h-[3px] w-[2px] rounded-[0.5px] bg-[#111613]" />
                        <span className="h-[5px] w-[2px] rounded-[0.5px] bg-[#111613]" />
                        <span className="h-[7px] w-[2px] rounded-[0.5px] bg-[#111613]" />
                        <span className="h-[9px] w-[2px] rounded-[0.5px] bg-[#111613]" />
                      </span>
                      <span className="inline-flex h-[9px] w-[16px] items-center rounded-[3px] border border-[#111613]/75 p-[1.5px]">
                        <span
                          className={`block h-full rounded-[1.5px] ${
                            isMuted ? 'w-[34%] bg-[#8A948E]' : 'w-[86%] bg-[#008A33]'
                          }`}
                        />
                      </span>
                    </div>
                  </div>

                  {/* Screen UI content */}
                  <div className="h-[calc(100%-38px)]">{screen}</div>

                  {/* Diagonal glass specular reflection */}
                  <div
                    aria-hidden="true"
                    className="phone-glass-sheen pointer-events-none absolute inset-0"
                  />
                  {/* Interactive pointer-tracked studio glass glare */}
                  <div
                    ref={glareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light will-change-transform"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
