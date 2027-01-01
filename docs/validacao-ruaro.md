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
