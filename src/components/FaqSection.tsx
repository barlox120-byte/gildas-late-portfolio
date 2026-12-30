import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, PROFILE } from '../data/portfolioData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-[#111613]/[0.08] bg-[#F8FAF9] py-20 text-[#111613] lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#008A33]">FAQ</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111613] sm:text-4xl">
            Questions fréquentes — Social Media Manager
          </h2>
          <p className="mt-3 text-base text-[#4F5D54]">
            Tout ce que vous voulez savoir avant de collaborer.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#111613]/[0.08] border-y border-[#111613]/[0.08]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-semibold text-[#111613] transition-colors hover:text-[#008A33] sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#008A33]/25 bg-[#008A33]/10 text-[#008A33]'
                          : 'border-[#111613]/12 bg-white text-[#4F5D54]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-12 text-base leading-relaxed text-[#4F5D54]"
                  >
                    <p>{item.answer}</p>
                    {item.hasWhatsAppLink && (
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#008A33] transition-colors hover:text-[#00732A]"
                      >
                        Écrire sur WhatsApp
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
