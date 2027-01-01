const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');

const load = (env) =>
  loadTs('src/config/site.ts', { globals: { process: { env } } }).site;
const officialUrl = 'https://ruaropersonal.vercel.app';
const metadataRoute = (file, site) =>
  loadTs(`src/app/${file}.ts`, {
    modules: { '@/config/site': { site } },
  }).default();

test('domínio oficial não depende de variáveis antigas ou da URL do preview', () => {
  const site = load({
    NODE_ENV: 'production',
    SITE_URL: 'https://example.com',
    SITE_INDEXABLE: 'false',
    VERCEL_URL: 'preview.example.com',
  });
  assert.equal(site.url, officialUrl);
  assert.equal(site.indexable, true);
});

test('produção da Vercel permite indexação', () => {
  assert.equal(
    load({ NODE_ENV: 'production', VERCEL_ENV: 'production' }).indexable,
    true,
  );
});

test('build de produção fora da Vercel mantém o domínio oficial indexável', () => {
  assert.equal(load({ NODE_ENV: 'production' }).indexable, true);
});

test('desenvolvimento e testes nunca são indexáveis', () => {
  for (const NODE_ENV of ['development', 'test', undefined]) {
    assert.equal(
      load({ NODE_ENV, VERCEL_ENV: 'production' }).indexable,
      false,
      String(NODE_ENV),
    );
  }
});

test('previews e ambientes personalizados nunca são indexáveis', () => {
  for (const VERCEL_ENV of ['preview', 'development', 'staging']) {
    assert.equal(
      load({ NODE_ENV: 'production', VERCEL_ENV }).indexable,
      false,
      VERCEL_ENV,
    );
  }
});

test('robots de produção permite rastreamento e anuncia o sitemap oficial', () => {
  const result = metadataRoute('robots', load({ NODE_ENV: 'production' }));
  assert.equal(result.rules.userAgent, '*');
  assert.equal(result.rules.allow, '/');
  assert.equal(result.rules.disallow, undefined);
  assert.equal(result.sitemap, `${officialUrl}/sitemap.xml`);
});

test('sitemap de produção contém somente a home canônica', () => {
  const result = metadataRoute('sitemap', load({ NODE_ENV: 'production' }));
  assert.equal(result.length, 1);
  assert.equal(result[0].url, `${officialUrl}/`);
});

test('robots e sitemap restringem ambientes fora de produção', () => {
  for (const env of [
    { NODE_ENV: 'development' },
    { NODE_ENV: 'production', VERCEL_ENV: 'preview' },
  ]) {
    const site = load(env);
    const robots = metadataRoute('robots', site);
    assert.equal(robots.rules.disallow, '/');
    assert.equal(robots.rules.allow, undefined);
    assert.equal(robots.sitemap, undefined);
    assert.equal(metadataRoute('sitemap', site).length, 0);
  }
});
