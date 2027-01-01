# Auditoria de conteúdo — Ruaro

## Escopo e conclusão sobre os dados

Revisão dos arquivos atuais da aplicação, configurações, documentação, imagens e ambiente local. A home pública já estava direcionada ao personal, mas o repositório ainda guardava material de outro negócio em módulos não montados. Foram removidos 95 arquivos versionados: textos comerciais, fotografias, avaliações com retratos, marca, configurações de privacidade e medição, seções antigas, recursos não utilizados, testes específicos e documentação desatualizada.

Permanecem somente estes identificadores comerciais confirmados pelo usuário:

- Nome público: Ruaro.
- Instagram: @ruaro.78, https://www.instagram.com/ruaro.78/.
- WhatsApp: (47) 98448-2440; URL com DDI 55 e número 5547984482440.
- Domínio oficial confirmado posteriormente pelo usuário: https://ruaropersonal.vercel.app.

Foram eliminados o domínio comercial do ambiente local, IDs e variáveis de medição herdados e redirecionamentos para rotas que pertenciam à implementação anterior. Na limpeza inicial, a indexação ficou suspensa até confirmar o domínio. Após autorização do usuário, a origem oficial passou a ser fixa em src/config/site.ts e a produção passou a permitir indexação. SITE_URL e SITE_INDEXABLE não são mais consultadas. Canonical, sitemap e compartilhamento usam a mesma origem; a descrição de SEO prioriza o personal e seu WhatsApp.

## Acervo e informações não confirmadas

Atualização autorizada pelo usuário: a assinatura “Uma ideia da Clarideias Digitais” identifica exclusivamente a criação do site. A logo atual é o PNG transparente branco de 512×118 da pasta atualizada indicada, C:/user/bruno/dev/clientes/zenatocell, copiado sem edição e com hash SHA-256 idêntico à origem. A captura anterior com fundo branco foi retirada. A auditoria permite a marca somente no rodapé e na documentação correspondente, verificando imagem e link únicos para https://www.clarideias.com.br/. Ela não aparece no conteúdo profissional nem nos metadados. A lista atual de imagens permitidas tem 11 arquivos. Nenhum contato, conteúdo comercial ou histórico de outro cliente foi incorporado.

Duas fotos pessoais, quatro cenas de academia ilustrativas já autorizadas e quatro recursos de identidade: capa social, favicon SVG, favicon PNG e ícone Apple. A galeria e os textos alternativos identificam as cenas como ilustrativas. Elas não documentam alunos, atendimentos, resultados ou instalações do Ruaro.

Os textos de apresentação e temas de treino são rascunhos autorizados. Nome completo, CREF, cidade, endereço, especializações, modalidades finais e valores não foram fornecidos. Esses dados não foram inventados. Não há avaliações, depoimentos, número de alunos, anos de experiência ou promessa de resultado no site. O JSON-LD usa somente nome público, ocupação, foto pessoal, telefone e Instagram fornecidos, sem endereço ou avaliações.

Fontes, dependências e avisos de autoria/licença são recursos técnicos necessários; não são apresentados como informações do personal. Inter Display e sua licença OFL foram mantidas, assim como o aviso técnico dos ícones. Fotografias e fontes antigas sem uso foram removidas.

## Verificação reproduzível

`npm run audit:content` examina os textos locais, valida a lista exata de imagens permitidas, o perfil e o número do personal e a ausência do módulo de medição removido. Com uma URL, também verifica HTML, scripts servidos, links de contato, âncoras, robots, sitemap e a remoção dos redirecionamentos antigos. A verificação foi adicionada ao CI.

Verificações executadas e aprovadas:

- 58 arquivos locais de texto examinados e lista exata de 10 imagens aprovada.
- 14 testes unitários atuais, cobrindo contato, metadados de origem e navegação. Os testes dos módulos antigos removidos foram eliminados com esses módulos.
- npm run check: Biome, TypeScript e Prettier.
- Build de produção iniciado com os caches anteriores removidos.
- Auditoria HTTP em localhost:3004: home, scripts locais, sete seções com IDs únicos, âncoras válidas, robots e sitemap; 10 links de WhatsApp e quatro de Instagram com destinos exatos.
- Rotas herdadas /servicos, /projetos/antigo e /informacoes/antigo retornam 404 sem redirecionar.
- Links locais da documentação sem destinos ausentes.
- Conferência no navegador: textos e metadados do Ruaro, resposta do FAQ com telefone correto, galeria navegável e menu mobile fechando ao selecionar contato. Em 390×844, contato alinhado ao topo com desvio inferior a 0,1 px e documento sem transbordamento horizontal. Nenhum erro de console na leitura realizada.

O repositório atual passou de 183 para 90 arquivos versionáveis (95 removidos e dois novos). Arquivos temporários de referência, caches antigos e o atalho local para o repositório anterior também foram removidos. origin aponta somente a brunosilvamariano/ruaropersonal. Nenhuma dependência instalada, nenhuma mensagem enviada e nenhuma alteração no layout das seções.

## Histórico exclusivo do Ruaro

Por solicitação expressa do usuário, o histórico foi reinicializado com um commit inicial sem ancestrais, contendo somente os 90 arquivos do projeto. O histórico anterior foi substituído com verificação da revisão remota esperada. Branches locais antigas, referências de checkpoints, reflogs e objetos Git sem referência foram eliminados. Não foi mantida uma branch de backup com os dados retirados. Novos commits de manutenção partem dessa base exclusiva do Ruaro.

O inventário remoto anterior à troca mostrou somente main, sem tags ou forks. As sete execuções de CI do histórico anterior foram removidas; não havia artefatos ou caches do Actions nesse inventário. Um clone novo comprovou um único commit sem pais e 90 arquivos. O repositório mantém essa base e os commits posteriores de manutenção do personal. Cópias anteriores à reinicialização não devem ser mescladas de volta: é necessário cloná-las novamente.

## Limites

A remoção de branches e commits publicados não permite comprovar eliminação de caches internos do GitHub ou de cópias em outras máquinas. A documentação do provedor explica que versões antigas ainda podem ser acessíveis por identificadores diretos ou referências internas, mesmo após reescrever o histórico: [limites da remoção de histórico no GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

Não foram alteradas configurações de conta no provedor de hospedagem externo. Os metadados de indexação e domínio são definidos pela aplicação publicada. Não houve envio de mensagens, acesso às conversas do WhatsApp nem validação de credenciais profissionais.
