import { personal } from './personal';

export const contact = {
  instagram: personal.instagram,
  whatsappNumber: '5547984482440',
  whatsappDisplay: '(47) 98448-2440',
} as const;

export function whatsappUrl(context?: string) {
  const message = context
    ? `Olá, Ruaro! Vim pelo site e gostaria de conversar sobre ${context}.`
    : 'Olá, Ruaro! Vim pelo site e gostaria de conversar sobre meus objetivos de treino.';
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
