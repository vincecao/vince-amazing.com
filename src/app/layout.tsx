import type { Metadata } from 'next';

import { PostHogProvider } from '@/shared/components/providers';
import { Blur, Navigation, Source, Theme } from '@/shared/components/ui';
import './globals.css';

export const metadata: Metadata = {
  title: 'LINENG CAO | VINCEC',
  metadataBase: new URL('https://www.vince-amazing.com'),
  description: 'Portfolio of Lineng Cao — software engineer. Projects include Castable, an open-source DLNA receiver for TV, desktop and mobile.',
  openGraph: {
    title: 'LINENG CAO | VINCEC',
    description: 'Portfolio of Lineng Cao — software engineer.',
    url: 'https://www.vince-amazing.com',
    siteName: 'Lineng Cao',
    type: 'website',
  },
  appleWebApp: {
    title: 'MyWebSite',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- custom font families referenced by tailwind config */}
        <link
          href="https://fonts.googleapis.com/css2?family=Shadows+Into+Light:wght@400&family=Mansalva&family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&family=Cutive+Mono&family=Vollkorn:ital,wght@0,400;0,500;1,400;1,500&family=Noto+Sans:wght@200;400;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 font-sans transition-all duration-300">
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
