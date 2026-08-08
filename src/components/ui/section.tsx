import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  children: ReactNode;
  /** Fundo da secao. `inverse` usa tinta + logo reverse. */
  tone?: 'page' | 'sunken' | 'inverse' | 'surface';
  className?: string;
};

const TONES: Record<NonNullable<SectionProps['tone']>, string> = {
  page: 'bg-page',
  sunken: 'bg-page-sunken',
  surface: 'bg-surface',
  inverse: 'bg-page-inverse text-fg-inverse',
};

export function Section({ id, children, tone = 'page', className = '' }: SectionProps) {
  return (
    <section id={id} className={`${TONES[tone]} py-20 sm:py-24 lg:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

type HeadingProps = {
  eyebrow?: string;
  titulo: string;
  descricao?: string;
  /** Alinhamento do bloco. */
  align?: 'left' | 'center';
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  titulo,
  descricao,
  align = 'left',
  inverse = false,
}: HeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : '';

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow ? (
        <span
          className={`text-xs font-bold uppercase tracking-[0.14em] ${
            inverse ? 'text-accent' : 'text-primary'
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">{titulo}</h2>
      {descricao ? (
        <p
          className={`measure text-lg leading-relaxed ${
            inverse ? 'text-fg-inverse/75' : 'text-fg-muted'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {descricao}
        </p>
      ) : null}
    </div>
  );
}
