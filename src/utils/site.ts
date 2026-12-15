import type { Metadata } from 'next'

export const SITE_URL = 'https://www.aftergame.co'

export const SITE_TITLE = 'Aftergame: the social board game app for players, clubs and conventions'

export const SITE_DESCRIPTION =
  'Find players and events near you, plan game nights, log plays with your group and manage your collection. Free, no ads, in 8 languages.'

// The Organization node in the root layout's structured data, for other nodes to point at
export const ORGANIZATION_ID = `${SITE_URL}/#organization`

export const APP_STORE_URL = 'https://apps.apple.com/us/app/aftergame/id6446225790'
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.goodgamedata.goodgame'

export const SOCIAL_URLS = {
  facebook: 'https://www.facebook.com/AftergameApp',
  linkedIn: 'https://www.linkedin.com/company/aftergame-co',
  discord: 'https://discord.gg/XMYxvJ3ge2',
  instagram: 'https://www.instagram.com/aftergameapp',
  bluesky: 'https://bsky.app/profile/aftergame.app',
}

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/images/ag-thumbnail-new.png`,
  alt: SITE_TITLE,
  width: 1200,
  height: 630,
}

export type Feed = { url: string; title: string }

export const FEEDS = {
  blog: { url: `${SITE_URL}/blog/feed.xml`, title: 'Aftergame blog' },
  releases: {
    url: `${SITE_URL}/releases/feed.xml`,
    title: 'Aftergame releases',
  },
} satisfies Record<string, Feed>

// A page's `alternates` replaces the root layout's, so pages that set a canonical
// list the RSS feeds they want advertised (<link rel="alternate" type="application/rss+xml">)
export function pageAlternates(path: string, feeds: Feed[] = []) {
  return {
    canonical: path,
    ...(feeds.length > 0 && { types: { 'application/rss+xml': feeds } }),
  }
}

// A page's full metadata. Next merges metadata shallowly, so a page that set only part of
// `openGraph` or `alternates` would lose the root layout's URL, image, site name and feed links.
export function pageMetadata({
  path,
  title,
  description,
  image,
  publishedTime,
  authors,
  feeds,
}: {
  path: string
  title: string
  description: string
  image?: { src: string; width?: number; height?: number; alt?: string }
  publishedTime?: string
  authors?: string[]
  feeds?: Feed[]
}): Metadata {
  const ogImage = image
    ? {
        url: `${SITE_URL}${image.src}`,
        width: image.width,
        height: image.height,
        alt: image.alt ?? title,
      }
    : DEFAULT_OG_IMAGE
  return {
    title,
    description,
    alternates: pageAlternates(path, feeds),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: 'Aftergame',
      locale: 'en-US',
      type: publishedTime ? 'article' : 'website',
      ...(publishedTime && { publishedTime, authors }),
      images: [ogImage],
    },
  }
}

// 'yyyy-MM-dd' from front matter dates, which gray-matter may parse into a Date
export function isoDate(value: unknown): string {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value)
}
