import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { MotionProvider } from '@/components/animations/motion-provider';
import { IntroSequence, introScript } from '@/components/animations/intro-sequence';
import { ScrollProgress } from '@/components/animations/scroll-progress';
import { CustomCursor } from '@/components/animations/custom-cursor';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SkipLink } from '@/components/layout/skip-link';
import { CommandPalette } from '@/components/layout/command-palette';
import { Analytics } from '@/components/layout/analytics';
import { JsonLd } from '@/components/shared/json-ld';
import {
  getCommandPaletteEntries,
  getEducation,
  getExperience,
  getNavItems,
  getPerson,
} from '@/lib/content';
import { SITE, BUILD_DATE, absoluteUrl } from '@/lib/site';
import { personJsonLd, websiteJsonLd } from '@/lib/structured-data';
import { buildMetadata } from '@/lib/seo';

// Spec Chapter 2: Inter (primary), JetBrains Mono (code). Self-hosted from
// npm (@fontsource-variable) through next/font/local: no request to Google
// at build or run time, no layout shift (font metrics are inlined), and
// the build works in any network-restricted CI.
const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-jetbrains-mono',
  weight: '100 800',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  ...buildMetadata({}),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: absoluteUrl('/') }],
  creator: SITE.name,
  robots: SITE.noindex ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = getPerson();
  const navItems = getNavItems();
  const employer = getExperience()[0]?.company;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>
            {'[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}'}
          </style>
        </noscript>
        <JsonLd
          data={personJsonLd(
            person,
            getEducation().map((e) => e.institution),
            employer,
          )}
        />
        <JsonLd data={websiteJsonLd()} />
      </head>
      <body className="bg-bg text-fg min-h-screen overflow-x-clip">
        <SkipLink />
        <IntroSequence initials={SITE.initials} />
        <MotionProvider>
          <ScrollProgress />
          <CustomCursor />
          <Navbar
            items={navItems}
            name={person.name}
            initials={SITE.initials}
            githubUrl={person.githubUrl}
            linkedinUrl={person.linkedinUrl}
          />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer
            name={person.name}
            initials={SITE.initials}
            message={SITE.footerMessage}
            items={navItems}
            secondaryLinks={[
              { label: 'Downloads', href: '/downloads' },
              { label: 'Toolbox', href: '/toolbox' },
            ]}
            githubUrl={person.githubUrl}
            linkedinUrl={person.linkedinUrl}
            version={SITE.version}
            lastUpdated={BUILD_DATE.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
            year={BUILD_DATE.getFullYear()}
          />
          <CommandPalette entries={getCommandPaletteEntries()} />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
