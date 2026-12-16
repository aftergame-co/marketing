/* oxlint-disable nextjs/no-img-element */
import '@/styles/tailwind.css'
import '@/styles/global.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { preload } from 'react-dom'
import Script from 'next/script'
import { Footer } from '@/sections/Footer'
import { Header } from '@/sections/Header'
import {
  APP_STORE_URL,
  DEFAULT_OG_IMAGE,
  FEEDS,
  GOOGLE_PLAY_URL,
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_URLS,
  pageAlternates,
} from '@/utils/site'

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: '%s | Aftergame',
  },
  applicationName: 'Aftergame',
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: pageAlternates('/', [FEEDS.blog, FEEDS.releases]),
  openGraph: {
    title: {
      default: SITE_TITLE,
      template: '%s | Aftergame',
    },
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Aftergame',
    images: [DEFAULT_OG_IMAGE],
    locale: 'en-US',
    type: 'website',
  },
}

// schema.org description of the company, the site and the app, for search engines and AI answer engines
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'Aftergame',
      legalName: 'Aftergame Ltd',
      url: SITE_URL,
      logo: `${SITE_URL}/ag-logo.png`,
      email: 'hello@aftergame.co',
      foundingDate: '2022',
      address: { '@type': 'PostalAddress', addressCountry: 'NZ' },
      sameAs: [APP_STORE_URL, GOOGLE_PLAY_URL, ...Object.values(SOCIAL_URLS)],
    },
    {
      '@type': 'WebSite',
      name: 'Aftergame',
      url: SITE_URL,
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'MobileApplication',
      name: 'Aftergame',
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      operatingSystem: 'iOS, Android, Web',
      applicationCategory: 'SocialNetworkingApplication',
      inLanguage: ['en', 'fr', 'de', 'es', 'pt', 'it', 'pl', 'ja'],
      installUrl: [APP_STORE_URL, GOOGLE_PLAY_URL],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  // Starts Inter with the stylesheet instead of after it, so text rarely changes font after the first paint
  preload('/fonts/Inter-roman.var.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })

  return (
    <html className="h-full bg-gray-50 antialiased" lang="en">
      <head>
        <meta property="fb:app_id" content="317542250869616" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />

        {/* <!-- Google tag (gtag.js) --> */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-C15BKR7SR5"
          strategy="afterInteractive"
        ></Script>
        <Script id="google-analytics" strategy="afterInteractive">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments)}
          gtag('js', new Date());

          gtag('config', 'G-C15BKR7SR5');
        `}
        </Script>

        {/* <!-- Meta Pixel Code --> */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1329215262490101');
          fbq('track', 'PageView');
        `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            alt=""
            src="https://www.facebook.com/tr?id=1329215262490101&ev=PageView&noscript=1"
          />
        </noscript>
        {/* <!-- End Meta Pixel Code --> */}
      </head>
      <body className="flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
