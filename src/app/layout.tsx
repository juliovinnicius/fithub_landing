import type { Metadata, Viewport } from 'next';
import { Inter_Tight } from 'next/font/google';

import { CONTATO, PRECO_ENTRADA_EMPRESAS as precoDeEntrada } from '@/lib/content';
import { SITE_URL as siteUrl } from '@/lib/site';

import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const descricao =
  'Programa de acompanhamento físico personalizado para empresas e condomínios: anamnese, plano individualizado por educador físico, acompanhamento no app e relatórios de adesão agregados.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'FitHub · Treino personalizado com educador físico para empresas e condomínios',
    template: '%s · FitHub',
  },
  description: descricao,
  keywords: [
    'saúde corporativa',
    'bem-estar corporativo',
    'academia de condomínio',
    'personal trainer para empresas',
    'benefício de saúde',
    'educador físico',
  ],
  authors: [{ name: 'FitHub' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'FitHub',
    title: 'Treino personalizado com educador físico de verdade',
    description: descricao,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FitHub · Acompanhamento físico para empresas e condomínios',
    description: descricao,
  },
  icons: {
    icon: [
      { url: '/brand/fithub-icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/brand/fithub-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/brand/fithub-icon-192.png',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0F3D2E',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organizacao`,
      name: 'FitHub',
      url: siteUrl,
      logo: `${siteUrl}/brand/fithub-icon-512.png`,
      description: descricao,
      areaServed: 'BR',
      email: CONTATO.email,
    },
    {
      '@type': 'Service',
      name: 'FitHub para empresas e condomínios',
      serviceType: 'Programa de acompanhamento físico corporativo',
      provider: { '@id': `${siteUrl}/#organizacao` },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      description: descricao,
      /**
       * Preco de entrada declarado. Se PLANOS_EMPRESAS mudar, este numero muda —
       * anunciar preco que nao existe na pagina gera penalidade de rich result.
       */
      offers: {
        '@type': 'Offer',
        priceCurrency: 'BRL',
        price: precoDeEntrada,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'BRL',
          price: precoDeEntrada,
          unitText: 'MÊS',
        },
        url: `${siteUrl}/#planos`,
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={interTight.variable}>
      <body className="font-sans antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:font-bold focus:text-primary-ink"
        >
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
