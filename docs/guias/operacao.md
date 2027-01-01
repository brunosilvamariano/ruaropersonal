# Operação — Ruaro

## Comandos

```sh
npm run dev
npm run check
npm test
npm run audit:content
npm run build
npm run start
npm run audit:content -- http://localhost:3000 --expect-indexable
```

O último comando verifica a resposta HTTP da aplicação em execução, seus scripts, âncoras, metadados e contatos. A auditoria sem URL confere fontes locais, textos e acervo de imagens.

APP_BUILD_DIR permite isolar artefatos de teste; o padrão é .next. PORT altera somente a porta do servidor: os metadados mantêm o domínio oficial. Não iniciar outro servidor na porta que já está em uso pelo desenvolvimento do usuário. A opção --expect-indexable exige a configuração de produção na auditoria HTTP.

## Fontes de informação

- Nome e Instagram: src/config/personal.ts.
- WhatsApp e mensagens: src/config/contact.ts.
- Título, descrição, origem e indexação: src/config/site.ts.
- Capa social e ícones: src/config/metadata.ts e src/assets/images/shared/ruaro.
- Serviços: src/sections/home/services/services.content.ts.
- FAQ: src/sections/home/faq/faq.tsx.
- Imagens da galeria: src/sections/home/gallery/gallery.content.ts e docs/galeria-imagens.md.
- Tokens e fontes: src/styles/tokens.css e src/styles/fonts.ts.

## Ambiente e entrega

O domínio confirmado pelo usuário é https://ruaropersonal.vercel.app, centralizado em src/config/site.ts. Indexação exige NODE_ENV=production e VERCEL_ENV ausente ou production. Previews, ambientes personalizados e desenvolvimento usam noindex, robots com Disallow e sitemap vazio. SITE_URL e SITE_INDEXABLE não são mais consultadas. O ambiente não contém IDs de anúncios, analytics ou verificação de contas. Arquivos .env.local e artefatos de build não devem ser versionados.

Verificar desktop/celular, teclado, menu, FAQ, galeria, âncoras, contatos e metadados após mudanças funcionais. Enviar alterações validadas ao repositório autorizado. Um push no GitHub não comprova publicação em um provedor externo.

Dados profissionais adicionais exigem confirmação: nome completo, CREF, cidade, modalidades e preços. As cenas ilustrativas não podem ser apresentadas como alunos, instalações ou resultados do Ruaro. Dados estruturados usam somente nome público, ocupação, foto pessoal, telefone e Instagram já fornecidos.

A publicação dos metadados não verifica automaticamente a propriedade no Google Search Console nem garante indexação. O responsável pode enviar /sitemap.xml e solicitar inspeção da URL após verificar a propriedade. Não usar tokens de outra conta nem o antigo endpoint de ping de sitemap.
