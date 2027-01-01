# Validação — Ruaro

A composição atual usa Inter Display local, hero monocromático com título branco, acentos laranja e CTA flutuante verde do WhatsApp. Duas fotografias pessoais e quatro cenas ilustrativas de academia autorizadas. Não há depoimentos, métricas ou credenciais inventadas.

Na revisão de navegação, os seis destinos do menu foram medidos em 1440×900 com desvio inferior a 0,4 px do topo. Contato foi conferido em 390×844 e 1920×1080 após a compensação mínima no rodapé; Galeria em 390×844 e Dúvidas em 320×740, sem transbordamento horizontal. Menu mobile fecha ao escolher um destino. Histórico, Enter e recarga de uma âncora também foram conferidos.

A revisão anterior validou 10 links WhatsApp para 5547984482440 e quatro links Instagram para @ruaro.78. Capa social 1200×630 e favicon R locais; prévia real compartilhada em uma conversa do WhatsApp não foi testada.

Os resultados da limpeza de conteúdo e das verificações executadas nesta entrega estão em [auditoria-conteudo.md](auditoria-conteudo.md). Não houve auditoria Lighthouse nem certificação de acessibilidade.

## Atualização de segurança sem mudança visual

Next.js 16.3.8 → 16.5.3. A instalação resolveu sharp 0.35.6 e semver 7.8.6 no lockfile. npm audit --json retornou zero vulnerabilidades em todas as severidades. React, GSAP, Tailwind, fontes, imagens, textos, componentes, CSS e next.config.ts permaneceram sem alteração.

Antes da instalação, foram registradas capturas e medidas no build de produção em 1440×900 e 390×844. Depois da atualização, a comparação dos objetos de medidas foi idêntica: posição e altura das sete seções (precisão de 0,01 px), tamanho/peso/entrelinha/cor do hero, dimensões e cor do WhatsApp. As capturas do hero também foram conferidas visualmente, sem diferença observada. Isso não constitui comparação pixel a pixel automatizada de toda a página.

No navegador, foram verificados: menu mobile abre, fecha ao navegar e responde a Escape devolvendo foco; contato alinha ao topo em 390 px e treino em 1440 px com desvio inferior a 0,4 px; FAQ mantém abertura exclusiva; galeria avança por botão, Home/End chegam aos limites e os botões desabilitam nas bordas; etapa 02 revela a imagem por foco e hover real sem foco; palavras da apresentação são reveladas ao rolar; movimento reduzido mantém texto visível e rolagem sem animação. A preferência emulada e o viewport foram restaurados.

Sem transbordamento horizontal em 320, 390, 768 e 1440 px. Em 320×740, o botão flutuante não sobrepõe o CTA principal. Sem erros de console na produção ou no servidor de desenvolvimento durante a conferência. Desenvolvimento recompilou e respondeu HTTP 200 na porta 3000 com Next 16.5.3.

Verificação HTTP do build: sete URLs distintas de imagens otimizadas retornaram 200 e image/webp; quatro links de ícones retornaram 200; capa social 1200×630 retornou 200; tentativa de enviar o favicon SVG ao otimizador retornou 400, conforme dangerouslyAllowSVG desativado. Esse 400 foi uma rejeição esperada do teste, não um erro de carregamento da interface. Auditoria de conteúdo aprovou scripts, metadados, âncoras e os 10 links de WhatsApp/quatro de Instagram.

Passaram npm run check, 14 testes unitários, npm run audit:content, npm audit e npm run build. O build foi repetido após iniciar next dev para verificar o ajuste localizado do validador de tipos gerado; strict e as verificações de tipos não utilizados do código da aplicação continuam ativos. Detalhes e referências em [dependencias.md](guias/dependencias.md). Verificação de CI registrada no commit da entrega.

## Domínio oficial e indexação

