import Link from 'next/link'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
import { FacebookLogo, LinkedInLogo, DiscordLogo, InstagramLogo, BlueksyLogo } from '@/components/SocialLogos'
import { APP_STORE_URL, GOOGLE_PLAY_URL, SOCIAL_URLS } from '@/utils/site'

// Evaluated once per build (the site is a static export)
const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-gray-100">
      <Container>
        <div className="grid grid-cols-4 gap-y-6 pt-8 pb-12 md:grid-cols-8 xl:grid-cols-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <div className="flex justify-start">
              <Link href="/" aria-label="Home" className="mt-1 -ml-2 overflow-hidden">
                <Logo className="-my-1 h-18 w-auto" />
              </Link>
            </div>
            <div className="mt-4 ml-14.75 flex gap-0.5 pl-px">
              <Link
                href={SOCIAL_URLS.facebook}
                target="_blank"
                aria-label="Facebook"
                className="flex h-8 w-8 self-center rounded-lg p-1.5 align-middle text-gray-500 hover:bg-gray-200 hover:text-facebook-blue"
              >
                <FacebookLogo />
              </Link>
              <Link
                href={SOCIAL_URLS.linkedIn}
                target="_blank"
                aria-label="LinkedIn"
                className="flex h-8 w-8 self-center rounded-lg p-1.75 align-middle text-gray-500 hover:bg-gray-200 hover:text-linkedin-blue"
              >
                <LinkedInLogo />
              </Link>
              <Link
                href={SOCIAL_URLS.discord}
                target="_blank"
                aria-label="Discord"
                className="flex h-8 w-8 self-center rounded-lg p-1.25 align-middle text-gray-500 hover:bg-gray-200 hover:text-discord-blurple"
              >
                <DiscordLogo />
              </Link>
              <Link
                href={SOCIAL_URLS.instagram}
                target="_blank"
                aria-label="Instagram"
                className="flex h-8 w-8 self-center rounded-lg align-middle text-gray-500 hover:bg-gray-200 hover:text-instagram-pink"
              >
                <InstagramLogo />
              </Link>
              <Link
                href={SOCIAL_URLS.bluesky}
                target="_blank"
                aria-label="Bluesky"
                className="flex h-8 w-8 self-center rounded-lg p-1.5 align-middle text-gray-500 hover:bg-gray-200 hover:text-bluesky-blue"
              >
                <BlueksyLogo />
              </Link>
            </div>
          </div>
          <div className="col-span-2">
            <h3 className="mt-5 mb-2 text-lg leading-6 font-semibold text-gray-900">Product</h3>
            <ul>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/releases"
                >
                  What’s new
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/pricing"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href={APP_STORE_URL}
                  target="_blank"
                >
                  Download on iOS
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                >
                  Download on Android
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-2">
            <h3 className="mt-5 mb-2 text-lg leading-6 font-semibold text-gray-900">Solutions</h3>
            <ul>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/conventions"
                >
                  Conventions
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/publishers"
                >
                  Publishers
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/retailers"
                >
                  Retailers
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-4 hidden lg:block xl:hidden"></div>
          <div className="col-span-2">
            <h3 className="mt-5 mb-2 text-lg leading-6 font-semibold text-gray-900">Resources</h3>
            <ul>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/blog"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="https://aftergame.notion.site/"
                >
                  Help site
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="https://aftergame.notion.site/organizers"
                >
                  Organizer help
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="https://aftergame.notion.site/media-kit"
                >
                  Media kit
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="https://aftergame.notion.site/faq"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-2">
            <h3 className="mt-5 mb-2 text-lg leading-6 font-semibold text-gray-900">Company</h3>
            <ul>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/contact"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/privacy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  className="inline-block py-1 pr-1 text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  href="/terms"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center border-t border-gray-200 pt-6 pb-6">
          <p className="text-sm text-gray-600">&copy; {YEAR} Aftergame Ltd. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  )
}
