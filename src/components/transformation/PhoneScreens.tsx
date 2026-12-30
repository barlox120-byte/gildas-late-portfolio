import { type CSSProperties, useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  CheckCheck,
  Heart,
  LayoutGrid,
  MessageCircle,
  Search,
  Share2,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export function BeforePhoneScreen({ isRevealed = true }: { isRevealed?: boolean }) {
  return (
    <div className="flex h-full flex-col bg-[#F5F6F5] text-[#3F4641]">
      {/* Muted unbranded profile header */}
      <div
        className="motion-row-reveal flex items-center justify-between border-b border-[#111613]/[0.06] px-4 pt-2.5 pb-3"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '280ms' } as React.CSSProperties}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-[#DCE0DD] font-display text-[10.5px] font-bold text-[#6E7671]">
            VM
          </div>
          <div className="leading-tight">
            <p className="font-display text-[11.5px] font-bold text-[#49514C]">
              Votre marque
            </p>
            <p className="text-[9px] text-[#8A928D]">Page sans ligne claire</p>
          </div>
        </div>
        <span className="text-[9px] font-semibold tracking-wide text-[#8A928D]">
          Avant
        </span>
      </div>

      {/* Flat muted metrics row */}
      <div className="grid grid-cols-3 gap-1.5 px-3.5 pt-3">
        {[
          { value: '48', label: 'Abonnés', delay: '360ms' },
          { value: '12', label: 'Vues / post', delay: '420ms' },
          { value: '0', label: 'Demande', delay: '480ms' },
        ].map((metric) => (
          <div
            key={metric.label}
            className="motion-row-reveal rounded-xl border border-[#111613]/[0.06] bg-white/75 px-2.5 py-2"
            data-revealed={isRevealed}
            style={{ '--reveal-delay': metric.delay } as React.CSSProperties}
          >
            <p className="font-display text-[13px] font-bold tabular-nums leading-none text-[#5B645E]">
              {metric.value}
            </p>
            <p className="mt-1 text-[8.5px] leading-tight text-[#8A928D]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* Sparse improvised post card */}
      <div
        className="motion-row-reveal mx-3.5 mt-3 rounded-xl border border-dashed border-[#C2C8C4] bg-white/65 p-3"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '520ms' } as React.CSSProperties}
      >
        <div className="flex items-center justify-between text-[8.5px] text-[#8A928D]">
          <span>Il y a 3 semaines</span>
          <span className="font-medium text-[#7A827D]">Post improvisé</span>
        </div>
        <p className="mt-2 font-display text-[10.5px] font-semibold leading-snug text-[#4E5651]">
          « On relance bientôt nos services… »
        </p>
        <div className="mt-2.5 space-y-1.5" aria-hidden="true">
          <div className="h-1.5 w-full rounded bg-[#DFE3E0]" />
          <div className="h-1.5 w-3/4 rounded bg-[#E6EAE7]" />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[#111613]/[0.06] pt-2 text-[8.5px] text-[#8A928D]">
          <span>2 j’aime</span>
          <span>0 commentaire</span>
          <span>0 partage</span>
        </div>
      </div>

      {/* Flat stagnant reach line */}
      <div
        className="motion-row-reveal mx-3.5 mt-2.5 rounded-xl border border-[#111613]/[0.06] bg-white/60 px-3 py-2.5"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '600ms' } as React.CSSProperties}
      >
        <div className="flex items-center justify-between text-[8.5px]">
          <span className="font-medium text-[#6B736E]">Portée organique</span>
          <span className="text-[#8A928D]">Stagnante</span>
        </div>
        <svg viewBox="0 0 180 24" className="mt-1.5 h-6 w-full" aria-hidden="true">
          <path
            d="M0 10 L30 13 L60 11 L90 16 L120 15 L150 18 L180 17"
            fill="none"
            stroke="#9DA6A0"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            strokeLinecap="round"
            className={`transition-opacity duration-700 delay-500 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}
          />
        </svg>
      </div>
    </div>
  );
}

export function StrategyPhoneScreen() {
  return (
    <div className="flex h-full flex-col bg-white text-[#111613]">
      <div className="flex items-center justify-between px-4 pt-2 pb-3">
        <div className="flex items-center gap-2">
          <img
            src={PROFILE.portraitCostume}
            alt="Gildas LATE"
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full border border-[#008A33]/30 object-cover object-top"
          />
          <div className="leading-tight">
            <p className="font-display text-[11px] font-bold text-[#111613]">
              Gildas LATE
            </p>
            <p className="text-[9px] text-[#5C665F]">Stratégie digitale</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[#111613]">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F2F6F3]">
            <Search className="h-3 w-3" aria-hidden="true" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111613] text-white">
            <LayoutGrid className="h-3 w-3 text-[#2ECC70]" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 px-3.5">
        <div className="rounded-xl bg-[#F3FAF5] p-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#008A33] text-white">
            <TrendingUp className="h-2.5 w-2.5" aria-hidden="true" />
          </span>
          <p className="mt-1.5 font-display text-[12px] font-bold tabular-nums leading-none text-[#111613]">
            +500
          </p>
          <p className="mt-0.5 text-[8.5px] leading-tight text-[#4D5A52]">
            Abonnés / 2 mois
          </p>
        </div>
        <div className="rounded-xl bg-[#111613] p-2 text-white">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2ECC70] text-[#0A0B0A]">
            <BarChart3 className="h-2.5 w-2.5" aria-hidden="true" />
          </span>
          <p className="mt-1.5 font-display text-[12px] font-bold tabular-nums leading-none text-white">
            2 canaux
          </p>
          <p className="mt-0.5 text-[8.5px] leading-tight text-[#B8C4BC]">
            FB &amp; LinkedIn
          </p>
        </div>
        <div className="rounded-xl bg-[#F4F5F4] p-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#111613] text-white">
            <Users className="h-2.5 w-2.5" aria-hidden="true" />
          </span>
          <p className="mt-1.5 font-display text-[12px] font-bold tabular-nums leading-none text-[#111613]">
            +15
          </p>
          <p className="mt-0.5 text-[8.5px] leading-tight text-[#4D5A52]">
            Marques guidées
          </p>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between px-4">
        <p className="font-display text-[11px] font-bold text-[#111613]">
          Plan de visibilité
        </p>
        <span className="text-[9px] font-semibold text-[#008A33]">
          Avant → Après
        </span>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2 px-3.5 pb-4">
        <div className="flex flex-col justify-between overflow-hidden rounded-xl bg-[#111613] p-2.5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-semibold tracking-wider text-[#9DA49F]">
              Avant
            </span>
            <span className="text-[8px] tabular-nums text-[#7C857F]">01</span>
          </div>
          <div className="mt-4">
            <p className="font-display text-[11px] font-bold leading-snug text-white">
              Message flou
            </p>
            <p className="mt-1 text-[8.5px] leading-snug text-[#9DA49F]">
              Posts isolés sans direction éditoriale
            </p>
          </div>
          <div className="mt-3 h-7 w-full rounded-lg bg-white/[0.08] px-2 py-1.5 text-[8px] font-medium text-[#C2C8C4]">
            Audience passive
          </div>
        </div>

        <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-[#008A33] p-2.5 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-[#2ECC70]/45 blur-xl"
          />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[8px] font-semibold tracking-wider text-[#D8FFE6]">
              Après
            </span>
            <span className="text-[8px] tabular-nums text-[#D8FFE6]">01</span>
          </div>
          <div className="relative z-10 mt-4">
            <p className="font-display text-[11px] font-bold leading-snug text-white">
              Cap lisible
            </p>
            <p className="mt-1 text-[8.5px] leading-snug text-[#E6FFF0]">
              Vitrine crédible dès le 1er regard
            </p>
          </div>
          <div className="relative z-10 mt-3 flex h-7 w-full items-center justify-between rounded-lg bg-[#111613] px-2 text-[8px] font-semibold text-white">
            <span>Stratégie active</span>
            <ArrowUpRight className="h-2.5 w-2.5 text-[#2ECC70]" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mx-3.5 mt-auto rounded-t-xl border border-b-0 border-[#111613]/[0.08] bg-[#F6FAF7] p-3">
        <div className="flex items-center justify-between text-[9px]">
          <span className="font-semibold text-[#111613]">Portée organique</span>
          <span className="font-bold tabular-nums text-[#008A33]">+140%</span>
        </div>
        <svg viewBox="0 0 180 34" className="mt-1.5 h-8 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="smm-curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2ECC70" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2ECC70" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 30 L28 26 L56 27 L84 19 L116 15 L146 9 L180 4 L180 34 L0 34 Z"
            fill="url(#smm-curve-fill)"
          />
          <path
            d="M0 30 L28 26 L56 27 L84 19 L116 15 L146 9 L180 4"
            fill="none"
            stroke="#008A33"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function ResultsPhoneScreen({ isRevealed = true }: { isRevealed?: boolean }) {
  return (
    <div className="flex h-full flex-col bg-white text-[#111613]">
      {/* Verified brand profile header (brand-free mirror of BeforePhoneScreen) */}
      <div
        className="motion-row-reveal flex items-center justify-between border-b border-[#111613]/[0.06] px-4 pt-2.5 pb-3"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '260ms' } as CSSProperties}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full bg-[#008A33] font-display text-[10.5px] font-bold text-white ring-2 ring-[#2ECC70]/40">
            VM
          </div>
          <div className="leading-tight">
            <p className="flex items-center gap-1 font-display text-[11.5px] font-bold text-[#111613]">
              <span>Votre marque</span>
              <BadgeCheck
                className="h-3.5 w-3.5 shrink-0 fill-[#008A33] text-white"
                aria-hidden="true"
              />
            </p>
            <p className="text-[9px] font-medium text-[#008A33]">
              Stratégie claire
            </p>
          </div>
        </div>
        <span className="shrink-0 text-[9px] font-semibold tracking-wide text-[#008A33]">
          Après
        </span>
      </div>

      {/* Thriving profile metrics row (exact mirror of 48 / 12 / 0 in Avant) */}
      <div className="grid grid-cols-3 gap-1.5 px-3.5 pt-3">
        <div
          className="motion-row-reveal rounded-xl border border-[#008A33]/18 bg-[#EEF9F2] px-2.5 py-2"
          data-revealed={isRevealed}
          style={{ '--reveal-delay': '340ms' } as CSSProperties}
        >
          <p className="font-display text-[13px] font-bold tabular-nums leading-none text-[#008A33]">
            1 800+
          </p>
          <p className="mt-1 text-[8.5px] leading-tight text-[#3E5245]">
            Abonnés
          </p>
        </div>
        <div
          className="motion-row-reveal rounded-xl bg-[#111613] px-2.5 py-2 text-white"
          data-revealed={isRevealed}
          style={{ '--reveal-delay': '410ms' } as CSSProperties}
        >
          <p className="font-display text-[13px] font-bold tabular-nums leading-none text-[#2ECC70]">
            600K+
          </p>
          <p className="mt-1 text-[8.5px] leading-tight text-[#B5C4BA]">
            Vues
          </p>
        </div>
        <div
          className="motion-row-reveal rounded-xl border border-[#008A33]/18 bg-[#EEF9F2] px-2.5 py-2"
          data-revealed={isRevealed}
          style={{ '--reveal-delay': '480ms' } as CSSProperties}
        >
          <p className="font-display text-[13px] font-bold tabular-nums leading-none text-[#008A33]">
            +700
          </p>
          <p className="mt-1 text-[8.5px] leading-tight text-[#3E5245]">
            Inscrits
          </p>
        </div>
      </div>

      {/* High-performing featured post card with subtle one-shot sheen sweep */}
      <div
        className="motion-row-reveal relative mx-3.5 mt-3 overflow-hidden rounded-xl border border-[#008A33]/22 bg-white p-3 shadow-[0_12px_26px_-16px_rgba(0,138,51,0.34)]"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '520ms' } as CSSProperties}
      >
        {isRevealed && (
          <div
            aria-hidden="true"
            className="motion-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#2ECC70]/16 to-transparent"
          />
        )}
        <div className="relative z-10 flex items-center justify-between text-[8.5px]">
          <span className="text-[#5B665F]">Post épinglé</span>
          <span className="font-semibold text-[#008A33]">
            Objectif atteint
          </span>
        </div>
        <p className="relative z-10 mt-2 font-display text-[10.5px] font-semibold leading-snug text-[#111613]">
          « Une ligne éditoriale claire qui attire, engage et convertit. »
        </p>
        <div className="relative z-10 mt-2.5 space-y-1.5" aria-hidden="true">
          <div className="h-1.5 w-full rounded bg-[#D7F0DF]" />
          <div className="h-1.5 w-4/5 rounded bg-[#E8F6EC]" />
        </div>
        <div className="relative z-10 mt-3 flex items-center justify-between border-t border-[#111613]/[0.07] pt-2 text-[8.5px] font-semibold text-[#008A33]">
          <span className="inline-flex items-center gap-1">
            <Heart className="h-2.5 w-2.5 fill-[#008A33] text-[#008A33]" aria-hidden="true" />
            <span>Forte portée</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[#3B4640]">
            <MessageCircle className="h-2.5 w-2.5 text-[#008A33]" aria-hidden="true" />
            <span>Organique</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[#3B4640]">
            <Share2 className="h-2.5 w-2.5 text-[#008A33]" aria-hidden="true" />
            <span>Sold out</span>
          </span>
        </div>
      </div>

      {/* Rising organic reach curve with live stroke draw-in & peak anchor pop */}
      <div
        className="motion-row-reveal mx-3.5 mt-2.5 rounded-xl border border-[#008A33]/15 bg-[#F4FBF6] px-3 py-2.5"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '580ms' } as CSSProperties}
      >
        <div className="flex items-center justify-between text-[8.5px]">
          <span className="font-semibold text-[#111613]">Portée organique</span>
          <span className="font-bold text-[#008A33]">Croissance forte</span>
        </div>
        <svg viewBox="0 0 184 26" className="mt-1.5 h-6.5 w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="apres-curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2ECC70" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#2ECC70" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 22 L28 19 L56 18 L84 13 L116 10 L146 6 L176 4 L176 26 L0 26 Z"
            fill="url(#apres-curve-fill)"
            className="motion-curve-fill"
            data-revealed={isRevealed}
          />
          <path
            d="M0 22 L28 19 L56 18 L84 13 L116 10 L146 6 L176 4"
            fill="none"
            stroke="#008A33"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="motion-curve-stroke"
            data-revealed={isRevealed}
          />
          <circle
            cx="176"
            cy="4"
            r="3.2"
            fill="#008A33"
            stroke="#ffffff"
            strokeWidth="1.5"
            className="motion-curve-dot"
            data-revealed={isRevealed}
          />
        </svg>
      </div>
    </div>
  );
}

const COMMUNITY_THREADS = [
  {
    id: 'demandes',
    name: 'Demandes entrantes',
    initials: 'DM',
    meta: 'Réponse rapide · Organique',
    snippet: 'Devis envoyé, échange confirmé',
    dark: true,
  },
  {
    id: 'commentaires',
    name: 'Commentaires actifs',
    initials: 'CO',
    meta: 'Questions & retours',
    snippet: 'Audience engagée sous chaque post',
    green: true,
  },
  {
    id: 'messages',
    name: 'Messages privés',
    initials: 'MP',
    meta: 'FB & LinkedIn · Actif',
    snippet: 'Nouveaux prospects qualifiés',
  },
  {
    id: 'inscriptions',
    name: 'Inscriptions & RDV',
    initials: 'IR',
    meta: 'Objectif conversion',
    snippet: 'Places réservées en continu',
  },
];

export function CommunityPhoneScreen({ isRevealed = true }: { isRevealed?: boolean }) {
  const [selectedId, setSelectedId] = useState<string>('demandes');

  return (
    <div className="flex h-full flex-col bg-white text-[#111613]">
      <div
        className="motion-row-reveal flex items-center justify-between border-b border-[#111613]/[0.06] px-4 pt-2.5 pb-3"
        data-revealed={isRevealed}
        style={{ '--reveal-delay': '260ms' } as CSSProperties}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full bg-[#008A33] font-display text-[10.5px] font-bold text-white ring-2 ring-[#2ECC70]/40">
            VM
          </div>
          <div className="leading-tight">
            <p className="font-display text-[11.5px] font-bold text-[#111613]">
              Communauté
            </p>
            <p className="text-[9px] font-medium text-[#008A33]">4 échanges actifs</p>
          </div>
        </div>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111613] text-white">
          <MessageCircle className="h-3.5 w-3.5 text-[#2ECC70]" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-[#111613]/[0.06] px-3 pt-1 pb-3">
        {COMMUNITY_THREADS.map((item, idx) => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              data-revealed={isRevealed}
              style={{ '--reveal-delay': `${340 + idx * 75}ms` } as CSSProperties}
              className={`motion-row-reveal flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-colors duration-300 ${
                isSelected ? 'bg-[#EEF9F2]' : 'hover:bg-[#F7F9F7]'
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[10px] font-bold transition-transform duration-300 ${
                  isSelected ? 'scale-105' : 'scale-100'
                } ${
                  item.green
                    ? 'bg-[#008A33] text-white'
                    : item.dark
                      ? 'bg-[#111613] text-[#2ECC70]'
                      : 'bg-[#EEF1EF] text-[#111613]'
                }`}
              >
                {item.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[11px] font-bold text-[#111613]">
                  {item.name}
                </p>
                <p className="truncate text-[8.5px] text-[#556159]">
                  {item.meta}
                </p>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isSelected ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <p className="overflow-hidden pt-0.5 truncate text-[8.5px] font-medium text-[#008A33]">
                    {item.snippet}
                  </p>
                </div>
              </div>
              <CheckCheck
                className={`h-3.5 w-3.5 shrink-0 transition-all duration-300 ${
                  isSelected ? 'scale-110 text-[#008A33]' : 'scale-95 text-[#A0A8A3]'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
