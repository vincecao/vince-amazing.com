import type { Metadata } from 'next';

import { PostHogProvider } from '@/shared/components/providers';
import { Blur, Navigation, Source, Theme } from '@/shared/components/ui';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'LINENG CAO | VINCEC',
    template: '%s | Lineng Cao',
  },
  metadataBase: new URL('https://www.vince-amazing.com'),
  description: 'Portfolio of Lineng Cao — software engineer. Projects include Castable, an open-source DLNA receiver for TV, desktop and mobile.',
  openGraph: {
    title: 'LINENG CAO | VINCEC',
    description: 'Portfolio of Lineng Cao — software engineer. Creator of Castable, an open-source DLNA receiver.',
    url: 'https://www.vince-amazing.com',
    siteName: 'Lineng Cao',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'LINENG CAO | VINCEC',
    description: 'Portfolio of Lineng Cao — software engineer. Creator of Castable, an open-source DLNA receiver.',
  },
  appleWebApp: {
    title: 'Lineng Cao',
  },
  alternates: { canonical: '/' },
};

/**
 * Machine-readable identity graph for search engines and AI retrieval agents:
 * who Lineng Cao is, what this site is, and — the fact agents most often need —
 * what Castable is, expressed as schema.org entities rather than prose.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.vince-amazing.com/#person',
      name: 'Lineng Cao',
      alternateName: 'Vince',
      url: 'https://www.vince-amazing.com',
      jobTitle: 'Software Engineer',
      sameAs: ['https://github.com/vincecao', 'https://instagram.com/__viiiince/'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.vince-amazing.com/#website',
      url: 'https://www.vince-amazing.com',
      name: 'Lineng Cao',
      author: { '@id': 'https://www.vince-amazing.com/#person' },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://castable.vince-amazing.com/#app',
      name: 'Castable',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Windows, macOS, Linux, Android, iOS',
      description: 'A DLNA receiver app that turns Android TV, Google TV, Windows, macOS, Linux, iPhone, iPad and Android devices into ad-free casting targets over local Wi-Fi — no account, no pairing code. Free tier available; the core receiver engine is open source under MIT.',
      url: 'https://castable.vince-amazing.com',
      downloadUrl: 'https://github.com/vincecao/castable-release',
      codeRepository: 'https://github.com/vincecao/castable-core',
      license: 'https://github.com/vincecao/castable-core/blob/main/LICENSE',
      author: { '@id': 'https://www.vince-amazing.com/#person' },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Agents discover the machine-readable fact index from any page's head. */}
        <link rel="alternate" type="text/plain" title="LLMs Index" href="/llms.txt" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- custom font families referenced by tailwind config */}
        <link
          href="https://fonts.googleapis.com/css2?family=Shadows+Into+Light:wght@400&family=Mansalva&family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&family=Cutive+Mono&family=Vollkorn:ital,wght@0,400;0,500;1,400;1,500&family=Noto+Sans:wght@200;400;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 font-sans transition-all duration-300">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PostHogProvider>
          <Blur />
          <Navigation />
          <Theme />
          <Source />
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
