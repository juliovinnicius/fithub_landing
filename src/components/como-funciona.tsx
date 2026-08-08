import { Section, SectionHeading } from '@/components/ui/section';
import { ETAPAS } from '@/lib/content';

export function ComoFunciona() {
  return (
    <Section id="como-funciona">
      <SectionHeading
        eyebrow="Como funciona"
        titulo="Nove etapas, e um profissional em duas delas"
        descricao="O app organiza e entrega. Quem analisa, prescreve e responde é um educador físico registrado no CREF."
      />

      <ol className="mt-14 grid gap-x-10 gap-y-2 md:grid-cols-2">
        {ETAPAS.map((etapa, i) => (
          <li key={etapa.titulo} className="relative flex gap-5 pb-8 last:pb-0">
            {/* linha vertical conectando as etapas */}
            {i < ETAPAS.length - 1 ? (
              <span
                aria-hidden
                className="absolute left-[1.375rem] top-12 h-[calc(100%-2rem)] w-px bg-line"
              />
            ) : null}

            <span
              aria-hidden
              className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-black tabular-nums ${
                etapa.destaque
                  ? 'bg-primary text-primary-ink'
                  : 'border-2 border-line-strong bg-page text-fg-muted'
              }`}
            >
              {i + 1}
            </span>

            <div className="pt-1.5">
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg">
                {etapa.titulo}
                {etapa.destaque ? (
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-accent-ink">
                    Educador físico
                  </span>
                ) : null}
              </h3>
              <p className="mt-1.5 leading-relaxed text-fg-muted">{etapa.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
