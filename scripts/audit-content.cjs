const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const retiredContent =
  /fritz|higieniza|impermeabiliza|estofad|joinville|99905[\s-]?1278/i;
const agencyCredit = /clarideias/i;
const creditDocumentation = new Set([
  'docs/auditoria-conteudo.md',
  'docs/design-brief-ruaro.md',
  'docs/estrutura-ruaro.txt',
  'docs/guias/arquitetura.md',
  'docs/validacao-ruaro.md',
  'src/components/layout/footer/footer.tsx',
]);
const walk = (directory) =>
  fs.existsSync(directory)
    ? fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(directory, entry.name);
        return entry.isDirectory() ? walk(file) : [file];
      })
    : [];
const textFiles = [
  ...walk(path.join(root, 'src')),
  ...walk(path.join(root, 'docs')),
  ...[
    'README.md',
    'LICENSE.md',
    'AGENTS.md',
    'next.config.ts',
    '.env.example',
    '.env.local',
  ].map((file) => path.join(root, file)),
].filter((file) =>
  /\.(?:tsx?|css|md|txt|json)$|[\\/]\.env\.(?:example|local)$/.test(file),
);

for (const file of textFiles) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  const relativePath = path.relative(root, file).split(path.sep).join('/');
  assert.ok(
    !retiredContent.test(content),
    `Conteúdo de outro negócio em ${path.relative(root, file)}`,
  );
  assert.ok(
    !agencyCredit.test(content) || creditDocumentation.has(relativePath),
    `Crédito da agência fora do rodapé/documentação autorizada: ${relativePath}`,
  );
}

const imageRoot = path.join(root, 'src/assets/images');
const allowedImages = [
  'pages/home/ruaro/ruaro-portrait.png',
  'pages/home/ruaro/ruaro-profile.png',
  'pages/home/gallery/forca.webp',
  'pages/home/gallery/ambiente.webp',
  'pages/home/gallery/movimento.webp',
  'pages/home/gallery/foco.webp',
  'shared/ruaro/share-cover.jpg',
  'shared/ruaro/favicon.svg',
  'shared/ruaro/favicon-32.png',
  'shared/ruaro/apple-touch-icon.png',
  'shared/credits/clarideias-digitais-white.png',
];
const actualImages = walk(imageRoot).map((file) =>
  path.relative(imageRoot, file).split(path.sep).join('/'),
);
assert.deepEqual(
  actualImages.sort(),
  allowedImages.sort(),
  'Acervo visual exclusivo do projeto',
);
assert.ok(
  !fs.existsSync(path.join(root, 'src/components/analytics')),
  'Sem módulo de medição herdado',
);

const { loadTs } = require('../tests/unit/helpers/load-ts.cjs');
const { personal } = loadTs('src/config/personal.ts');
const { contact, whatsappUrl } = loadTs('src/config/contact.ts', {
  modules: { './personal': { personal } },
});
const { site } = loadTs('src/config/site.ts', {
  globals: { process: { env: { NODE_ENV: 'production' } } },
});
assert.equal(personal.name, 'Ruaro');
assert.equal(personal.instagram, 'https://www.instagram.com/ruaro.78/');
assert.equal(contact.whatsappNumber, '5547984482440');
assert.equal(new URL(whatsappUrl()).pathname, '/5547984482440');
console.log(
  `Conteúdo local aprovado: ${textFiles.length} arquivos de texto e ${actualImages.length} imagens.`,
);

const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [
      match[1],
      match[2].replaceAll('&amp;', '&').replaceAll('&quot;', '"'),
    ]),
  );

