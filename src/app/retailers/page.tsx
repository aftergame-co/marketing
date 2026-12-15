import { RetailersContact } from '@/sections/retailers/RetailersContact'
import { RetailersHero } from '@/sections/retailers/RetailersHero'
import { RetailersOverview } from '@/sections/retailers/RetailersOverview'
import { RetailersEmbed } from '@/sections/retailers/RetailersEmbed'
import { RetailersPrimary } from '@/sections/retailers/RetailersPrimary'
import { RetailersSecondary } from '@/sections/retailers/RetailersSecondary'
import { RetailersPosts } from '@/sections/retailers/RetailersPosts'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/retailers',
  title: 'Events, game library and community tools for game stores',
  description:
    'Fill tables with recurring events, a game library players can browse, ticketing and check-in, and notifications to local players who want your games.',
})

export default function Retailers() {
  return (
    <main className="pt-20">
      <RetailersHero />
      <RetailersOverview />
      <RetailersEmbed />
      <RetailersPrimary />
      <RetailersSecondary />
      <RetailersPosts />
      <RetailersContact />
    </main>
  )
}
