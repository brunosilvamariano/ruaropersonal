import { personal } from '@/config/personal';
import { whatsappUrl } from '@/config/contact';
import './contact.css';
export function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div className="contact-main">
          <h2 className="section-title" id="contact-title">
            <em>C</em>OMECE
            <br />
            SEU PRÓXIMO
            <br />
            CAPÍTULO.
          </h2>
          <a
            className="button"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversar com o Ruaro
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
        <nav className="contact-nav" aria-label="Links rápidos">
          <h3>Navegue</h3>
          <a href="#sobre">Sobre</a>
          <a href="#treino">Seu treino</a>
          <a href="#acompanhamento">Acompanhamento</a>
          <a href="#galeria">Galeria</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <div className="contact-social">
          <h3>Instagram</h3>
          <a
            href={personal.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            {personal.handle}
            <span aria-hidden="true">↗</span>
          </a>
          <p>
            O primeiro passo
            <br />é uma boa conversa.
          </p>
        </div>
      </div>
    </section>
  );
}
