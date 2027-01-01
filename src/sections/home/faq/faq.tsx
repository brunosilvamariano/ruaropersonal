import './faq.css';
import { contact } from '@/config/contact';
const questions = [
  [
    'Estou começando agora. Podemos conversar?',
    'Sim. Conte como é a sua rotina e quais são seus objetivos. A conversa inicial é o momento de entender o seu ponto de partida e pensar no próximo passo.',
  ],
  [
    'Como funciona o primeiro contato?',
    `Envie uma mensagem pelo WhatsApp ${contact.whatsappDisplay} contando um pouco sobre você e o que procura com o treino. A partir daí, vocês podem conversar sobre as possibilidades de atendimento.`,
  ],
  [
    'Como saber sobre atendimento e valores?',
    'Consulte diretamente pelo WhatsApp as modalidades disponíveis, a região de atendimento e os valores antes de contratar.',
  ],
  [
    'Onde acompanho o dia a dia do Ruaro?',
    'No Instagram @ruaro.78 você encontra o perfil e pode acompanhar as publicações diretamente por lá.',
  ],
  [
    'O que contar na primeira mensagem?',
    'Conte qual é o seu objetivo, se você já treina e como o exercício cabe na sua semana. Essas informações ajudam a começar a conversa.',
  ],
  [
    'Preciso ter um objetivo definido?',
    'Você pode começar falando do que gostaria de mudar na sua rotina e do que mais gosta de fazer. A primeira conversa também serve para organizar essas ideias.',
  ],
  [
    'Em quanto tempo posso perceber uma evolução?',
    'Cada trajetória tem seu ritmo. Frequência, experiência e rotina influenciam o processo. Por isso, não existe um prazo ou resultado igual para todas as pessoas.',
  ],
];
export function Faq() {
  return (
    <section className="section faq" id="duvidas" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 id="faq-title">
          DÚVIDAS
          <br />
          FREQUENTES.
        </h2>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question} name="ruaro-faq">
              <summary>
                {question}
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
