'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { CtaLink } from '@/components/ui/cta';
import { NAV } from '@/lib/content';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || aberto
          ? 'border-b border-line bg-page/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/" aria-label="FitHub — página inicial" className="shrink-0">
          <Image
            src="/brand/fithub-logo-horizontal.svg"
            alt="FitHub"
            width={520}
            height={120}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-fg-muted transition-colors hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CtaLink href="#contato" className="hidden px-5 py-2.5 text-sm sm:inline-flex">
            Agendar demonstração
          </CtaLink>

          <button
            type="button"
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setAberto((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line-strong lg:hidden"
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-fg transition-transform duration-200 ${
                  aberto ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 block h-0.5 w-5 bg-fg transition-transform duration-200 ${
                  aberto ? 'bottom-1.5 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {aberto ? (
        <nav
          id="menu-mobile"
          aria-label="Navegação principal"
          className="border-t border-line bg-page px-5 pb-6 pt-2 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setAberto(false)}
                  className="block border-b border-line py-4 text-base font-semibold text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <CtaLink
            href="#contato"
            className="mt-6 w-full"
            onClick={() => setAberto(false)}
          >
            Agendar demonstração
          </CtaLink>
        </nav>
      ) : null}
    </header>
  );
}
