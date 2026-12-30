import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SpiderButton from './originkit/ui/spider-button';
import PlushTile from './originkit/ui/plush-tile';

const GL_MONOGRAM_ARTWORK = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#008A33"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, system-ui, -apple-system, sans-serif" font-weight="800" font-size="128" letter-spacing="-6">GL</text></svg>'
)}`;

const NAV_LINKS = [
  { label: 'Accueil', href: '#top' },
  { label: 'À propos', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3.5 z-40 px-4 sm:top-4 sm:px-6">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-6 rounded-2xl border border-black/[0.06] bg-white/94 px-4 pl-4 shadow-[0_12px_38px_rgba(10,18,13,0.09)] backdrop-blur-md sm:px-6">
        {/* Zone 1: Monogram + serif italic wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 text-[#111613] transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="relative flex h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-[0_6px_16px_rgba(0,95,35,0.28)]"
          >
            <PlushTile
              image={GL_MONOGRAM_ARTWORK}
              background="#006E28"
              furColor="#008A33"
              scale={115}
              radius={38}
              puff={5}
              breeze={2}
              artwork={{ fit: 'cover', size: 100, offsetY: 0 }}
              fur={{ density: 10, length: 7, lift: 5, frizz: 5, flow: 'art' }}
              entrance={{ animate: false }}
              response={{ reach: 6, strength: 6, parallax: 5 }}
              advanced={{
                hairWidth: 1.45,
                undercoat: 82,
                rimShare: 26,
                emboss: 65,
                keyFalloff: 32,
                lightHeight: 55,
                shadow: 25,
                glow: 65,
                bounce: 48,
              }}
            />
          </span>
          <span className="font-serif-editorial text-2xl italic tracking-tight">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Zone 2: Clean centered single-line links */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-2 md:flex"
        >
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative whitespace-nowrap shrink-0 rounded-xl px-4 py-2.5 text-[15.5px] font-semibold transition-colors duration-200 ${
                index === 0
                  ? 'bg-[#E9F7EF] text-[#116C3A] after:absolute after:inset-x-4 after:bottom-1.5 after:h-[2px] after:rounded-full after:bg-[#18A558]'
                  : 'text-[#2B332E] hover:bg-black/[0.04] hover:text-[#111613]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Originkit SpiderButton CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative hidden sm:flex sm:items-center">
            <SpiderButton
              label="Me contacter →"
              size={48}
              background="transparent"
              suitColor="#008A33"
              webColor="#FFFFFF"
              textColor="#FFFFFF"
              cursor="native"
              cobwebs
              strands={6}
              reach={95}
              font={{
                fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '-0.01em',
                lineHeight: 1,
              }}
              advanced={{
                sense: 145,
                release: 125,
                cobwebSize: 18,
                shadow: 20,
                shine: '#E8FFF0',
              }}
              style={{
                minWidth: 0,
                minHeight: 0,
                width: 'auto',
                height: 'auto',
                padding: '22px 24px',
                margin: '-22px -24px',
                overflow: 'visible',
              }}
              onClick={() => {
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 text-[#111613] transition-colors hover:bg-black/5 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="mx-auto mt-2 max-w-[1280px] rounded-2xl border border-black/[0.08] bg-white/95 p-4 shadow-xl backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center rounded-xl px-3.5 text-base font-medium text-[#1C241F] transition-colors hover:bg-[#E9F7EF] hover:text-[#116C3A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#008A33] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00752B]"
            >
              Me contacter
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
