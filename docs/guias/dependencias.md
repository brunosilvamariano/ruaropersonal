# Dependências — Ruaro

Versões fixadas em package.json e package-lock.json. Ambiente: Node.js 22.22.2 e npm 11.15.0.

- Next.js, React e React DOM: aplicação e renderização.
- GSAP/ScrollTrigger: revelação das palavras da apresentação.
- Tailwind CSS, PostCSS e integração: utilidades com prefixo tw:.
- TypeScript e tipos de Node/React: verificação estática.
- Biome e Prettier: lint e formatação.

Não há dependências opcionais de medição, gerenciadores de tags ou pacotes carregados por CDN. A auditoria de conteúdo não instalou pacotes.

Inter Display 400/600/700/800 está em src/assets/fonts/inter-display e é carregada por next/font/local; licença OFL preservada. O aviso de licença dos ícones está em src/assets/icons/tabler/LICENSE. Imagens locais importadas como módulos.

Verificar mudanças com npm run check, npm test, npm run audit:content e npm run build. O comando npm audit verifica dependências; audit:content verifica a identidade e o conteúdo deste projeto.

## Correção de segurança

Next.js atualizado de 16.3.8 para 16.5.3, versão estável compatível com Node 22.22.2 e React/React DOM 19.3.0. O lockfile também passa a resolver sharp 0.35.6 e semver 7.8.6, além dos binários e auxiliares correspondentes do Next. Apenas Next é dependência direta alterada; nenhuma biblioteca de interface foi acrescentada.

O aviso crítico do Next e o aviso moderado do semver foram eliminados na árvore instalada, conforme npm audit. Referências oficiais: [segurança da otimização de imagens do Next](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [correção do semver](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) e [release do Next 16.5.3](https://github.com/vercel/next.js/releases/tag/v16.5.3).

A atualização preserva React, GSAP, Tailwind, fontes, imagens, textos, componentes e folhas CSS. A validação de aparência e comportamento é registrada em [validacao-ruaro.md](../validacao-ruaro.md).

Compatibilidade da verificação TypeScript: o validador gerado em .next/dev/types/validator.ts importa tipos não usados quando só há rotas de metadados, causando erro após iniciar next dev com noUnusedLocals. Esse arquivo gerado foi excluído do tsc da aplicação; strict, noUnusedLocals e noUnusedParameters continuam ativos para o código do projeto, e o validador de produção .next/types/validator.ts continua incluído. Referência: [issue do Next sobre o validador do modo dev](https://github.com/vercel/next.js/issues/99919). Não houve alteração de comportamento em runtime.
