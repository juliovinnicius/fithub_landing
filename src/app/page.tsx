import { AppFeatures } from '@/components/app-features';
import { ComoFunciona } from '@/components/como-funciona';
import { Contato } from '@/components/contato';
import { Faq } from '@/components/faq';
import { Hero } from '@/components/hero';
import { Planos } from '@/components/planos';
import { Problema } from '@/components/problema';
import { Relatorios } from '@/components/relatorios';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Trilhas } from '@/components/trilhas';
import { FAQ } from '@/lib/content';

/**
 * FAQPage vive aqui, nao no layout: o schema so vale na pagina que realmente
 * exibe as perguntas. Reaproveita FAQ de content.ts para nao divergir do texto.
 */
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.pergunta,
    acceptedAnswer: { '@type': 'Answer', text: item.resposta },
  })),
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <Problema />
        <ComoFunciona />
        <Trilhas />
        <AppFeatures />
        <Relatorios />
        <Planos />
        <Faq />
        <Contato />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
