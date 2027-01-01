const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');

const { contact, whatsappUrl } = loadTs('src/config/contact.ts', {
  modules: { './personal': loadTs('src/config/personal.ts') },
});
const text = (url) => new URL(url).searchParams.get('text');

test('link sem contexto usa a mensagem geral', () => {
  const url = whatsappUrl();
  assert.ok(url.startsWith(`https://wa.me/${contact.whatsappNumber}?text=`));
  assert.equal(
    text(url),
    'Olá, Ruaro! Vim pelo site e gostaria de conversar sobre meus objetivos de treino.',
  );
});

test('contexto entra na mensagem e é codificado na URL', () => {
  const url = whatsappUrl('treino de força & condicionamento');
  assert.equal(url.includes(' '), false);
  assert.equal(url.includes('&'), false);
  assert.equal(
    text(url),
    'Olá, Ruaro! Vim pelo site e gostaria de conversar sobre treino de força & condicionamento.',
  );
});

test('número do WhatsApp contém apenas dígitos', () => {
  assert.match(contact.whatsappNumber, /^\d{12,13}$/);
});

test('contato aponta ao número informado com DDI brasileiro', () => {
  assert.equal(contact.whatsappNumber, '5547984482440');
  assert.equal(new URL(whatsappUrl()).pathname, '/5547984482440');
});
