import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0A120D]/60 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="project-modal-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-[#111613]/[0.08] bg-white text-[#111613] shadow-[0_32px_90px_-20px_rgba(10,18,13,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative flex h-56 items-center justify-center sm:h-64"
          style={{ backgroundColor: project.logoSurface }}
        >
          <img
            src={project.logo}
            alt={project.logoAlt}
            referrerPolicy="no-referrer"
            className={`h-full w-full ${
              project.logoFit === 'cover' ? 'object-cover object-center' : 'object-contain'
            } ${project.logoPadding ?? ''}`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’étude de cas"
            className="absolute right-4 top-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white/92 text-[#111613] shadow-md backdrop-blur-sm transition-colors hover:bg-[#008A33] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5A665F]">
            <span className="font-semibold text-[#008A33]">{project.category}</span>
            <span aria-hidden="true" className="text-[#111613]/25">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true" className="text-[#111613]/25">·</span>
            <span className="tabular-nums">{project.period}</span>
          </div>

          <h3
            id="project-modal-title"
            className="font-display mt-3 text-2xl font-bold tracking-tight text-[#111613] sm:text-3xl"
          >
            {project.title}
          </h3>

          <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-[#111613]/[0.08] py-5">
            <span className="font-display text-3xl font-bold tabular-nums text-[#008A33] sm:text-4xl">
              {project.highlightMetric}
            </span>
            <span className="text-sm font-medium text-[#4F5D54]">
              {project.highlightContext}
            </span>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#4F5D54]">
            {project.summary}
          </p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-base font-semibold text-[#111613]">
                Résultats obtenus
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#1C241F]">
                {project.results.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#008A33]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-[#111613]">
                Livrables clés
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#4F5D54]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#008A33]" aria-hidden="true">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h4 className="font-display text-base font-semibold text-[#111613]">
              Approche déployée
            </h4>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4F5D54]">
              {project.approach.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-display shrink-0 font-semibold tabular-nums text-[#008A33]">
                    0{index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#111613]/[0.08] pt-6">
            <div className="flex flex-wrap items-center gap-4">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#008A33] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#00732A]"
                >
                  Voir sur {link.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] cursor-pointer items-center rounded-full border border-[#111613]/15 px-5 py-2 text-sm font-medium text-[#4F5D54] transition-colors hover:border-[#111613]/35 hover:text-[#111613]"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
