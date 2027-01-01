const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const retiredContent =
  /fritz|higieniza|impermeabiliza|estofad|clarideias|joinville|99905[\s-]?1278/i;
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
  assert.ok(
    !retiredContent.test(fs.readFileSync(file, 'utf8')),
    `Conteúdo de outro negócio em ${path.relative(root, file)}`,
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
assert.equal(personal.name, 'Ruaro');
assert.equal(personal.instagram, 'https://www.instagram.com/ruaro.78/');
assert.equal(contact.whatsappNumber, '5547984482440');
assert.equal(new URL(whatsappUrl()).pathname, '/5547984482440');
console.log(
  `Conteúdo local aprovado: ${textFiles.length} arquivos de texto e ${actualImages.length} imagens.`,
);

async function auditHttp(address) {
  const origin = new URL(address).origin;
  const response = await fetch(origin);
  assert.equal(response.status, 200, 'Home acessível');
  const html = await response.text();
  assert.ok(!retiredContent.test(html), 'HTML sem conteúdo de outro negócio');
  assert.match(html, /<title>Ruaro\b/);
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
    instagram = 0;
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
  for (const endpoint of ['/robots.txt', '/sitemap.xml']) {
    const result = await fetch(new URL(endpoint, origin));
    assert.equal(result.status, 200, endpoint);
    assert.ok(
      !retiredContent.test(await result.text()),
      'Metadados sem conteúdo de outro negócio',
    );
  }
  for (const endpoint of [
    '/servicos',
    '/projetos/antigo',
    '/informacoes/antigo',
  ]) {
    assert.equal(
      (await fetch(new URL(endpoint, origin), { redirect: 'manual' })).status,
      404,
      'Rotas herdadas removidas',
    );
  }
  console.log(
    `HTTP aprovado: HTML, scripts, metadados, âncoras e contatos (${whatsapp} WhatsApp / ${instagram} Instagram).`,
  );
}

if (process.argv[2]) {
  auditHttp(process.argv[2]).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
