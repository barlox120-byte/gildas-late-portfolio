import { ArrowRight, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'À propos', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="relative bg-[#F8FAF9] pt-24 text-[#F4F5F3] lg:pt-32">
      {/* Rounded-top dark charcoal footer surface (#141A16 matched seamlessly to mascot artwork) */}
      <div className="relative rounded-t-[36px] bg-[#141A16] sm:rounded-t-[44px]">
        <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-10 lg:pb-12">
          {/* Top Overlapping Split Row: Vibrant Emerald CTA Card + Bursting Mascot */}
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Overlapping Vibrant Emerald CTA Card breaking above the top edge */}
            <div className="relative z-20 -mt-16 rounded-[28px] bg-[#2ECC70] p-8 text-[#0B160F] shadow-[0_28px_60px_-22px_rgba(0,0,0,0.55)] sm:-mt-20 sm:p-11 lg:col-span-7 lg:-mt-24 lg:p-14">
              <h2 className="font-serif-editorial text-4xl font-normal leading-[1.06] tracking-tight text-[#0B160F] sm:text-5xl lg:text-[3.35rem]">
                Commençons ensemble.
              </h2>

              <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-[#102418] sm:text-base">
                Parlons de vos objectifs et donnons à votre marque une présence
                visible, crédible et inoubliable.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center gap-2.5 whitespace-nowrap rounded-full bg-[#111613] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-black"
                >
                  Discutons sur WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Pop-Art Emerald Mascot bursting out seamlessly on #141A16 */}
            <div className="relative z-10 mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[400px] lg:col-span-5 lg:-mb-12 lg:max-w-none lg:justify-end">
              <img
                src="/src/assets/images/footer_mascot_emerald.webp"
                alt=""
                aria-hidden="true"
                width={760}
                height={624}
                loading="lazy"
                decoding="async"
                className="pointer-events-none h-auto w-full max-w-[420px] select-none object-contain"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 92% 90% at 50% 50%, black 76%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 92% 90% at 50% 50%, black 76%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* Left-Aligned Brand Mark, Links & Crisp White Social Tiles */}
          <div className="relative z-20 mt-6 flex flex-col items-start gap-7 lg:mt-4">
            <a
              href="#top"
              aria-label="Retour en haut — Gildas LATE"
              className="inline-flex items-center gap-3 text-white transition-opacity hover:opacity-85"
            >
              <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl border border-[#2ECC70]/35 bg-[#2ECC70]/15 text-sm font-bold tracking-tight text-[#2ECC70]">
                GL
              </span>
              <span className="font-serif-editorial text-xl italic tracking-tight text-[#F4F5F3]">
                {PROFILE.shortName}
              </span>
            </a>

            <nav
              aria-label="Liens de pied de page"
              className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-[#C5CEC8]"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#2ECC70]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Crisp white square social icon tiles matching reference */}
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn de Gildas LATE"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#141A16] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2ECC70] hover:text-[#0B160F]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.23 8.22 13.24 9.24 12.76 10.01V8.5H9.39C9.44 9.48 9.39 19.5 9.39 19.5H12.76V13.36C12.76 13.02 12.79 12.69 12.89 12.45C13.16 11.78 13.78 11.09 14.82 11.09C16.17 11.09 16.71 12.12 16.71 13.63V19.5H20.44V13.02Z" />
                </svg>
              </a>

              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil Facebook de Gildas LATE"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#141A16] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2ECC70] hover:text-[#0B160F]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V6.65c0-1.05.29-1.73 1.76-1.73Z" />
                </svg>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter Gildas LATE sur WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#141A16] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2ECC70] hover:text-[#0B160F]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#9AA49D] sm:flex-row sm:items-center">
            <p>
              © 2026 {PROFILE.shortName} — {PROFILE.title}
            </p>
            <p className="tabular-nums">
              {PROFILE.location} · {PROFILE.phoneDisplay}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
