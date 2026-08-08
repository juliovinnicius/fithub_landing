import { Section, SectionHeading } from '@/components/ui/section';
import { PROBLEMAS } from '@/lib/content';

export function Problema() {
  return (
    <Section tone="sunken">
      <SectionHeading
        eyebrow="O problema"
        titulo="Dar acesso não é dar acompanhamento"
        descricao="A maioria dos programas de bem-estar para na entrega do acesso. É por isso que a adesão morre no primeiro mês."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PROBLEMAS.map((item, i) => (
          <article
            key={item.titulo}
            className="flex flex-col gap-3 rounded-card-lg border border-line bg-surface p-7"
          >
            <span
              aria-hidden
              className="text-sm font-black tabular-nums text-fg-subtle"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="text-xl">{item.titulo}</h3>
            <p className="leading-relaxed text-fg-muted">{item.texto}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
