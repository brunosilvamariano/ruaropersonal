import Image from 'next/image';
import creationCredit from '@/assets/images/shared/credits/clarideias-digitais-white.png';
import { personal } from '@/config/personal';
import './footer.css';
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-bottom tw:flex tw:flex-wrap tw:items-center tw:justify-between">
          <span className="footer-copyright">
            © {new Date().getFullYear()} Ruaro. Todos os direitos reservados.
          </span>
          <div className="footer-utility tw:flex tw:items-center tw:gap-6">
            <a
              href={personal.instagram}
              className="footer-instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Ruaro"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
              </svg>
              <span className="tw:sr-only">Instagram de Ruaro</span>
            </a>
            <a href="/#inicio">Voltar ao topo ↑</a>
          </div>
          <a
            className="footer-credit tw:inline-flex tw:items-center tw:gap-3"
            href="https://www.clarideias.com.br/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Uma ideia da</span>
            <Image
              src={creationCredit}
              alt="Clarideias Digitais"
              className="footer-credit-image"
              unoptimized
            />
          </a>
        </div>
        <div className="footer-lettering" aria-hidden="true">
          RUARO
        </div>
      </div>
    </footer>
  );
}
