# Ruaro — Personal training

Site do personal Ruaro com identidade preta, branca e laranja, Inter Display local e as fotografias fornecidas pelo usuário. Contato: [WhatsApp (47) 98448-2440](https://wa.me/5547984482440) e [Instagram @ruaro.78](https://www.instagram.com/ruaro.78/).

A home reúne apresentação, serviços, acompanhamento, galeria, dúvidas e contato. A galeria usa quatro cenas ilustrativas geradas com autorização; elas não representam alunos, instalações ou atendimentos do personal. [Procedência das imagens](docs/galeria-imagens.md).

## Desenvolvimento

Node.js 22.22.2 e npm 11.15.0. Next.js, React, TypeScript e Tailwind com prefixo `tw:`; CSS por seção e GSAP/ScrollTrigger para a revelação da apresentação. Recursos locais, sem CDN.

```sh
npm ci
npm run dev
```

O domínio oficial é https://ruaropersonal.vercel.app, definido em `src/config/site.ts`. Builds de produção permitem indexação; desenvolvimento e previews permanecem bloqueados. `SITE_URL` e `SITE_INDEXABLE` não são mais usados. Não versionar `.env.local`.

```sh
npm run check
npm test
npm run audit:content
npm run build
npm run start
# Com o servidor de produção ativo:
npm run audit:content -- http://localhost:3000 --expect-indexable
```

## Conteúdo e documentação

[Arquitetura](docs/guias/arquitetura.md), [árvore completa](docs/estrutura-ruaro.txt), [Design Brief](docs/design-brief-ruaro.md), [auditoria de conteúdo](docs/auditoria-conteudo.md) e [validações](docs/validacao-ruaro.md).

Textos de apresentação são rascunhos aprovados pelo usuário. Nome profissional completo, CREF, cidade, modalidades finais e preços ainda precisam ser fornecidos. Não são publicados como fatos, nem substituídos por métricas, depoimentos ou credenciais inventadas.

Canonical, Open Graph, robots, sitemap e dados estruturados usam a mesma origem oficial. A liberação técnica permite o rastreamento, mas não garante prazo ou inclusão no Google. A propriedade no Search Console exige verificação da conta do responsável; nenhum token de verificação foi inventado.

Avisos de autoria e licenças técnicas permanecem em [LICENSE.md](LICENSE.md) e junto aos recursos correspondentes.
