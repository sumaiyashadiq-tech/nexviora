import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { getBrandSettings } from '@/server/services/settings';
import { RobotGuide } from '@/components/robot/robot-guide';
import { ConsentBanner } from '@/components/consent/consent-banner';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrandSettings();
  const displayName =
    brand.appName === 'SkillSphere Academy' ? 'Nexviora' : brand.appName;
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') ||
    'https://nexviora-wd2s.vercel.app';
  const description =
    'Explore 12 domains and 115 non-coding career & AI literacy courses with voice-first lessons, Tanglish printable PDF guides, aptitude quizzes, and 2-player course battles.';

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${displayName} — Non-Coding Careers & AI Academy`,
      template: `%s | ${displayName}`,
    },
    description: brand.tagline || description,
    keywords: [
      'Nexviora',
      'non-coding career courses',
      'AI literacy',
      'Tanglish study guides',
      'Tamil tech learning',
      'data analytics',
      'UI UX design',
      'software testing',
      'aptitude quiz',
      'online learning academy India',
    ],
    authors: [{ name: displayName }],
    creator: displayName,
    publisher: displayName,
    alternates: {
      canonical: '/',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: siteUrl,
      siteName: displayName,
      title: `${displayName} — Non-Coding Careers & AI Academy`,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${displayName} — Non-Coding Careers & AI Academy`,
      description,
    },
  };
}

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('nexviora-theme') || 'system';
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (saved === 'system' && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-career)]/25">
        {children}
        <ConsentBanner />
        <RobotGuide />
      </body>
    </html>
  );
}
