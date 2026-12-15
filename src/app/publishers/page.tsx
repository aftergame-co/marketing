import { PublisherEventsFeature } from '@/sections/publishers/PublisherEventsFeature'
import { PublishersCommunity } from '@/sections/publishers/PublishersCommunity'
import { PublishersHero } from '@/sections/publishers/PublishersHero'
import { PublishersPrimary } from '@/sections/publishers/PublishersPrimary'
import { PublishersSecondary } from '@/sections/publishers/PublishersSecondary'
import { PublishersContact } from '@/sections/publishers/PublishersContact'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/publishers',
  title: 'Organized play and community tools for board game publishers',
  description:
    'Run demos and Play to Win at events, an official publisher group, and see how and where your games are played.',
})

export default function Publishers() {
  return (
    <main className="pt-20">
      <PublishersHero />
      <PublisherEventsFeature />
      <PublishersCommunity />
      <PublishersPrimary />
      <PublishersSecondary />
      <PublishersContact />
    </main>
  )
}
