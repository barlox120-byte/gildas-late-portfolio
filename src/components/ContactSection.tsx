import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Send,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  CONTACT_SERVICES,
  PROFILE,
  type ContactService,
} from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  formatContactMessage,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolio';
import { useMotionReveal } from '../hooks/useMotionReveal';
import { ShowcaseCard3D } from './transformation/ShowcaseCard3D';

interface ContactSectionProps {
  selectedService: ContactService;
  onServiceChange: (service: ContactService) => void;
}

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    messageText: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const bannerRef = useRef<HTMLDivElement | null>(null);
  const bannerRevealed = useMotionReveal(bannerRef, { threshold: 0.14 });

  useEffect(() => {
    setSubmittedPayload(null);
  }, [selectedService]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input: ContactFormInput = {
      name,
      contact,
      service: selectedService,
      message,
    };

    const validation = validateContactForm(input);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedPayload(null);
      return;
    }

    setErrors({});
    const formatted = formatContactMessage(input);
    const whatsappUrl = buildWhatsAppUrl(PROFILE.phone, formatted);
    setSubmittedPayload({ messageText: formatted, whatsappUrl });
  };

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-x-clip border-t border-[#111613]/[0.08] bg-[#F8FAF9] pt-28 pb-20 text-[#111613] lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Signature Dark Rounded CTA Banner with Breaking-Out Phone & Business Card (reference design) */}
        <div
          ref={bannerRef}
          className="relative rounded-[32px] bg-[#141715] text-[#F4F5F3] shadow-[0_32px_70px_-28px_rgba(10,18,13,0.42)]"
        >
          {/* Ambient emerald glow inside the dark card (clipped cleanly to card radius) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(52% 85% at 78% 46%, rgba(46, 204, 112, 0.24) 0%, rgba(16, 62, 38, 0.22) 48%, rgba(20, 23, 21, 0) 78%)',
              }}
            />
          </div>

          <div className="relative z-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-4">
            {/* Left Copy & Primary CTA */}
            <div className="flex flex-col justify-center p-8 sm:p-11 lg:col-span-6 lg:py-16 lg:pl-14 lg:pr-8">
              <p
                data-revealed={bannerRevealed}
                className="motion-row-reveal text-sm font-semibold text-[#2ECC70]"
                style={{ '--reveal-delay': '40ms' } as React.CSSProperties}
              >
                Passons à l’action
              </p>

              <h2
                data-revealed={bannerRevealed}
                className="motion-title-reveal font-display mt-3 text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
                style={{ '--reveal-delay': '110ms' } as React.CSSProperties}
              >
                Prêt à transformer votre présence en ligne ?
              </h2>

              <p
                data-revealed={bannerRevealed}
                className="motion-row-reveal mt-4 max-w-md text-[0.98rem] leading-relaxed text-[#B2B9B4]"
                style={{ '--reveal-delay': '190ms' } as React.CSSProperties}
              >
                Parlons de vos objectifs et construisons une stratégie Social
                Media claire qui génère visibilité, crédibilité et résultats.
              </p>

              <div
                data-revealed={bannerRevealed}
                className="motion-row-reveal mt-8 flex flex-wrap items-center gap-4"
                style={{ '--reveal-delay': '260ms' } as React.CSSProperties}
              >
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#111613] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2ECC70] hover:text-[#07140C]"
                >
                  Démarrer sur WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact-form"
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-medium text-[#C3C9C4] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#2ECC70] hover:decoration-[#2ECC70]"
                >
                  Ou via le formulaire
                </a>
              </div>

              <p
                data-revealed={bannerRevealed}
                className="motion-row-reveal mt-6 text-xs font-medium tabular-nums text-[#8F9892]"
                style={{ '--reveal-delay': '320ms' } as React.CSSProperties}
              >
                {PROFILE.phoneDisplay} · {PROFILE.location}
              </p>
            </div>

            {/* Right Visual Stage: Real Machined 3D Titanium Phone Breaking Out Top + Floating Metric Cards */}
            <div className="relative flex min-h-[340px] items-end justify-center px-4 sm:min-h-[372px] lg:col-span-6 lg:min-h-[390px] lg:justify-center lg:pr-8">
              <div className="relative flex h-full w-full max-w-[440px] items-end justify-center lg:-mt-20">
                {/* Real Extruded 3D Titanium iPhone (11 depth slices, side buttons, Dynamic Island, interactive tilt & glass glare) */}
                <div className="relative z-10 w-full sm:translate-x-2 lg:translate-x-4">
                  <ShowcaseCard3D
                    variant="active"
                    restRotateY={-19}
                    restRotateX={6}
                    isRevealed={bannerRevealed}
                    screen={
                      <div
                        aria-hidden="true"
                        className="flex h-full flex-col bg-white px-4 pt-2.5 pb-4 text-[#111613]"
                      >
                        {/* Greeting Header */}
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-medium text-[#6B766F]">
                              Tableau de croissance
                            </p>
                            <p className="font-display text-xs font-bold leading-tight text-[#111613]">
                              {PROFILE.shortName}
                            </p>
                          </div>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#008A33] font-display text-[10px] font-bold text-white shadow-sm">
                            GL
                          </span>
                        </div>

                        {/* Highlight Reach Card */}
                        <div className="mt-3.5 rounded-2xl border border-[#111613]/[0.07] bg-[#F4F9F6] p-3">
                          <p className="text-[10px] font-medium text-[#4F5D54]">
                            Portée organique cumulée
                          </p>
                          <p className="font-display mt-0.5 text-[1.4rem] font-bold leading-none tabular-nums text-[#111613]">
                            600 000+
                          </p>
                          <p className="mt-1 text-[10px] font-semibold text-[#008A33]">
                            vues générées
                          </p>
                        </div>

                        {/* Crisp Growth Curve */}
                        <div className="mt-3 rounded-2xl border border-[#111613]/[0.07] bg-white p-3 shadow-[0_6px_18px_-12px_rgba(10,18,13,0.16)]">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-[#111613]">
                              Croissance
                            </span>
                            <span className="text-[9px] font-medium text-[#008A33]">
                              Facebook · LinkedIn
                            </span>
                          </div>
                          <svg
                            viewBox="0 0 180 74"
                            fill="none"
                            className="mt-2 h-[66px] w-full"
                          >
                            <defs>
                              <linearGradient
                                id="cta-phone-area"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                              >
                                <stop offset="0%" stopColor="#2ECC70" stopOpacity="0.34" />
                                <stop offset="100%" stopColor="#2ECC70" stopOpacity="0.02" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M4,62 C28,58 44,44 68,46 C92,48 106,24 132,26 C152,27 164,14 176,10 L176,72 L4,72 Z"
                              fill="url(#cta-phone-area)"
                            />
                            <path
                              d="M4,62 C28,58 44,44 68,46 C92,48 106,24 132,26 C152,27 164,14 176,10"
                              stroke="#008A33"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <circle cx="176" cy="10" r="3.5" fill="#008A33" />
                          </svg>
                        </div>

                        {/* Secondary Real Stat Row */}
                        <div className="mt-3 flex items-center justify-between rounded-xl border border-[#111613]/[0.06] bg-[#F8FAF9] px-3 py-2">
                          <span className="text-[10px] font-medium text-[#4F5D54]">
                            Marques accompagnées
                          </span>
                          <span className="font-display text-xs font-bold tabular-nums text-[#008A33]">
                            +15
                          </span>
                        </div>
                      </div>
                    }
                  />
                </div>

                {/* Overlapping Floating Metric Card 1 (upper left, floating in front of 3D phone) */}
                <div
                  aria-hidden="true"
                  data-revealed={bannerRevealed}
                  style={{ '--reveal-delay': '340ms' } as React.CSSProperties}
                  className="motion-row-reveal float-layer-a pointer-events-none absolute left-0 top-[96px] z-30 w-[148px] rounded-2xl border border-[#111613]/[0.08] bg-white p-3.5 text-[#111613] shadow-[0_22px_48px_-14px_rgba(0,0,0,0.45)] sm:left-2 sm:top-[112px] sm:w-[164px] lg:left-0 lg:top-[132px]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#008A33]">
                    <TrendingUp className="h-4 w-4" strokeWidth={2.1} />
                  </span>
                  <p className="mt-2 text-[10px] font-medium text-[#5A665F]">
                    Inscriptions générées
                  </p>
                  <p className="font-display text-lg font-bold leading-tight tabular-nums text-[#111613]">
                    +700
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-[#008A33]">
                    en organique
                  </p>
                </div>

                {/* Overlapping Floating Metric Card 2 (lower left) */}
                <div
                  aria-hidden="true"
                  data-revealed={bannerRevealed}
                  style={{ '--reveal-delay': '440ms' } as React.CSSProperties}
                  className="motion-row-reveal float-layer-b pointer-events-none absolute bottom-8 left-2 z-20 flex w-[146px] items-center gap-2.5 rounded-2xl border border-[#111613]/[0.08] bg-white px-3 py-2.5 text-[#111613] shadow-[0_20px_42px_-14px_rgba(0,0,0,0.42)] sm:left-6 sm:w-[160px] lg:bottom-10 lg:left-4"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9F7EF] text-[#008A33]">
                    <Users className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold leading-none tabular-nums text-[#111613]">
                      +20
                    </p>
                    <p className="mt-1 truncate text-[10px] font-medium text-[#5A665F]">
                      Clients satisfaits
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Light Contact Form Section directly below the CTA Banner */}
        <div
          id="contact-form"
          className="mt-14 scroll-mt-28 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14"
        >
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <p className="text-sm font-semibold text-[#008A33]">Formulaire</p>
              <h3 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-[#111613] sm:text-3xl">
                Décrivez votre projet
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4F5D54] sm:text-[0.95rem]">
                Remplissez ce court message pour préparer votre prise de contact
                directement vers WhatsApp.
              </p>

              <div className="mt-6 space-y-2 text-sm text-[#4F5D54]">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 font-semibold text-[#008A33] transition-colors hover:text-[#00732A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Réponse rapide sur WhatsApp
                </a>
                <p className="tabular-nums text-[#5A665F]">
                  {PROFILE.phoneDisplay} · {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-6 border-t border-[#111613]/[0.08] pt-5 text-sm font-medium">
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4F5D54] transition-colors hover:text-[#008A33]"
              >
                Facebook
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4F5D54] transition-colors hover:text-[#008A33]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-[24px] border border-[#111613]/[0.08] bg-white p-7 shadow-[0_18px_46px_-26px_rgba(10,18,13,0.14)] sm:p-9 lg:col-span-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#111613]">
                  De quel accompagnement avez-vous besoin ?
                </p>
                <div
                  role="group"
                  aria-label="Type de service"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {CONTACT_SERVICES.map((service) => {
                    const active = selectedService === service;
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onServiceChange(service)}
                        className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                          active
                            ? 'border-[#008A33] bg-[#008A33] text-white'
                            : 'border-[#111613]/12 bg-[#F8FAF9] text-[#4F5D54] hover:border-[#008A33]/40 hover:text-[#111613]'
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
                {errors.service && (
                  <p role="alert" className="mt-2 text-xs text-rose-600">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#111613]"
                  >
                    Nom complet
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex. : Aminata K."
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#111613]/12 bg-[#F8FAF9] px-4 py-2.5 text-sm text-[#111613] placeholder-[#7C8780] transition-colors focus:border-[#008A33] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-channel"
                    className="block text-sm font-semibold text-[#111613]"
                  >
                    WhatsApp ou email
                  </label>
                  <input
                    id="contact-channel"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Ex. : +229 01 97 00 00 00"
                    aria-invalid={Boolean(errors.contact)}
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#111613]/12 bg-[#F8FAF9] px-4 py-2.5 text-sm text-[#111613] placeholder-[#7C8780] transition-colors focus:border-[#008A33] focus:bg-white focus:outline-none"
                  />
                  {errors.contact && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#111613]"
                >
                  Parlez-moi de votre projet
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Vos objectifs, vos réseaux actuels, vos délais..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full rounded-xl border border-[#111613]/12 bg-[#F8FAF9] px-4 py-3 text-sm text-[#111613] placeholder-[#7C8780] transition-colors focus:border-[#008A33] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#008A33] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(0,138,51,0.45)] transition-colors hover:bg-[#00732A] sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Envoyer le message
              </button>

              {submittedPayload && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#008A33]/30 bg-[#E9F7EF]/60 p-5"
                >
                  <p className="text-sm font-semibold text-[#008A33]">
                    Votre message est prêt à être envoyé à Gildas LATE.
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#3E4A43]">
                    {submittedPayload.messageText}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedPayload.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#008A33] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#00732A]"
                    >
                      Ouvrir dans WhatsApp
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#111613]/15 bg-white px-5 py-2 text-sm font-medium text-[#111613] transition-colors hover:border-[#008A33] hover:text-[#008A33]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#008A33]" aria-hidden="true" />
                          Message copié
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copier le message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
