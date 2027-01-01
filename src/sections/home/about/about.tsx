'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import portrait from '@/assets/images/pages/home/ruaro/ruaro-portrait.png';
import preparation from '@/assets/images/pages/home/gallery/foco.webp';
import movement from '@/assets/images/pages/home/gallery/movimento.webp';
import { whatsappUrl } from '@/config/contact';
import './about.css';

const steps = [
  {
    number: '01',
    title: 'Comece com uma conversa',
    body: 'Seu ponto de partida importa. Vamos falar sobre sua rotina, seus objetivos e o que você procura com o treino.',
    image: portrait,
    alt: 'Ruaro em uma fotografia pessoal.',
  },
  {
    number: '02',
    title: 'Encontre a sua direção',
    body: 'Entenda o próximo passo e as possibilidades de acompanhamento para dar mais sentido a cada sessão.',
    image: preparation,
    alt: 'Cena ilustrativa de preparação para o treino, com ajuste de uma faixa junto ao rack de pesos.',
  },
  {
    number: '03',
    title: 'Construa a sua rotina',
    body: 'Disciplina se constrói com escolhas possíveis. Um treino de cada vez, respeitando o seu ritmo e cada etapa da jornada.',
    image: movement,
    alt: 'Cena ilustrativa de uma mulher treinando em uma estação de cabos.',
  },
];

function StepMark() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path
        className="about-mark-frame"
        d="M53 13 40 6 12 22v34l28 17 28-17V39"
      />
      <path
        className="about-mark-arrow"
        d="m24 52 14-15 10 9 17-23M52 23h13v13"
      />
      <path className="about-mark-base" d="M24 62h28" />
    </svg>
  );
}

export function About() {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = root.current;
    if (!list) return;
    const rows = Array.from(list.querySelectorAll<HTMLElement>('.about-step'));
    let frame = 0;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      for (const row of rows) {
        const bounds = row.getBoundingClientRect();
        const icon = row.querySelector<HTMLElement>('.about-step-mark');
        const connector = row.querySelector<HTMLElement>('.about-step-line');
        const reveal = clamp(
          (viewport * 0.88 - bounds.top) / (viewport * 0.36),
        );
        const connectorTop =
          connector?.getBoundingClientRect().top ?? bounds.top;
        const connectorHeight =
          connector?.getBoundingClientRect().height ?? bounds.height;
        const line = clamp(
          (viewport * 0.62 - connectorTop) / Math.max(1, connectorHeight),
        );
        row.style.setProperty('--step-reveal', reveal.toFixed(4));
        row.style.setProperty('--step-line-progress', line.toFixed(4));
        row.dataset.revealed = reveal >= 0.98 ? 'true' : 'false';
        if (icon) icon.style.setProperty('--mark-progress', reveal.toFixed(4));
      }
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    const observer = new ResizeObserver(requestUpdate);
    observer.observe(list);
    for (const row of rows) observer.observe(row);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      className="about section"
      id="acompanhamento"
      aria-labelledby="about-title"
    >
      <div className="wrap">
        <div className="about-heading">
          <p className="kicker">Como funciona</p>
          <h2 id="about-title">
            PASSOS SIMPLES PARA COMEÇAR SUA JORNADA COM CONFIANÇA.
          </h2>
        </div>
        <ol ref={root} className="about-steps">
          {steps.map((step) => (
            <li className="about-step" key={step.number}>
              <div
                className="about-step-visual"
                id={`step-image-${step.number}`}
              >
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width:700px) 100vw, (max-width:1100px) 32vw, 340px"
                />
              </div>
              <div className="about-step-panel">
                <div className="about-step-rail" aria-hidden="true">
                  <div className="about-step-mark">
                    <StepMark />
                  </div>
                  <div className="about-step-line">
                    <span />
                  </div>
                </div>
                <div className="about-step-copy">
                  <span className="about-step-number" aria-hidden="true">
                    {step.number}
                  </span>
                  <h3>
                    <button
                      className="about-step-trigger"
                      type="button"
                      aria-controls={`step-image-${step.number}`}
                      aria-label={`Destacar etapa ${step.number}: ${step.title}`}
                      onClick={(event) => event.currentTarget.focus()}
                    >
                      {step.title}
                    </button>
                  </h3>
                  <p>{step.body}</p>
                  {step.number === '01' && (
                    <a
                      className="text-link"
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Vamos conversar<span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
