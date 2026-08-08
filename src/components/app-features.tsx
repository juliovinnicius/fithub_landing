import { Section, SectionHeading } from '@/components/ui/section';
import { FEATURES_APP } from '@/lib/content';

export function AppFeatures() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Para o atleta"
        titulo="O que a pessoa recebe no app"
        descricao="Tudo o que o educador físico prescreve chega organizado, no bolso, todo dia."
      />

      <div className="mt-12 grid gap-px overflow-hidden rounded-card-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES_APP.map((f) => (
          <article key={f.titulo} className="flex flex-col gap-2 bg-surface p-7">
            <h3 className="text-lg">{f.titulo}</h3>
            <p className="text-sm leading-relaxed text-fg-muted">{f.texto}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
