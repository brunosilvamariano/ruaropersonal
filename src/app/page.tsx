import { Hero } from '@/sections/home/hero/hero';
import { Training } from '@/sections/home/training/training';
import { Services } from '@/sections/home/services/services';
import { About } from '@/sections/home/about/about';
import { Gallery } from '@/sections/home/gallery/gallery';
import { Faq } from '@/sections/home/faq/faq';
import { Contact } from '@/sections/home/contact/contact';
import { siteStructuredData } from '@/config/metadata';
export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático com < escapado conforme o guia do Next.js.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(siteStructuredData).replaceAll('<', '\\u003c'),
        }}
      />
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
