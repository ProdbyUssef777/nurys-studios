import Script from 'next/script';
import '@fontsource/syne/latin-500.css';
import '@fontsource/syne/latin-600.css';
import '@fontsource/syne/latin-700.css';
import '@fontsource-variable/inter';
import '@fontsource/unbounded/latin-700.css';
import '@fontsource-variable/space-grotesk';
import '@fontsource/ibm-plex-mono/latin-400.css';
import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import { Analytics } from '@vercel/analytics/react';
import Footer from '@/components/Footer';
import NurysRadio from '@/components/NurysRadio';
import OrbitCursor from '@/components/OrbitCursor';
import PublicShell from '@/components/PublicShell';
import { site } from '@/data/site';
import {getSiteSettings} from '@/lib/nurys-settings';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  appleWebApp: {capable: true, title: 'NURYS', statusBarStyle: 'black-translucent'},
  title: {
    default: site.seoTitle,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  openGraph: {
    title: site.seoTitle,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: 'website',
    images: [{ url: '/img/og-default.jpg', width: 1200, height: 630, alt: 'NURYS STUDIOS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.seoTitle,
    description: site.description,
    images: [{ url: '/img/og-default.jpg', width: 1200, height: 630, alt: 'NURYS STUDIOS' }],
  },
};

// Runs before hydration so the saved theme applies before first paint —
// otherwise the page would flash dark then switch to light on load.
const themeInitScript = `(function(){try{var t=localStorage.getItem('nurys-theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`;

// Re-check every 5 minutes so the announcement bar (which reads the
// LOW-KEY release's publishAt) flips over automatically at go-live time.
export const revalidate = 300;

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: `${site.url}${site.logo.white}`,
  description: site.description,
  sameAs: [site.instagram.url],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings=await getSiteSettings();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
  id="nurys-theme-init"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{ __html: themeInitScript }}
/>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-body">
        <PublicShell appearance={{accent:settings.accent,font:settings.font,radio:settings.radio}}>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          {settings.radio&&<NurysRadio />}
          {settings.cursor&&<OrbitCursor />}
        </PublicShell>
        <Analytics />
      </body>
    </html>
  );
}