async function auditHttp(address) {
  const origin = new URL(address).origin;
  const response = await fetch(origin);
  assert.equal(response.status, 200, 'Home acessível');
  const html = await response.text();
  assert.ok(!retiredContent.test(html), 'HTML sem conteúdo de outro negócio');
  const contentHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  const footer = contentHtml.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer, 'Rodapé presente');
  assert.ok(
    !agencyCredit.test(contentHtml.replace(footer, '')),
    'Crédito da agência restrito ao rodapé',
  );
  const creditImages = [...footer.matchAll(/<img\b[^>]*>/g)]
    .map((match) => attributes(match[0]))
    .filter((img) => img.alt === 'Clarideias Digitais');
  assert.equal(creditImages.length, 1, 'Assinatura de criação única');
  const agencyUrl = 'https://www.clarideias.com.br/';
  const creditLinks = [...footer.matchAll(/<a\b[^>]*>/g)]
    .map((match) => attributes(match[0]))
    .filter((link) => link.class?.split(' ').includes('footer-credit'));
  assert.equal(creditLinks.length, 1, 'Link de autoria único no rodapé');
  assert.equal(creditLinks[0].href, agencyUrl, 'Destino real da agência');
  assert.equal(creditLinks[0].target, '_blank');
  assert.ok(creditLinks[0].rel.split(' ').includes('noopener'));
  const creditResponse = await fetch(new URL(creditImages[0].src, origin));
  assert.equal(creditResponse.status, 200, 'Logo da agência acessível');
  assert.match(creditResponse.headers.get('content-type') || '', /image\/png/);
  assert.match(html, /<title>Ruaro\b/);
  assert.match(html, /<html\b[^>]*lang="pt-BR"/);
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) =>
    attributes(match[0]),
  );
  const metadata = (name) => {
    const matches = meta.filter(
      (item) => item.name === name || item.property === name,
    );
    assert.equal(matches.length, 1, `Metadado único: ${name}`);
    return matches[0].content;
  };
  assert.match(metadata('description'), /Ruaro.*WhatsApp/);
  const homeUrl = `${site.url}/`;
  const canonicals = [...html.matchAll(/<link\b[^>]*>/g)]
    .map((match) => attributes(match[0]))
    .filter((link) => link.rel === 'canonical');
  assert.equal(canonicals.length, 1, 'Canonical único');
  assert.equal(
    new URL(canonicals[0].href).href,
    homeUrl,
    'Canonical no domínio oficial',
  );
  assert.equal(new URL(metadata('og:url')).href, homeUrl);
  assert.equal(metadata('og:locale'), 'pt_BR');
  assert.equal(metadata('og:image:width'), '1200');
  assert.equal(metadata('og:image:height'), '630');
  assert.equal(metadata('twitter:card'), 'summary_large_image');
  const socialImage = new URL(metadata('og:image'));
  assert.equal(socialImage.origin, site.url);
  const cover = await fetch(new URL(socialImage.pathname, origin));
  assert.equal(cover.status, 200, 'Capa social acessível');
  assert.match(cover.headers.get('content-type') || '', /image\/jpeg/);
  const structured = [
    ...html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ];
  assert.equal(structured.length, 1, 'Um documento JSON-LD');
  const jsonLd = JSON.parse(structured[0][1]);
  assert.equal(jsonLd['@context'], 'https://schema.org');
  assert.deepEqual(
    jsonLd['@graph'].map((entity) => entity['@type']),
    ['Person', 'WebSite', 'WebPage'],
  );
  const [person, website, webpage] = jsonLd['@graph'];
  assert.equal(person.name, personal.name);
  assert.equal(person.jobTitle, 'Personal trainer');
  assert.equal(person.telephone, `+${contact.whatsappNumber}`);
  assert.deepEqual(person.sameAs, [personal.instagram]);
  assert.equal(new URL(person.image).origin, site.url);
  for (const entity of jsonLd['@graph']) {
    assert.equal(entity.url, homeUrl);
    assert.ok(entity['@id'].startsWith(`${homeUrl}#`));
    for (const unsupported of ['address', 'aggregateRating', 'review'])
      assert.equal(entity[unsupported], undefined, 'Sem dados inventados');
  }
  assert.equal(website.publisher['@id'], person['@id']);
  assert.equal(webpage.isPartOf['@id'], website['@id']);
  assert.equal(webpage.mainEntity['@id'], person['@id']);
  const indexable = !/noindex|none/i.test(metadata('robots'));
  if (origin === site.url || process.argv.includes('--expect-indexable')) {
    assert.equal(indexable, true, 'Produção permite indexação');
    assert.ok(
      !/noindex|none/i.test(response.headers.get('x-robots-tag') || ''),
      'Cabeçalhos não bloqueiam indexação',
    );
  }
  if (indexable) {
    assert.match(metadata('robots'), /(?:^|,\s*)index(?:,|$)/);
    assert.match(metadata('robots'), /(?:^|,\s*)follow(?:,|$)/);
    assert.match(metadata('robots'), /max-image-preview:large/);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'IDs únicos');
  assert.equal(
    (html.match(/<h1\b/g) || []).length,
    1,
    'Título principal único',
  );
  for (const id of [
    'inicio',
    'sobre',
    'treino',
    'acompanhamento',
    'galeria',
    'duvidas',
    'contato',
  ]) {
    assert.ok(ids.includes(id), `Seção presente: ${id}`);
  }
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(
    (match) => new URL(match[1].replaceAll('&amp;', '&'), origin),
  );
  let whatsapp = 0,
    instagram = 0,
    agency = 0;
  for (const url of links) {
    if (url.origin === origin) {
      if (url.hash)
        assert.ok(
          ids.includes(decodeURIComponent(url.hash.slice(1))),
          'Âncora existente',
        );
    } else if (url.origin === 'https://wa.me') {
      assert.equal(url.pathname, '/5547984482440');
      assert.match(url.searchParams.get('text') || '', /Ruaro/);
      whatsapp++;
    } else if (url.href === agencyUrl) {
      agency++;
    } else {
      assert.equal(
        url.href,
        personal.instagram,
        'Link externo pertence ao personal',
      );
      instagram++;
    }
  }
  assert.ok(whatsapp > 0 && instagram > 0, 'Canais de atendimento presentes');
  assert.equal(agency, 1, 'Apenas um link de crédito da agência');
  for (const match of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), origin);
    assert.equal(url.origin, origin, 'Script servido localmente');
    const scriptResponse = await fetch(url);
    assert.equal(scriptResponse.status, 200);
    assert.ok(
      !retiredContent.test(await scriptResponse.text()),
      'Bundle sem conteúdo de outro negócio',
    );
  }
  const crawlFiles = {};
  for (const endpoint of ['/robots.txt', '/sitemap.xml']) {
    const result = await fetch(new URL(endpoint, origin));
    assert.equal(result.status, 200, endpoint);
    crawlFiles[endpoint] = await result.text();
    assert.ok(
      !retiredContent.test(crawlFiles[endpoint]),
      'Metadados sem conteúdo de outro negócio',
    );
  }
  const robots = crawlFiles['/robots.txt'];
  const sitemapUrls = [
    ...crawlFiles['/sitemap.xml'].matchAll(/<loc>([^<]+)<\/loc>/g),
  ].map((match) => match[1]);
  if (indexable) {
    assert.match(robots, /^Allow: \/$/m);
    assert.doesNotMatch(robots, /^Disallow: \/$/m);
    assert.ok(robots.includes(`Sitemap: ${site.url}/sitemap.xml`));
    assert.deepEqual(sitemapUrls, [homeUrl]);
  } else {
    assert.match(robots, /^Disallow: \/$/m);
    assert.equal(sitemapUrls.length, 0);
  }
  for (const endpoint of [
    '/servicos',
    '/projetos/antigo',
    '/informacoes/antigo',
  ]) {
    const result = await fetch(new URL(endpoint, origin), {
      redirect: 'manual',
    });
    assert.equal(result.status, 404, 'Rotas herdadas removidas');
    const missingHtml = await result.text();
    assert.match(missingHtml, /name="robots" content="noindex/);
    assert.ok(
      ![...missingHtml.matchAll(/<link\b[^>]*>/g)].some(
        (match) => attributes(match[0]).rel === 'canonical',
      ),
      '404 não aponta canonical para a home',
    );
  }
  console.log(
    `HTTP aprovado: HTML, scripts, metadados, âncoras e contatos (${whatsapp} WhatsApp / ${instagram} Instagram).`,
  );
  console.log(
    `SEO aprovado: canonical, capa, JSON-LD, robots, sitemap e 404; indexação ${indexable ? 'liberada' : 'bloqueada'}.`,
  );
}

if (process.argv[2]) {
  auditHttp(process.argv[2]).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
