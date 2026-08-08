import Image from 'next/image';

import { CtaLink } from '@/components/ui/cta';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-page pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Simbolo da marca como marca d'agua — opacidade baixa, nunca compete com o texto */}
      <Image
        src="/brand/fithub-mark-color.svg"
        alt=""
        aria-hidden
        width={120}
        height={70}
        className="pointer-events-none absolute -right-16 top-24 hidden w-[520px] max-w-none opacity-[0.04] lg:block"
      />

      <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
        <div className="flex flex-col items-start gap-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary">
            Empresas e condomínios
          </span>

          <h1 className="text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Treino personalizado com educador físico de verdade.{' '}
            <span className="text-primary">Para toda a sua empresa.</span>
          </h1>

          <p className="measure text-lg leading-relaxed text-fg-muted sm:text-xl">
            Anamnese, plano individualizado e acompanhamento profissional — no app que seus
            colaboradores usam todo dia.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <CtaLink href="#contato">Agendar demonstração</CtaLink>
            <CtaLink href="#planos" variant="outline">
              Ver planos
            </CtaLink>
          </div>

          <dl className="mt-2 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-line pt-7 sm:grid-cols-3">
            {[
              { termo: 'Anamnese', desc: 'lida por educador físico' },
              { termo: 'Plano individual', desc: 'ajustado todo mês' },
              { termo: 'Relatórios', desc: 'agregados e anônimos' },
            ].map((item) => (
              <div key={item.termo}>
                <dt className="text-sm font-bold text-fg">{item.termo}</dt>
                <dd className="text-sm text-fg-muted">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <AppPreview />
      </div>
    </section>
  );
}

/**
 * Representacao ilustrativa da interface do app.
 * TODO: trocar por screenshots reais exportados do fithub_atleta (Flutter).
 */
function AppPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] lg:mx-0 lg:ml-auto">
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-accent/25 blur-3xl" aria-hidden />

      <div className="rounded-[2.25rem] border border-line-strong bg-page-inverse p-3 shadow-2xl">
        <div className="overflow-hidden rounded-[1.75rem] bg-page">
          {/* Topo */}
          <div className="flex items-center justify-between bg-primary px-5 pb-6 pt-7 text-primary-ink">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-ink/60">
                Terça-feira
              </p>
              <p className="mt-1 text-xl font-extrabold tracking-tight">Treino B · Superior</p>
            </div>
            <div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-full bg-streak text-white">
              <span className="text-base font-extrabold leading-none">12</span>
              <span className="text-[9px] font-bold uppercase leading-none">dias</span>
            </div>
          </div>

          {/* Exercicios */}
          <div className="flex flex-col gap-3 px-5 py-5">
            {[
              { nome: 'Supino reto', detalhe: '4 × 8 · 40 kg', feito: true },
              { nome: 'Remada curvada', detalhe: '4 × 10 · 35 kg', feito: true },
              { nome: 'Desenvolvimento', detalhe: '3 × 12 · 14 kg', feito: false },
              { nome: 'Rosca direta', detalhe: '3 × 12 · 12 kg', feito: false },
            ].map((ex) => (
              <div
                key={ex.nome}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3"
              >
                <span
                  aria-hidden
                  className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black ${
                    ex.feito
                      ? 'bg-success text-white'
                      : 'border-2 border-line-strong text-transparent'
                  }`}
                >
                  ✓
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-fg">{ex.nome}</p>
                  <p className="text-xs text-fg-muted">{ex.detalhe}</p>
                </div>
              </div>
            ))}

            {/* Progresso da semana */}
            <div className="mt-1 rounded-2xl bg-accent px-4 py-3.5 text-accent-ink">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">Meta da semana</span>
                <span className="text-sm font-extrabold">3 / 4</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-accent-ink/15">
                <div className="h-full w-3/4 rounded-full bg-accent-ink" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-fg-subtle lg:text-left">
        Ilustração da interface do app FitHub.
      </p>
    </div>
  );
}
