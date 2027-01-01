import Image from 'next/image';
import portrait from '@/assets/images/pages/home/ruaro/ruaro-portrait.png';
import { whatsappUrl } from '@/config/contact';
import { servicesContent as content } from './services.content';
import './services.css';
function ServiceIcon({ kind }: { kind: 'strength' | 'conditioning' }) {
  return (
    <svg
      className="service-icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === 'strength' ? (
        <>
          <path d="m18 15 15 15M12 21l15 15M9 26l17-17M22 39l17-17" />
          <path d="m5 22 5 5-3 3 8 8 3-3 5 5M25 8l5 5 3-3 8 8-3 3 5 5" />
        </>
      ) : (
        <>
          <path d="m15 8 10 5 4-5 8 7-9 13 12 6v7H8v-6l10-9-3-6V8Z" />
          <path d="m18 26 6 5m-9-1 5 5M8 36h15m10-13 6 3" />
        </>
      )}
    </svg>
  );
}
export function Services() {
  return (
    <section
      className="section services"
      id="treino"
      aria-labelledby="services-title"
    >
      <div className="wrap">
        <div className="services-heading tw:flex tw:flex-col tw:items-center">
          <p className="kicker">( Serviços — 02 )</p>
          <h2 className="section-title" id="services-title">
            <span>
              <em>S</em>EU TREINO.
            </span>
            <span>
              <em>S</em>UA EVOLUÇÃO.
            </span>
          </h2>
          <a
            className="button"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conheça as possibilidades
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
        <div className="services-grid">
          <article className="service-featured">
            <Image
              className="service-featured-photo"
              src={portrait}
              alt="Ruaro, em retrato pessoal"
              fill
              sizes="(max-width:700px) 100vw, 760px"
            />
            <div className="service-featured-copy">
              <h3>{content.featured.title}</h3>
              <p>{content.featured.description}</p>
              <a
                className="text-link"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.featured.action}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="training-panel">
              <p className="training-panel-title">Os pilares do treino</p>
              <div className="training-pillars">
                {content.pillars.map((pillar, index) => (
                  <div className="training-pillar" key={pillar}>
                    <span>{pillar}</span>
                    <div
                      className={`pillar-track pillar-track-${index}`}
                      aria-hidden="true"
                    >
                      <span />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
          <div className="service-secondary-list tw:flex tw:flex-col">
            {content.cards.map((card) => (
              <article className="service-secondary" key={card.title}>
                <ServiceIcon kind={card.icon} />
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
                <a
                  className="text-link"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Saiba mais sobre ${card.title.toLowerCase()}`}
                >
                  Saiba mais<span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