Por autorização do usuário, https://ruaropersonal.vercel.app é a origem oficial. A produção usa index, follow e max-image-preview:large. Canonical e og:url apontam à home oficial; sitemap.xml contém somente essa página e robots.txt permite rastreamento e anuncia o sitemap. Desenvolvimento e previews permanecem bloqueados. A URL da capa social e os identificadores JSON-LD são absolutos e usam a mesma origem. Foram mantidas as imagens e os ícones existentes.

Os dados estruturados Person, WebSite e WebPage usam somente nome público Ruaro, ocupação, foto pessoal, WhatsApp e Instagram já fornecidos. Não foram criados endereço, avaliações, credenciais ou métricas. As rotas inexistentes retornam 404, noindex e não herdam canonical da home.

Verificações locais concluídas: npm run check, 16 testes unitários, auditoria de conteúdo e HTTP com --expect-indexable, build de produção e npm audit sem vulnerabilidades. A auditoria HTTP verifica canonical, idioma, descrição, Open Graph, capa 1200×630 acessível, JSON-LD, robots, sitemap, 404 e os 10 links WhatsApp/quatro Instagram. Os testes unitários incluem produção, desenvolvimento, preview e ambientes personalizados.

Antes do envio, o build local foi comparado à versão online anterior em 1440×900 e 390×844. As medidas das sete seções, tipografia do hero e dimensões/cor do WhatsApp foram idênticas, com precisão de 0,01 px para posições e alturas. Não houve transbordamento horizontal nem imagens quebradas. FAQ manteve abertura exclusiva, galeria avançou por botão e o menu mobile fechou ao selecionar Contato. Treino no desktop e Contato no celular alinharam ao topo com desvio inferior a 0,4 px. Nenhum erro ou aviso de console foi registrado nessa conferência.

A liberação de rastreamento não comprova inclusão no índice do Google. Não houve verificação de propriedade, envio no Search Console ou promessa de prazo/posicionamento. Referências: [robots e noindex](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), [URLs canônicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) e [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Assinatura de criação no rodapé

A logo atual foi localizada na pasta atualizada indicada pelo usuário, C:/user/bruno/dev/clientes/zenatocell. Foi utilizada a versão branca transparente de 512×118, já existente em tmp/brasa-burgues/public/brand/clarideias-digitais-white.png, copiada sem edição para src/assets/images/shared/credits/clarideias-digitais-white.png. O hash SHA-256 da cópia e da origem é idêntico: 73e97d78bacc90a1d876a5fcaac889acb9496895281eb5fb70a279595c72f0b3. A captura anterior com fundo branco foi removida. Nenhuma fonte ou dependência foi adicionada; a lista permanece com 11 imagens.

“Uma ideia da” e a logo formam um único link de autoria, à direita da linha de copyright e utilidades em desktop. A imagem é exibida a 150×34,56 px, sem fundo, borda ou cartão, com alvo clicável de 44 px de altura. O destino https://www.clarideias.com.br/ veio do componente de origem e respondeu HTTP 200. No celular, os créditos são distribuídos em linhas, com a autoria alinhada à direita e foco por teclado visível.

Verificações executadas: npm run check, 16 testes unitários, npm run build e auditoria HTTP em localhost:3000. A auditoria confere logo PNG acessível, assinatura e link únicos no rodapé, destino HTTPS e proteção noopener. Dados estruturados, canonical, sitemap e os 10 links de WhatsApp/quatro de Instagram permaneceram corretos. No desenvolvimento a indexação continua bloqueada.

Conferência visual no navegador em 1440×900 e 390×844: proporção e transparência preservadas, sem transbordamento. As medidas das sete seções mantiveram os valores registrados antes da alteração; somente a composição do rodapé mudou. Também não houve transbordamento em 768×1024 e 320×740. O crédito recebeu foco por Tab, com contorno visível; em 320 px o menu mobile fechou ao escolher Contato, que alinhou ao topo com desvio de 0,4 px. Nenhum erro ou aviso no console nessa conferência. O viewport foi restaurado.
