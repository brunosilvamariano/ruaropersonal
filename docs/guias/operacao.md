# Operação — Ruaro

## Comandos

```sh
npm run dev
npm run check
npm test
npm run audit:content
npm run build
npm run start
npm run audit:content -- http://localhost:3000
```

O último comando verifica a resposta HTTP da aplicação em execução, seus scripts, âncoras, metadados e contatos. A auditoria sem URL confere fontes locais, textos e acervo de imagens.

APP_BUILD_DIR permite isolar artefatos de teste; o padrão é .next. PORT define a origem local dos metadados. Não iniciar outro servidor na porta que já está em uso pelo desenvolvimento do usuário.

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

SITE_URL deve ser a origem HTTPS confirmada do personal. Enquanto não for informada, manter vazia e SITE_INDEXABLE=false. O ambiente não contém IDs de anúncios, analytics ou verificação de contas. Arquivos .env.local e artefatos de build não devem ser versionados.

Verificar desktop/celular, teclado, menu, FAQ, galeria, âncoras, contatos e metadados após mudanças funcionais. Enviar alterações validadas ao repositório autorizado. Um push no GitHub não comprova publicação em um provedor externo.

Antes de publicar, confirmar nome profissional completo, CREF, cidade, modalidades, preços e domínio sem inventar dados. As cenas ilustrativas não podem ser apresentadas como alunos, instalações ou resultados do Ruaro.
