const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');

function fixture(reducedMotion = false) {
  const calls = { scroll: [], focus: [], history: [] };
  const { navigateAnchor } = loadTs('src/lib/navigate-anchor.ts', {
    modules: {
      './focus-anchor': { focusAnchor: (hash) => calls.focus.push(hash) },
    },
    globals: {
      document: {
        getElementById: (id) =>
          ['galeria', 'inicio', 'conteudo'].includes(id)
            ? { getBoundingClientRect: () => ({ top: 412.5 }) }
            : null,
      },
      scrollY: 900,
      location: { hash: '#sobre' },
      history: {
        state: null,
        pushState: (_state, _title, hash) => calls.history.push(hash),
      },
      window: { scrollTo: (options) => calls.scroll.push(options) },
      matchMedia: () => ({ matches: reducedMotion }),
    },
  });
  return { navigateAnchor, calls };
}

test('âncora usa o início real da seção, sem compensar o header absoluto', () => {
  const { navigateAnchor, calls } = fixture();
  assert.equal(navigateAnchor('#galeria'), true);
  assert.equal(calls.scroll[0].top, 1312.5);
  assert.equal(calls.scroll[0].behavior, 'smooth');
  assert.deepEqual(calls.focus, ['#galeria']);
  assert.deepEqual(calls.history, ['#galeria']);
});

test('restauração não duplica histórico nem muda o foco de leitura', () => {
  const { navigateAnchor, calls } = fixture();
  navigateAnchor('#galeria', false, 'instant', false);
  assert.equal(calls.scroll[0].top, 1312.5);
  assert.equal(calls.scroll[0].behavior, 'instant');
  assert.equal(calls.history.length, 0);
  assert.equal(calls.focus.length, 0);
});

test('início e conteúdo voltam ao topo com movimento reduzido respeitado', () => {
  const { navigateAnchor, calls } = fixture(true);
  navigateAnchor('#inicio');
  navigateAnchor('#conteudo');
  for (const scroll of calls.scroll) {
    assert.equal(scroll.top, 0);
    assert.equal(scroll.behavior, 'instant');
  }
});

test('destino inexistente ou hash inválido mantém posição, histórico e foco', () => {
  const { navigateAnchor, calls } = fixture();
  for (const hash of ['galeria', '#ausente', '#%ZZ']) {
    assert.equal(navigateAnchor(hash), false);
  }
  assert.equal(calls.scroll.length, 0);
  assert.equal(calls.history.length, 0);
  assert.equal(calls.focus.length, 0);
});
