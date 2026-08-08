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
    </>
  );
}
