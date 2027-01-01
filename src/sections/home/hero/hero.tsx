import Image from 'next/image';
import portrait from '@/assets/images/pages/home/ruaro/ruaro-portrait.png';
import { whatsappUrl } from '@/config/contact';
import './hero.css';
export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-photo">
        <Image
          src={portrait}
          alt="Ruaro, em uma fotografia pessoal"
          fill
          preload
          sizes="(max-width: 700px) 100vw, 65vw"
          quality={85}
        />
      </div>
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-content">
        <div className="hero-intro tw:flex tw:items-center tw:gap-3">
          <span className="live-dot" /> MAIS INTENÇÃO EM CADA REPETIÇÃO
        </div>
        <h1 id="hero-title">
          TREINE COM
          <br />
          <span>PROPÓSITO.</span>
        </h1>
        <div className="hero-bottom">
          <p>
            O seu próximo passo começa aqui.
            <br />
            Força, constância e uma rotina que faz sentido para você.
          </p>
          <a
            className="button"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Começar uma conversa
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <a
            className="hero-scroll"
            href="#treino"
            aria-label="Explorar a página"
          >
            EXPLORE <span aria-hidden="true">↓</span>
          </a>
        </div>
        <span className="hero-side">RUARO — PERSONAL TRAINING</span>
      </div>
    </section>
  );
}
