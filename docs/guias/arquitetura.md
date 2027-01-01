# Arquitetura — Ruaro

A aplicação tem uma página: `src/app/page.tsx` compõe Hero → Training → Services → About → Gallery → Faq → Contact. O layout compartilhado carrega a Inter Display local, estilos, Header, Footer, AnchorNavigation e CTA flutuante do WhatsApp. As páginas de erro e 404 usam controles genéricos e não contêm informações comerciais adicionais.

Cada seção possui componente e CSS em `src/sections/home`. Serviços e galeria mantêm seus dados em arquivos content próprios. FAQ usa details/summary nativo com abertura exclusiva; header controla o menu com React. A apresentação importa GSAP/ScrollTrigger para revelar as palavras, com limpeza ao desmontar e preferência de movimento reduzido. As etapas usam requestAnimationFrame e ResizeObserver locais; a galeria usa rolagem horizontal nativa.

`src/config/personal.ts` centraliza nome e Instagram. `contact.ts` centraliza WhatsApp e mensagens. `site.ts` define o domínio oficial https://ruaropersonal.vercel.app e permite indexação somente em produção. `metadata.ts` importa a capa e os ícones locais, gera canonical/Open Graph/Twitter e os dados estruturados Person, WebSite e WebPage. A home renderiza o JSON-LD sem elementos visuais. Sitemap e robots derivam da mesma configuração; páginas 404 usam noindex e não herdam o canonical da home. Não há rotas comerciais adicionais, redirecionamentos herdados, analytics, pixels, formulários ou política de outro controlador.

`src/styles/tokens.css` concentra identidade e escala tipográfica; `tailwind-theme.css` expõe os aliases `tw:`. `site.css` contém controles compartilhados. Tipografia, composição fluida e efeitos ficam no CSS da seção.

As imagens ficam em `src/assets/images`: duas fotos pessoais, quatro cenas ilustrativas autorizadas e capa/ícones Ruaro. Todas são importadas como módulos. Somente Inter Display é carregada por next/font/local, com licença OFL junto. O aviso técnico dos ícones foi preservado. Nenhum recurso de runtime é carregado por CDN.

O rodapé também importa a logo transparente de src/assets/images/shared/credits/clarideias-digitais-white.png. A versão branca original veio da pasta atualizada indicada pelo usuário, C:/user/bruno/dev/clientes/zenatocell. O crédito “Uma ideia da Clarideias Digitais” integra a linha de copyright e utilidades, com link https://www.clarideias.com.br/ confirmado no componente de origem. A imagem não integra os dados profissionais ou metadados do personal. A arquitetura foi preservada; a captura anterior foi substituída por esse recurso local, sem novas fontes ou dependências.

AnchorNavigation usa a coordenada real das âncoras e não desconta a altura do header absoluto. Mede o contato para permitir seu alinhamento ao topo ajustando a altura mínima do rodapé apenas quando necessário. Listeners, ResizeObserver e requestAnimationFrame são limpos ao desmontar.

A árvore completa atual está em [estrutura-ruaro.txt](../estrutura-ruaro.txt), sem arquivos planejados pendentes. [Design Brief](../design-brief-ruaro.md), [auditoria](../auditoria-conteudo.md) e [procedência das imagens](../galeria-imagens.md).
