import { Hero } from '@/sections/home/hero/hero';
import { Training } from '@/sections/home/training/training';
import { Services } from '@/sections/home/services/services';
import { About } from '@/sections/home/about/about';
import { Gallery } from '@/sections/home/gallery/gallery';
import { Faq } from '@/sections/home/faq/faq';
import { Contact } from '@/sections/home/contact/contact';
export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <Hero />
      <Training />
      <Services />
      <About />
      <Gallery />
      <Faq />
      <Contact />
    </main>
  );
}
