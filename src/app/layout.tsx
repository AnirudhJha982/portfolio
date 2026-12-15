import type { Metadata, Viewport } from 'next';
import { Anton, Cinzel, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { CONTACT_INFO, PROFILE } from '@/data/portfolio';
import './globals.css';

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-cinzel',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#040814',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.seo.siteUrl),
  title: PROFILE.seo.title,
  description: PROFILE.seo.description,
  keywords: [
    'Anirudh Rishi',
    'Full-Stack Developer',
    'Computer Science and Engineering',
    'Haldia Institute of Technology',
    'VetoGrid',
    'Mandi Marg',
    'JOURNIX',
    'Railway Information System',
    'Next.js Portfolio',
    'Full-Stack Developer Portfolio',
  ],
  authors: [{ name: PROFILE.brandName, url: CONTACT_INFO.githubUrl }],
  creator: PROFILE.brandName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: `${PROFILE.brandName} — The Creative Universe`,
    title: PROFILE.seo.title,
    description: PROFILE.seo.description,
    images: [
      {
        url: '/assets/anirudh-portrait.png',
        width: 928,
        height: 1024,
        alt: 'Anirudh Rishi — Full-Stack Developer & CSE Student',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PROFILE.seo.title,
    description: PROFILE.seo.description,
    images: ['/assets/anirudh-portrait.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.brandName,
    jobTitle: PROFILE.professionalTitle,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Haldia',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
    },
    email: `mailto:${CONTACT_INFO.email}`,
    telephone: CONTACT_INFO.phoneRaw,
    sameAs: [CONTACT_INFO.githubUrl, CONTACT_INFO.linkedinUrl],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${cinzel.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#040814] font-sans text-[#F8FAFC] antialiased selection:bg-[#38BDF8] selection:text-[#040814]">
        <a
          href="#hero"
          suppressHydrationWarning
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#040814]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
