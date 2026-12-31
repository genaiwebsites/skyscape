import type { Metadata, Viewport } from 'next';
import { B612_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

const erode = localFont({
  src: [
    { path: './fonts/Erode-Light.woff2', weight: '300', style: 'normal' },
    { path: './fonts/Erode-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Erode-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Erode-Semibold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-erode',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const switzer = localFont({
  src: [
    { path: './fonts/Switzer-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Switzer-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Switzer-Semibold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-switzer',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

const b612Mono = B612_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-b612-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.skyscapephoto.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Skyscape Photography | Kshitiz Bathwal · Aerial Landscape Photography',
    template: '%s | Skyscape Photography',
  },
  description:
    'Aerial landscape photography across India, flown between 30 and 299 metres above ground level by drone pilot Kshitiz Bathwal.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Skyscape Photography',
    title: 'Skyscape Photography | Kshitiz Bathwal · Aerial Landscape Photography',
    description:
      'Aerial landscape photography across India, flown between 30 and 299 metres above ground level by drone pilot Kshitiz Bathwal.',
    images: [
      {
        url: `${siteUrl}/og/skyscape-og-1200x630.jpg`,
        secureUrl: `${siteUrl}/og/skyscape-og-1200x630.jpg`,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Skyscape Photography | Aerial Landscape Photography by Kshitiz Bathwal',
      },
      {
        url: `${siteUrl}/og/skyscape-brand-square-1024.png`,
        secureUrl: `${siteUrl}/og/skyscape-brand-square-1024.png`,
        width: 1024,
        height: 1024,
        type: 'image/png',
        alt: 'Skyscape Photography Official Brand Mark',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skyscape Photography | Kshitiz Bathwal · Aerial Landscape Photography',
    description:
      'Aerial landscape photography across India by drone pilot Kshitiz Bathwal.',
    images: [
      {
        url: `${siteUrl}/og/skyscape-og-1200x630.jpg`,
        secureUrl: `${siteUrl}/og/skyscape-og-1200x630.jpg`,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Skyscape Photography | Aerial Landscape Photography by Kshitiz Bathwal',
      },
      {
        url: `${siteUrl}/og/skyscape-brand-square-1024.png`,
        secureUrl: `${siteUrl}/og/skyscape-brand-square-1024.png`,
        width: 1024,
        height: 1024,
        type: 'image/png',
        alt: 'Skyscape Photography Official Brand Mark',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/favicons/favicon-circle-dark.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
      { url: '/icons/favicons/favicon-circle-light.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/icons/favicons/favicon-circle-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icons/favicons/favicon-circle-320.png', sizes: '320x320', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0D0F',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${erode.variable} ${switzer.variable} ${b612Mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Preload critical LCP Hero Photograph */}
        <link
          rel="preload"
          as="image"
          href="/images/hero/mauritius-coastal-drone-photography-skyscape.jpg"
          fetchPriority="high"
        />
        {/* JSON-LD Structured Data Schema for Knowledge Graph, AI Citations & Licensable Badges */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.skyscapephoto.com/#website',
                  url: 'https://www.skyscapephoto.com',
                  name: 'Skyscape Photography',
                  description:
                    'Fine art aerial landscape photography across India, flown between 30 and 299 metres above ground level by drone pilot Kshitiz Bathwal.',
                  publisher: {
                    '@id': 'https://www.skyscapephoto.com/#person',
                  },
                },
                {
                  '@type': 'Person',
                  '@id': 'https://www.skyscapephoto.com/#person',
                  name: 'Kshitiz Bathwal',
                  jobTitle: ['Aerial Landscape Photographer', 'Licensed Drone Pilot', 'Software Engineer'],
                  url: 'https://www.skyscapephoto.com',
                  image: 'https://www.skyscapephoto.com/images/skyscape-drone-pilot-profile.jpg',
                  sameAs: ['https://www.instagram.com/skyscape_photography/'],
                  description:
                    'Aerial landscape photographer and licensed UAS pilot capturing unseen natural topographies across 14+ Indian states and global coastal frontiers.',
                },
                {
                  '@type': 'ProfessionalService',
                  '@id': 'https://www.skyscapephoto.com/#service',
                  name: 'Skyscape Photography',
                  url: 'https://www.skyscapephoto.com',
                  logo: 'https://www.skyscapephoto.com/brand/marks/skyscape-logo-512.png',
                  image: 'https://www.skyscapephoto.com/og/skyscape-og-1200x630.jpg',
                  priceRange: '$$',
                  founder: {
                    '@id': 'https://www.skyscapephoto.com/#person',
                  },
                  areaServed: {
                    '@type': 'Country',
                    name: 'India',
                  },
                  serviceType: [
                    'Aerial Landscape Photography',
                    'Fine Art Drone Prints',
                    'Commercial Drone Cinematography',
                    'Visual Land & Topography Surveys',
                  ],
                },
                {
                  '@type': 'ImageGallery',
                  name: 'Skyscape Photography Portfolio: Descent from 299m AGL',
                  description:
                    'Telemetric aerial landscape portfolio curated by elevation above ground level (AGL).',
                  author: {
                    '@id': 'https://www.skyscapephoto.com/#person',
                  },
                  hasPart: [
                    {
                      '@type': 'Photograph',
                      name: 'Where Volcanic Ridge Meets Sapphire Lagoon (Macondé Peak)',
                      caption: 'Macondé Peak hairpin ridge and turquoise lagoon in Mauritius from 168m AGL',
                      contentUrl: 'https://www.skyscapephoto.com/images/hero/mauritius-coastal-drone-photography-skyscape.jpg',
                      creator: { '@id': 'https://www.skyscapephoto.com/#person' },
                      copyrightHolder: { '@id': 'https://www.skyscapephoto.com/#person' },
                      copyrightNotice: '© 2026 Kshitiz Bathwal · All rights reserved',
                      license: 'https://www.skyscapephoto.com/#contact',
                      acquireLicensePage: 'https://www.skyscapephoto.com/#contact',
                    },
                    {
                      '@type': 'Photograph',
                      name: 'Volcanic Sea Stacks & Azure Surf of Nusa Penida',
                      caption: 'Volcanic sea stacks and azure ocean surf in Nusa Penida, Bali from 198m AGL',
                      contentUrl: 'https://www.skyscapephoto.com/images/nusa-penida-featured.jpeg',
                      creator: { '@id': 'https://www.skyscapephoto.com/#person' },
                      copyrightHolder: { '@id': 'https://www.skyscapephoto.com/#person' },
                      copyrightNotice: '© 2026 Kshitiz Bathwal · All rights reserved',
                      license: 'https://www.skyscapephoto.com/#contact',
                      acquireLicensePage: 'https://www.skyscapephoto.com/#contact',
                    },
                  ],
                },
                {
                  '@type': 'FAQPage',
                  mainEntity: [
                    {
                      '@type': 'Question',
                      name: 'What altitude range does Skyscape Photography operate at?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Skyscape Photography captures aerial landscapes between 30 and 299 metres above ground level (AGL), adhering strictly to aviation regulations and DGCA airspace laws.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'Are fine art prints available for purchase?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Yes, museum-grade fine art archival prints are available in custom dimensions on premium cotton rag paper. Inquiries can be placed via the contact section.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'Are commercial and editorial licensing available?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Yes, high-resolution imagery and 4K D-Log aerial video assets are available for commercial advertising, editorial features, tourism campaigns, and architectural showcases.',
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
