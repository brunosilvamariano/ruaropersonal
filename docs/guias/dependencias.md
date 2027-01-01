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
