# Design Brief — Ruaro

## Identidade e composição aprovadas

Site de página única do personal Ruaro: Hero → Training (apresentação) → Services → About (etapas) → Gallery → Faq → Contact. Inter Display local nos pesos 400, 600, 700 e 800; preto, branco e laranja #ff751f. Verde reservado ao WhatsApp flutuante. Tokens e papéis tipográficos compartilhados.

Referências de composição autorizadas: Averio para hero, apresentação e serviços; Flexova para etapas e FAQ; Gymfreak para a galeria. Adaptar à identidade do personal sem copiar marcas, fotos, depoimentos ou métricas desses sites. Preservar o hero monocromático com título inteiramente branco e CTA laranja.

Apresentação com frase curta revelada por palavras e três posições fotográficas. Há duas fotos pessoais fornecidas: a terceira posição usa outro recorte da primeira. Serviços com grande foto e dois cards, sem indicadores comerciais fictícios. Etapas com imagens por linha, ícone angular original, ativação por rolagem, hover e foco. FAQ com sete perguntas inicialmente fechadas e abertura exclusiva. Galeria horizontal acessível por setas, gesto e teclado, sem autoplay.

## Informações e imagens

Nome público: Ruaro. Instagram: @ruaro.78. WhatsApp: (47) 98448-2440, com DDI 55 nas URLs. Os CTAs genéricos de atendimento usam WhatsApp; links explicitamente identificados como Instagram mantêm o perfil. Botão flutuante verde, foco visível, área segura e sem sobreposição ao CTA do hero em 320 px.

Fotografias pessoais e capa social foram enviadas pelo usuário. Quatro cenas de academia foram geradas com autorização e são identificadas como ilustrativas, inclusive quando reutilizadas nas etapas. Não representam clientes, locais de atendimento ou resultados reais. Favicon R branco e ponto laranja. Fontes, imagens e ícones locais com licenças preservadas.

Textos de apresentação são rascunhos autorizados. Não publicar cidade, endereço, CREF, especializações, preços, alunos, depoimentos, anos de experiência ou resultados sem confirmação.

## Navegação e comportamento

Âncoras nativas com rolagem suave e sem deslocamento artificial do header absoluto. Contato também deve alcançar o topo: AnchorNavigation mede sua altura e ajusta somente a altura mínima do rodapé quando necessário. Restaurar âncora após fontes e no histórico; fechar menu mobile ao escolher uma seção. Preservar acessibilidade e movimento reduzido.

## Auditoria de conteúdo

Remover materiais, configurações, textos, avaliações, contatos e documentação de outros clientes, incluindo os módulos que não eram montados. Remover integrações de medição não utilizadas e as variáveis antigas. Manter apenas a composição ativa, os recursos autorizados do personal, as dependências técnicas e seus avisos de autoria/licença. O domínio confirmado é https://ruaropersonal.vercel.app, com indexação liberada em produção e bloqueada em desenvolvimento/previews. A arquitetura por seção permanece, sem novas dependências.

## Crédito de criação no rodapé

Após revisão do usuário, a captura com fundo branco deve ser retirada. A pasta corrigida pelo usuário é C:/user/bruno/dev/clientes/zenatocell. A assinatura ativa está em src/components/storefront/SiteFooter.tsx e a logo transparente em public/clarideias-digitais.png. A versão clara já pronta para fundos escuros está em tmp/brasa-burgues/public/brand/clarideias-digitais-white.png, dentro da mesma pasta indicada. Copiar esse PNG RGBA de 512×118 sem edição; não recriar o desenho ou a tipografia da marca. Importar a imagem como módulo local em src/assets/images/shared/credits/clarideias-digitais-white.png. Preservar a fonte Inter Display do site do personal e não acrescentar fontes ou dependências.

Integrar “Uma ideia da” e a marca em um único link discreto à direita, na mesma linha do copyright e dos links utilitários no desktop. Destino confirmado no componente de origem: https://www.clarideias.com.br/. Logo com 150 px de largura e altura proporcional. No celular, distribuir os créditos em linhas organizadas com espaçamento consistente, sem cartão, fundo adicional ou recorte. Preservar cores, proporção e hierarquia: Ruaro é a marca principal e a agência é uma assinatura de autoria. Área clicável e foco visível adequados; sem deslocar conteúdo das seções ou prejudicar a âncora de contato.

O crédito identifica a autoria do site; dados profissionais, contatos, SEO e marca principal continuam sendo do Ruaro. A auditoria deve permitir essa assinatura somente no rodapé e na documentação correspondente. Preservar a navegação por âncoras, header, hero e demais seções.
