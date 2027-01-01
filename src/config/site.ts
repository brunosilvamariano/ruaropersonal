const productionBuild = process.env.NODE_ENV === 'production';
const productionDeployment =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';

export const site = {
  name: 'Ruaro — Personal training',
  url: 'https://ruaropersonal.vercel.app',
  title: 'Ruaro Personal Trainer | Treino com propósito',
  description:
    'Personal training com Ruaro: força, condicionamento físico e uma rotina de treino com mais direção. Conheça as possibilidades e converse pelo WhatsApp.',
  indexable: productionBuild && productionDeployment,
} as const;
