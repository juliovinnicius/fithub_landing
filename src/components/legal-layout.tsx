import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/site-footer';

export function LegalLayout({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-page">
        <div className="mx-auto w-full max-w-6xl px-5 py-5 sm:px-8">
          <Link href="/" aria-label="FitHub — página inicial">
            <Image
              src="/brand/fithub-logo-horizontal.svg"
              alt="FitHub"
              width={520}
              height={120}
              className="h-8 w-auto"
            />
          </Link>
        </div>
      </header>

      <main id="conteudo" className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <h1 className="text-3xl sm:text-4xl">{titulo}</h1>

        <div
          className="mt-10 flex flex-col gap-6 leading-relaxed text-fg-muted
            [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:text-fg
            [&_strong]:text-fg"
        >
          {children}
        </div>

        <Link
          href="/"
          className="mt-14 inline-flex text-sm font-bold text-primary underline underline-offset-4"
        >
          ← Voltar para a página inicial
        </Link>
      </main>

      <SiteFooter />
    </>
  );
}
