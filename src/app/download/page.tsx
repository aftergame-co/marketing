import { DownloadHero } from '@/sections/DownloadHero'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/download',
  title: 'Download Aftergame for iPhone, Android and web',
  description: 'Get the free Aftergame app to find players, join events and log your games.',
})

export default function Download() {
  return (
    <main className="pt-20 pb-52">
      <DownloadHero />
    </main>
  )
}
