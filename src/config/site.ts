const configuredUrl = process.env.SITE_URL?.trim();
const url = configuredUrl ? new URL(configuredUrl) : undefined;
if (
  url &&
  (url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/')
)
  throw new Error(
    'SITE_URL deve ser a origem HTTPS do site, sem caminho, credenciais ou parâmetros.',
  );
export const site = {
  name: 'Ruaro — Personal training',
  url: url?.origin,
  title: 'Ruaro | Força, foco e constância',
  description:
    'Conheça Ruaro. Treino, força e constância para o seu próximo passo. Converse pelo WhatsApp (47) 98448-2440 e acompanhe @ruaro.78 no Instagram.',
  indexable:
    Boolean(url) &&
    process.env.SITE_INDEXABLE === 'true' &&
    process.env.VERCEL_ENV !== 'preview',
};
