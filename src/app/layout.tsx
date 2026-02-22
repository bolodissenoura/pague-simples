import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://paguesimples.com.br'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Pague Simples | Infraestrutura Financeira para Empresas',
    template: '%s | Pague Simples',
  },

  description: 'Estruturamos operações de Embedded Finance e Banking as a Service para empresas que desejam internalizar serviços financeiros. Transforme sua base de clientes em um ecossistema financeiro próprio.',

  keywords: [
    'embedded finance',
    'banking as a service',
    'baas',
    'infraestrutura financeira',
    'conta digital white label',
    'processamento de pagamentos',
    'antecipação de recebíveis',
    'fintech b2b',
    'serviços financeiros empresariais',
    'ecossistema financeiro',
    'white label banking',
    'plataforma financeira',
  ],

  authors: [{ name: 'Pague Simples' }],
  creator: 'Pague Simples',
  publisher: 'Pague Simples',

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/',
    },
  },

  // OpenGraph - Otimizado para WhatsApp, LinkedIn, Facebook
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Pague Simples',
    title: 'Sua empresa processa pagamentos. Mas quem captura a margem?',
    description: 'Empresas líderes estão internalizando serviços financeiros para capturar receita, dados e controle operacional. Estruturamos essa transição com metodologia comprovada.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pague Simples - Infraestrutura Financeira para Empresas',
        type: 'image/png',
      },
      // Imagem quadrada para WhatsApp
      {
        url: '/og-image-square.png',
        width: 600,
        height: 600,
        alt: 'Pague Simples - Embedded Finance',
        type: 'image/png',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Sua empresa processa pagamentos. Mas quem captura a margem?',
    description: 'Estruturamos operações de Embedded Finance para empresas que desejam internalizar serviços financeiros e capturar margem própria.',
    images: ['/og-image.png'],
    creator: '@paguesimples',
    site: '@paguesimples',
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Verification
  verification: {
    google: 'google-site-verification-code', // Substituir pelo código real
    // yandex: 'yandex-verification-code',
    // bing: 'bing-verification-code',
  },

  // App específicos
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Pague Simples',
  },

  // Categoria do site
  category: 'finance',
}

// Schema.org JSON-LD para SEO estruturado
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Pague Simples',
  description: 'Infraestrutura Financeira e Embedded Finance para empresas',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  sameAs: [
    'https://linkedin.com/company/paguesimples',
    'https://twitter.com/paguesimples',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    availableLanguage: ['Portuguese'],
  },
  areaServed: {
    '@type': 'Country',
    name: 'Brazil',
  },
  serviceType: [
    'Embedded Finance',
    'Banking as a Service',
    'Processamento de Pagamentos',
    'Conta Digital White Label',
    'Antecipação de Recebíveis',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Preconnect para fontes */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
