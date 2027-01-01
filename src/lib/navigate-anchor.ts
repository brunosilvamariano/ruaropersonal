import { focusAnchor } from './focus-anchor';

export function navigateAnchor(
  hash: string,
  updateHistory = true,
  behavior: ScrollBehavior = 'smooth',
  focusTarget = true,
) {
  if (!hash.startsWith('#')) return false;
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return false;
  }
  const target = document.getElementById(id);
  if (!target) return false;
  const top =
    id === 'inicio' || id === 'conteudo'
      ? 0
      : Math.max(0, scrollY + target.getBoundingClientRect().top);
  if (updateHistory && location.hash !== hash)
    history.pushState(history.state, '', hash);
  if (focusTarget) focusAnchor(hash);
  window.scrollTo({
    top,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : behavior,
  });
  return true;
}
