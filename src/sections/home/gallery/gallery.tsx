'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { galleryImages } from './gallery.content';
import './gallery.css';
export function Gallery() {
  const track = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setEdges({
        start: el.scrollLeft <= 2,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);
  function scrollTo(left: number) {
    track.current?.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }
  function move(direction: number) {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild;
    if (!card) return;
    scrollTo(el.scrollLeft + direction * card.getBoundingClientRect().width);
  }
  return (
    <section
      className="gallery section"
      id="galeria"
      aria-labelledby="gallery-title"
    >
      <div className="wrap gallery-heading">
        <div>
          <h2 id="gallery-title">TREINO EM FOCO.</h2>
          <p className="gallery-description">
            Força nos detalhes. Foco em cada movimento. Um olhar para o universo
            do treino e para a constância que se constrói todos os dias.
          </p>
        </div>
        <div className="gallery-controls tw:flex tw:gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={edges.start}
            aria-label="Foto anterior"
            aria-controls="gallery-track"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={edges.end}
            aria-label="Próxima foto"
            aria-controls="gallery-track"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
      <p className="tw:sr-only" id="gallery-instructions">
        Use as setas para navegar pelas imagens. Home volta ao início e End leva
        ao fim. Você também pode deslizar a faixa.
      </p>
      <section
        ref={track}
        className="gallery-track"
        id="gallery-track"
        aria-label="Fotografias ilustrativas do universo do treino"
        aria-describedby="gallery-instructions"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: A horizontal scroll region must be keyboard focusable.
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            move(e.key === 'ArrowRight' ? 1 : -1);
          } else if (e.key === 'Home' || e.key === 'End') {
            e.preventDefault();
            scrollTo(e.key === 'Home' ? 0 : e.currentTarget.scrollWidth);
          }
        }}
      >
        {galleryImages.map((item) => (
          <figure className="gallery-card" key={item.id}>
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width:700px) 82vw, (max-width:1100px) 44vw, 27vw"
            />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </section>
      <p className="wrap gallery-caption">
        Cenas ilustrativas do universo do treino.
      </p>
    </section>
  );
}
