import { CtaLink } from '@/components/ui/cta';
import { Section, SectionHeading } from '@/components/ui/section';
import { TRILHAS } from '@/lib/content';

export function Trilhas() {
  return (
    <Section tone="sunken">
      <SectionHeading
        eyebrow="Duas frentes"
        titulo="Mesma operação, linguagens diferentes"
        descricao="Empresa e condomínio compram por motivos distintos. O programa por trás é o mesmo — a conversa, não."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {TRILHAS.map((trilha) => (
          <article
            key={trilha.id}
            id={trilha.id}
            className="flex scroll-mt-28 flex-col gap-6 rounded-card-lg border border-line bg-surface p-8 sm:p-10"
          >
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                {trilha.eyebrow}
              </span>
              <h3 className="text-2xl sm:text-3xl">{trilha.titulo}</h3>
              <p className="leading-relaxed text-fg-muted">{trilha.resumo}</p>
            </div>

            <div className="rounded-card bg-page-sunken px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-fg-subtle">
                Quem decide
              </p>
              <p className="mt-1 text-sm font-semibold text-fg">{trilha.comprador}</p>
            </div>

            <ul className="flex flex-col gap-3">
              {trilha.dores.map((dor) => (
                <li key={dor} className="flex gap-3 leading-relaxed text-fg-muted">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {dor}
                </li>
              ))}
            </ul>

            {/* data-tipo-preset e lido pelo LeadForm para pre-selecionar o tipo */}
            <CtaLink
              href="#contato"
              variant="primary"
              data-tipo-preset={trilha.tipo}
              className="mt-auto w-full sm:w-auto"
            >
              {trilha.cta}
            </CtaLink>
          </article>
        ))}
      </div>
    </Section>
  );
}
