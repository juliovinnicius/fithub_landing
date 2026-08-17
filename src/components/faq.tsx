import { Section, SectionHeading } from '@/components/ui/section';
import { FAQ } from '@/lib/content';

export function Faq() {
  return (
    <Section tone="sunken">
      <SectionHeading eyebrow="Dúvidas" titulo="O que perguntam antes de fechar" />

      <div className="mt-10 flex flex-col gap-3">
        {FAQ.map((item) => (
          /* Sem `name` compartilhado de proposito: accordion exclusivo fecharia a
             resposta anterior, e quem esta avaliando compra quer comparar duas. */
          <details
            key={item.pergunta}
            className="group rounded-card-lg border border-line bg-surface px-6 py-5 open:border-line-strong sm:px-8"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold tracking-tight [&::-webkit-details-marker]:hidden">
              {item.pergunta}
              <span
                aria-hidden
                className="mt-1 shrink-0 text-2xl leading-none text-primary transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="measure mt-4 leading-relaxed text-fg-muted">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
