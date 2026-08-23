import './globals.css';
import type { Metadata } from 'next';
import { Inter, Sora, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = 'https://preparaai.com.br';
const title = 'PreparaAI — A plataforma definitiva para conquistar sua vaga na universidade';
const description =
  'Estude para o ENEM com Inteligência Artificial. Trilhas inteligentes, cronograma automático, simulados, correção de redações por IA e acompanhamento de desempenho em tempo real.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s · PreparaAI',
  },
  description,
  keywords: [
    'ENEM',
    'preparação ENEM',
    'estudo para ENEM',
    'correção de redação IA',
    'simulados ENEM',
    'banco de questões',
    'inteligência artificial estudos',
    'PreparaAI',
    'plataforma de estudos',
    'aprovação universidade',
  ],
  authors: [{ name: 'PreparaAI' }],
  creator: 'PreparaAI',
  publisher: 'PreparaAI',
  applicationName: 'PreparaAI',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'PreparaAI',
    title,
    description,
    images: [
      {
        url: '/images/landing.webp',
        width: 1200,
        height: 630,
        alt: 'PreparaAI — A plataforma definitiva para o ENEM',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/landing.webp'],
    creator: '@preparaai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
  category: 'education',
};

export const viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'PreparaAI',
  applicationCategory: 'EducationApplication',
  operatingSystem: 'Web',
  url: siteUrl,
  description,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'BRL',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '4872',
  },
  publisher: {
    '@type': 'Organization',
    name: 'PreparaAI',
    url: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
              <ChatwootLoader />
      </body>
    </html>
  );
}
