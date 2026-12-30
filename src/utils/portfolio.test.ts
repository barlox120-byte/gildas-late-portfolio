import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  filterProjects,
  formatContactMessage,
  validateContactForm,
} from './portfolio';

test('filterProjects returns all projects when category is Toutes', () => {
  const result = filterProjects(PROJECTS, 'Toutes');
  assert.equal(result.length, 4);
});

test('filterProjects filters strictly by category', () => {
  const cm = filterProjects(PROJECTS, 'Community Management');
  assert.equal(cm.length, 2);
  assert.ok(cm.every((p) => p.category === 'Community Management'));

  const com = filterProjects(PROJECTS, 'Communication');
  assert.equal(com.length, 2);
  assert.ok(com.every((p) => p.category === 'Communication'));
});

test('validateContactForm catches missing and invalid inputs', () => {
  const empty = validateContactForm({
    name: '',
    contact: '',
    service: '',
    message: 'court',
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.contact);
  assert.ok(empty.errors.service);
  assert.ok(empty.errors.message);

  const badContact = validateContactForm({
    name: 'Aïcha',
    contact: 'abc',
    service: 'Audit Stratégique',
    message: 'Je souhaite auditer notre page Facebook.',
  });
  assert.equal(badContact.valid, false);
  assert.ok(badContact.errors.contact);
});

test('validateContactForm accepts valid phone or email contact', () => {
  const withPhone = validateContactForm({
    name: 'Marc K.',
    contact: '+229 01 97 00 00 00',
    service: 'Ghostwriting LinkedIn',
    message: 'Bonjour, je voudrais renforcer ma visibilité sur LinkedIn.',
  });
  assert.equal(withPhone.valid, true);

  const withEmail = validateContactForm({
    name: 'Nadine S.',
    contact: 'nadine@entreprise.bj',
    service: 'Social Media Management',
    message: 'Nous lançons notre marque au Bénin le mois prochain.',
  });
  assert.equal(withEmail.valid, true);
});

test('buildWhatsAppUrl sanitizes phone and encodes French text', () => {
  const msg = formatContactMessage({
    name: 'Eliote',
    contact: 'eliote@test.bj',
    service: 'Community Management',
    message: 'Merci pour votre accompagnement.',
  });
  const url = buildWhatsAppUrl('+229 65 60 96 17', msg);
  assert.ok(url.startsWith('https://wa.me/22965609617?text='));
  assert.ok(url.includes(encodeURIComponent('Community Management')));
});
