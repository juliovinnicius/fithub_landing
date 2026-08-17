import Image from 'next/image';
import Link from 'next/link';

import { CONTATO, NAV } from '@/lib/content';

export function SiteFooter() {
  // Avaliado no build. A pagina e estatica, entao o ano acompanha o deploy —
  // melhor que um literal que envelhece em silencio no dia 1o de janeiro.
  const ano = new Date().getFullYear();

  return (
    <footer className="border-t border-fg-inverse/12 bg-page-inverse text-fg-inverse">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Image
            src="/brand/fithub-logo-horizontal-reverse.svg"
            alt="FitHub"
            width={520}
            height={120}
            className="h-9 w-auto"
          />
          <p className="max-w-xs text-sm leading-relaxed text-fg-inverse/60">
            Acompanhamento físico personalizado para empresas e condomínios, com educador físico
            registrado no CREF.
          </p>
        </div>

        <nav aria-label="Seções do site" className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-wider text-fg-inverse/40">Navegar</p>
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-fg-inverse/75 transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-wider text-fg-inverse/40">Contato</p>
          <a
            href={`mailto:${CONTATO.email}`}
            className="text-sm text-fg-inverse/75 transition-colors hover:text-accent"
          >
            {CONTATO.email}
          </a>
          <Link
            href="/privacidade"
            className="text-sm text-fg-inverse/75 transition-colors hover:text-accent"
          >
            Política de Privacidade
          </Link>
          <Link
            href="/termos"
            className="text-sm text-fg-inverse/75 transition-colors hover:text-accent"
          >
            Termos de Uso
          </Link>
        </div>
      </div>

      <div className="border-t border-fg-inverse/12">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-6 text-xs text-fg-inverse/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {ano} {CONTATO.razaoSocial}. Todos os direitos reservados.
          </p>
          {/* Renderiza so quando houver CNPJ real em CONTATO. Numero placeholder
              visivel em producao custa mais credibilidade do que a ausencia dele. */}
          {CONTATO.cnpj ? <p>CNPJ {CONTATO.cnpj}</p> : null}
        </div>
      </div>
    </footer>
  );
}
