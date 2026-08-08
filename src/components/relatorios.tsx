import { Section, SectionHeading } from '@/components/ui/section';
import { RELATORIOS } from '@/lib/content';

export function Relatorios() {
  return (
    <Section tone="inverse">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-20">
        <div>
          <SectionHeading
            inverse
            eyebrow="Para quem contrata"
            titulo="Você mede a adesão. Sem nunca ver o dado de ninguém."
            descricao="Dado de saúde é da pessoa, e fica entre ela e o educador físico. O contratante acompanha o programa por indicadores agregados e anonimizados."
          />

          <div className="mt-8 rounded-card-lg border border-accent/30 bg-accent/10 p-6">
            <p className="text-sm font-bold uppercase tracking-wider text-accent">
              Privacidade por padrão
            </p>
            <p className="mt-3 leading-relaxed text-fg-inverse/80">
              Nenhum relatório permite identificar uma pessoa. Anamnese, restrições, lesões e
              medidas nunca são compartilhadas com a empresa, o síndico ou a administradora — é
              exigência da LGPD e decisão de produto nossa. Grupos com poucos participantes são
              agregados para impedir reidentificação.
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-fg-inverse/50">
            No seu relatório
          </p>
          <ul className="mt-5 flex flex-col">
            {RELATORIOS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-4 border-b border-fg-inverse/12 py-4 text-lg font-semibold last:border-b-0"
              >
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
