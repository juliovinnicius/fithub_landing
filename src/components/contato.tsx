import { LeadForm } from '@/components/lead-form';
import { Section } from '@/components/ui/section';
import { CONTATO } from '@/lib/content';

export function Contato() {
  return (
    <Section id="contato" tone="inverse">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
            Vamos conversar
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            Uma conversa de 30 minutos resolve
          </h2>
          <p className="measure text-lg leading-relaxed text-fg-inverse/75">
            Mostramos o app por dentro, o modelo de acompanhamento e um exemplo de relatório de
            adesão. Se fizer sentido, montamos a proposta na mesma semana.
          </p>

          <ul className="mt-2 flex flex-col gap-4">
            {[
              'Demonstração do app e do fluxo do educador físico',
              'Exemplo de relatório agregado, como você receberia',
              'Proposta com preço fechado para o seu tamanho',
            ].map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-fg-inverse/80">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-2 text-sm text-fg-inverse/55">
            Prefere escrever?{' '}
            <a
              href={`mailto:${CONTATO.email}`}
              className="font-semibold text-accent underline underline-offset-4"
            >
              {CONTATO.email}
            </a>
          </p>
        </div>

        <div className="rounded-card-lg border border-fg-inverse/12 bg-fg-inverse/4 p-6 sm:p-8">
          <LeadForm />
        </div>
      </div>
    </Section>
  );
}
