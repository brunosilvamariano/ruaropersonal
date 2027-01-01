'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import portrait from '@/assets/images/pages/home/ruaro/ruaro-portrait.png';
import profile from '@/assets/images/pages/home/ruaro/ruaro-profile.png';
import { personal } from '@/config/personal';
import './training.css';
const statement =
  'Um treino com direção, disciplina e foco em você. Cada movimento constrói uma rotina mais forte.';
const words = Array.from(statement.matchAll(/\S+\s*/g), (match) => ({
  id: match.index,
  text: match[0],
}));
export function Training() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed || !root.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.fromTo(
            '.intro-word',
            { opacity: 0.25 },
            {
              opacity: 1,
              stagger: 0.12,
              ease: 'none',
              scrollTrigger: {
                trigger: '.intro-statement',
                start: 'top 88%',
                end: 'bottom 42%',
                scrub: true,
              },
            },
          );
        }, root);
        cleanup = () => context.revert();
      },
    );
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return (
    <section
      ref={root}
      className="section training"
      id="sobre"
      aria-labelledby="training-title"
    >
      <div className="wrap">
        <h2 className="intro-statement" id="training-title">
          {words.map((word) => (
            <span className="intro-word" key={word.id}>
              {word.text}
            </span>
          ))}
        </h2>
        <div className="intro-gallery">
          <div className="intro-photo intro-photo-first">
            <Image
              src={portrait}
              alt="Ruaro em sua fotografia ao ar livre"
              fill
              sizes="(max-width:700px) 45vw, 320px"
            />
          </div>
          <div className="intro-feature">
            <div className="intro-feature-copy tw:flex tw:flex-col tw:justify-between">
              <p>
                Onde a força
                <br />
                encontra a disciplina.
              </p>
              <a
                className="intro-profile-button"
                href={personal.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conhecer o perfil de Ruaro"
              >
                <span aria-hidden="true">↗</span>
                <span className="tw:sr-only">Conhecer o perfil de Ruaro</span>
              </a>
            </div>
            <div className="intro-feature-photo">
              <Image
                src={profile}
                alt="Ruaro em sua foto de perfil na academia"
                fill
                sizes="(max-width:700px) 45vw, 280px"
              />
            </div>
          </div>
          <div className="intro-photo intro-photo-third">
            <Image
              src={portrait}
              alt="Outro enquadramento da fotografia de Ruaro"
              fill
              sizes="(max-width:700px) 45vw, 320px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
