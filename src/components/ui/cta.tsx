import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'accent' | 'primary' | 'outline' | 'outline-inverse';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold tracking-tight transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60';

/** Lima e escassa: use `accent` so no CTA principal de cada tela. */
const VARIANTS: Record<Variant, string> = {
  accent: 'bg-accent text-accent-ink hover:bg-accent-hover',
  primary: 'bg-primary text-primary-ink hover:bg-primary-hover',
  outline: 'border-2 border-line-strong text-fg hover:border-primary hover:text-primary',
  'outline-inverse':
    'border-2 border-fg-inverse/25 text-fg-inverse hover:border-fg-inverse/60',
};

export function CtaLink({
  href,
  variant = 'accent',
  children,
  className = '',
  ...rest
}: { href: string; variant?: Variant; children: ReactNode; className?: string } & Omit<
  ComponentProps<typeof Link>,
  'href' | 'className' | 'children'
>) {
  return (
    <Link href={href} className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function CtaButton({
  variant = 'accent',
  children,
  className = '',
  ...rest
}: { variant?: Variant; children: ReactNode } & ComponentProps<'button'>) {
  return (
    <button className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
