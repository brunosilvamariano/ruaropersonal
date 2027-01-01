'use client';
import { useState, useRef } from 'react';
import { personal } from '@/config/personal';
import { whatsappUrl } from '@/config/contact';
import './header.css';
const links = [
  ['Início', '#inicio'],
  ['Seu treino', '#treino'],
  ['Sobre', '#sobre'],
  ['Galeria', '#galeria'],
  ['Dúvidas', '#duvidas'],
  ['Contato', '#contato'],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="header">
      <div className="wrap header-inner tw:flex tw:items-center tw:justify-between">
        <a className="wordmark" href="/#inicio" aria-label="Ruaro — início">
          RUARO<span>.</span>
        </a>
        <span className="header-caption">
          PERSONAL TRAINING
          <br />
          DISCIPLINA. TODOS OS DIAS.
        </span>
        <nav
          className="desktop-nav tw:flex tw:gap-6"
          aria-label="Navegação principal"
        >
          {links.map(([text, url]) => (
            <a key={url} href={url}>
              {text}
            </a>
          ))}
        </nav>
        <a
          className="button header-cta"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Vamos conversar{' '}
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          {' '}
          {open ? 'Fechar −' : 'Menu +'}{' '}
        </button>
      </div>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="Navegação mobile"
        hidden={!open}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        {links.map(([text, url]) => (
          <a key={url} href={url} onClick={() => setOpen(false)}>
            {text} <span aria-hidden="true">↗</span>
          </a>
        ))}
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Conversar no WhatsApp ↗
        </a>
        <a href={personal.instagram} target="_blank" rel="noopener noreferrer">
          Conversar no Instagram ↗
        </a>
      </nav>
    </header>
  );
}
