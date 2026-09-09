import './globals.css';
import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? 'G-J8RDEH64B5';
const googleAnalyticsEnabled = process.env.NODE_ENV === 'production';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.onram.ai'),
  title: {
    default: 'onram AI | Practical AI systems & in-person workshops',
    template: '%s | onram AI',
  },
  description: 'Reduce admin and make better decisions with practical AI systems, solutions, and in-person workshops for owner-led service businesses. Formerly Kalgoorlie AI.',
  keywords: ['AI systems', 'AI consulting', 'in-person AI workshops', 'AI training', 'AI for business owners', 'Kalgoorlie', 'Western Australia'],
  authors: [{ name: 'onram AI' }],
  creator: 'onram AI',
  publisher: 'onram AI',
  manifest: '/site.webmanifest',
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }] },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://www.onram.ai',
    siteName: 'onram AI',
    title: 'onram AI | Less admin. Clearer decisions.',
    description: 'Practical AI systems and solutions, hands-on advisory, and in-person workshops for business owners and teams.',
  },
  alternates: { canonical: 'https://www.onram.ai' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: 'onram AI',
          alternateName: 'Kalgoorlie AI',
          url: 'https://www.onram.ai',
          description: 'Practical AI systems and solutions, ongoing advisory, and in-person AI workshops for owner-led service businesses.',
          telephone: '+61 409 913 694',
          areaServed: { '@type': 'AdministrativeArea', name: 'Western Australia' },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '74 Egan Street',
            addressLocality: 'Kalgoorlie',
            addressRegion: 'WA',
            postalCode: '6430',
            addressCountry: 'AU',
          },
        }) }} />
        {googleAnalyticsEnabled ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
      </body>
    </html>
  );
}
