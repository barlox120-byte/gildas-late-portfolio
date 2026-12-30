import type { ProjectCategory, ProjectItem } from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  contact: string;
  service: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'Toutes') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Veuillez indiquer votre nom complet.';
  }

  const trimmedContact = input.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
  const digitsOnly = trimmedContact.replace(/[^\d]/g, '');
  const isPhone = digitsOnly.length >= 8;

  if (!trimmedContact) {
    errors.contact = 'Veuillez renseigner un numéro WhatsApp ou un email.';
  } else if (!isEmail && !isPhone) {
    errors.contact = 'Indiquez une adresse email valide ou un numéro de téléphone.';
  }

  if (!input.service.trim()) {
    errors.service = 'Veuillez sélectionner le type de besoin.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Décrivez brièvement votre projet (au moins 10 caractères).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatContactMessage(input: ContactFormInput): string {
  return [
    'Bonjour Gildas,',
    '',
    `Je suis ${input.name.trim()} (${input.contact.trim()}).`,
    `Service souhaité : ${input.service.trim()}.`,
    '',
    input.message.trim(),
  ].join('\n');
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(text.trim());
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}
